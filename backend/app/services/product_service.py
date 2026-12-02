from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from typing import Optional, Dict, Any
from datetime import datetime, timezone

from app.repositories.product_repository import ProductRepository
from app.repositories.category_repository import CategoryRepository
from app.schemas.product import ProductResponse, ProductCreate, ProductUpdate
from app.utils.enums import StockLevel
from app.utils.pagination import (
    calculate_skip,
    create_pagination_response,
    validate_pagination_params,
)


class ProductService:
    def __init__(self, db: Session):
        self.db = db
        self.product_repo = ProductRepository(db)
        self.category_repo = CategoryRepository(db)

    def _ensure_valid_category(self, category_id: int) -> None:
        category = self.category_repo.get_by_id(category_id)
        if not category:
            raise HTTPException(
                status.HTTP_400_BAD_REQUEST, detail="Category does not exist"
            )
        if not category.is_active:
            raise HTTPException(
                status.HTTP_400_BAD_REQUEST, detail="Category is inactive"
            )

    def get_all_products(
        self,
        page: int = 1,
        limit: int = 10,
        category_id: Optional[int] = None,
        search: Optional[str] = None,
        min_price: Optional[float] = None,
        max_price: Optional[float] = None,
        is_active: Optional[bool] = True,
        stock_level: Optional[StockLevel] = None,
        sort_by: str = "created_at",
        sort_order: str = "desc",
    ) -> Dict[str, Any]:
        """Get all products with filters and pagination"""
        page, limit = validate_pagination_params(page, limit)
        skip = calculate_skip(page, limit)

        products, total = self.product_repo.get_all(
            skip=skip,
            limit=limit,
            category_id=category_id,
            search=search,
            min_price=min_price,
            max_price=max_price,
            is_active=is_active,
            stock_level=stock_level,
            sort_by=sort_by,
            sort_order=sort_order,
        )

        products_response = [ProductResponse.model_validate(p) for p in products]

        return create_pagination_response(
            items=products_response, total=total, page=page, limit=limit
        )

    def get_product_by_id(
        self, product_id: int, only_active: bool = True
    ) -> ProductResponse:
        product = self.product_repo.get_by_id(product_id)

        if not product:
            raise HTTPException(status_code=404, detail="Product not found")

        if only_active and not product.is_active:
            raise HTTPException(
                status_code=404, detail="Product is currently unavailable"
            )

        return ProductResponse.model_validate(product)

    def create_product(self, product_data: ProductCreate) -> ProductResponse:
        self._ensure_valid_category(product_data.category_id)

        product_dict = product_data.model_dump()
        product = self.product_repo.create(product_dict)

        return ProductResponse.model_validate(product)

    def update_product(
        self, product_id: int, update_data: ProductUpdate
    ) -> ProductResponse:
        product = self.product_repo.get_by_id(product_id)

        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Product not found"
            )

        update_dict = update_data.model_dump(exclude_unset=True)

        if update_dict.get("category_id") is not None:
            self._ensure_valid_category(update_dict["category_id"])

        if update_dict.get("is_active") is True:
            self._ensure_valid_category(
                update_dict.get("category_id", product.category_id)
            )

        updated_product = self.product_repo.update(product, update_dict)

        return ProductResponse.model_validate(updated_product)

    def deactivate_product(self, product_id: int) -> Dict[str, Any]:
        product = self.product_repo.get_by_id(product_id)

        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Product not found"
            )

        self.product_repo.soft_delete(product)

        return {
            "message": "Product deactivated successfully",
            "product_id": product_id,
            "deleted_at": datetime.now(timezone.utc).isoformat(),
        }

    def delete_product(self, product_id: int) -> dict:
        product = self.product_repo.get_by_id(product_id)

        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Product not found"
            )

        self.product_repo.hard_delete(product)

        return {"message": "Product deleted successfully"}

    def restore_product(self, product_id: int) -> ProductResponse:
        product = self.product_repo.get_by_id(product_id)

        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Product not found"
            )

        if product.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Product is already active",
            )

        product.is_active = True
        self.db.commit()
        self.db.refresh(product)

        return ProductResponse.model_validate(product)

    def check_stock_availability(self, product_id: int, quantity: int) -> bool:
        product = self.product_repo.get_by_id(product_id)

        if not product or not product.is_active:
            return False

        return product.stock >= quantity

    def update_stock(self, product_id: int, quantity_change: int) -> ProductResponse:
        product = self.product_repo.get_by_id(product_id)

        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Product not found"
            )

        if product.stock + quantity_change < 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Not enough stock. Current: {product.stock}, requested change: {quantity_change}",
            )

        updated_product = self.product_repo.update_stock(product, quantity_change)

        return ProductResponse.model_validate(updated_product)

    def get_product_stats(self) -> Dict[str, Any]:
        total = self.product_repo.count_all()
        active = self.product_repo.count_active()
        low_stock = self.product_repo.count_low_stock()
        out_of_stock = self.product_repo.count_out_of_stock()

        if active > 0:
            in_stock_count = max(0, active - out_of_stock)
            in_stock_percentage = (in_stock_count / active) * 100
        else:
            in_stock_percentage = 0

        return {
            "total_products": total,
            "active_products": active,
            "inactive_products": total - active,
            "low_stock_products": low_stock,
            "out_of_stock_products": out_of_stock,
            "in_stock_products": max(0, active - out_of_stock),
            "in_stock_percentage": round(in_stock_percentage, 2),
        }
