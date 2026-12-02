from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from typing import Optional, Dict, Any
from datetime import datetime, timezone

from app.repositories.category_repository import CategoryRepository
from app.schemas.category import (
    CategoryCreate,
    CategoryUpdate,
    CategoryResponse,
    CategoryWithProductCount,
)
from app.utils.pagination import (
    calculate_skip,
    create_pagination_response,
    validate_pagination_params,
)
from app.utils.text import slugify


class CategoryService:
    def __init__(self, db: Session):
        self.db = db
        self.category_repo = CategoryRepository(db)

    def get_all_categories(
        self,
        page: int = 1,
        limit: int = 10,
        search: Optional[str] = None,
        is_active: Optional[bool] = True,
        sort_by: str = "name",
        sort_order: str = "asc",
        include_product_count: bool = False,
    ) -> Dict[str, Any]:
        """Get categories with filters, pagination, and optional product counts."""
        page, limit = validate_pagination_params(page, limit)
        skip = calculate_skip(page, limit)

        categories, total = self.category_repo.get_all(
            skip=skip,
            limit=limit,
            search=search,
            is_active=is_active,
            sort_by=sort_by,
            sort_order=sort_order,
        )

        if include_product_count:
            counts_map = self.category_repo.get_product_counts_map(
                only_active_products=False
            )
            items = [
                CategoryWithProductCount(
                    **CategoryResponse.model_validate(cat).model_dump(),
                    product_count=counts_map.get(cat.id, 0),
                )
                for cat in categories
            ]
        else:
            items = [CategoryResponse.model_validate(cat) for cat in categories]

        return create_pagination_response(
            items=items,
            total=total,
            page=page,
            limit=limit,
        )

    def get_all_active_categories(self) -> Dict[str, Any]:
        """Get all active categories without pagination (for dropdowns/navigation)."""
        categories = self.category_repo.get_all_active()
        counts_map = self.category_repo.get_product_counts_map(
            only_active_products=True
        )
        return {
            "categories": [
                {
                    **CategoryWithProductCount(
                        **CategoryResponse.model_validate(cat).model_dump(),
                        product_count=counts_map.get(cat.id, 0),
                    ).model_dump(),
                    "value": cat.slug,
                    "label": cat.name,
                }
                for cat in categories
            ]
        }

    def get_category_by_id(
        self,
        category_id: int,
        only_active: bool = True,
        include_product_count: bool = False,
    ) -> CategoryResponse | CategoryWithProductCount:
        category = self.category_repo.get_by_id(category_id)
        if not category:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category not found",
            )

        if only_active and not category.is_active:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category is currently unavailable",
            )

        if include_product_count:
            product_count = self.category_repo.count_products(
                category_id, only_active=only_active
            )
            return CategoryWithProductCount(
                **CategoryResponse.model_validate(category).model_dump(),
                product_count=product_count,
            )

        return CategoryResponse.model_validate(category)

    def get_category_by_slug(
        self, slug: str, only_active: bool = True
    ) -> CategoryResponse:
        category = self.category_repo.get_by_slug(slug)
        if not category:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category not found",
            )

        if only_active and not category.is_active:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category is currently unavailable",
            )

        return CategoryResponse.model_validate(category)

    def create_category(self, category_data: CategoryCreate) -> CategoryResponse:
        data = category_data.model_dump()
        name = data["name"].strip()
        slug = data.get("slug") or slugify(name)

        if not slug:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Could not generate a valid slug from category name",
            )

        if self.category_repo.get_by_name(name):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Category with name '{name}' already exists",
            )

        if self.category_repo.get_by_slug(slug):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Category with slug '{slug}' already exists",
            )

        data["name"] = name
        data["slug"] = slug

        category = self.category_repo.create(data)
        return CategoryResponse.model_validate(category)

    def update_category(
        self, category_id: int, update_data: CategoryUpdate
    ) -> CategoryResponse:
        category = self.category_repo.get_by_id(category_id)
        if not category:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category not found",
            )

        update_dict = update_data.model_dump(exclude_unset=True)

        for non_nullable in ("name", "slug", "is_active"):
            if non_nullable in update_dict and update_dict[non_nullable] is None:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Field '{non_nullable}' cannot be null",
                )

        if "name" in update_dict:
            existing_name = self.category_repo.get_by_name(update_dict["name"])
            if existing_name and existing_name.id != category_id:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Category with name '{update_dict['name']}' already exists",
                )

        if "slug" in update_dict:
            existing_slug = self.category_repo.get_by_slug(update_dict["slug"])
            if existing_slug and existing_slug.id != category_id:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Category with slug '{update_dict['slug']}' already exists",
                )

        updated = self.category_repo.update(category, update_dict)
        return CategoryResponse.model_validate(updated)

    def delete_category(self, category_id: int, hard: bool = False) -> Dict[str, Any]:
        category = self.category_repo.get_by_id(category_id)
        if not category:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category not found",
            )

        if hard:
            associated_products = self.category_repo.count_products(category_id)
            if associated_products > 0:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=(
                        f"Cannot permanently delete category with {associated_products} "
                        "associated product(s). Reassign products first or deactivate it."
                    ),
                )
            self.category_repo.hard_delete(category)
            return {
                "message": "Category permanently deleted successfully",
                "category_id": category_id,
            }

        self.category_repo.soft_delete(category)
        return {
            "message": "Category deactivated successfully",
            "category_id": category_id,
            "deleted_at": datetime.now(timezone.utc).isoformat(),
        }

    def restore_category(self, category_id: int) -> CategoryResponse:
        category = self.category_repo.get_by_id(category_id)
        if not category:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category not found",
            )

        if category.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Category is already active",
            )

        restored = self.category_repo.restore(category)
        return CategoryResponse.model_validate(restored)
