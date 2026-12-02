from fastapi import APIRouter, Depends, Query, status, Path, Body
from sqlalchemy.orm import Session
from typing import Optional, Dict, Any

from app.core.dependencies import get_db, get_current_admin
from app.services.category_service import CategoryService
from app.schemas.category import (
    CategoryCreate,
    CategoryUpdate,
    CategoryResponse,
    CategoryWithProductCount,
)

router = APIRouter(prefix="/categories", tags=["Categories"])


@router.get("")
def get_all_categories(
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(10, ge=1, le=100, description="Items per page"),
    search: Optional[str] = Query(
        None, description="Search in name, slug or description"
    ),
    sort_by: str = Query("name", description="Sort by: id, name, slug, created_at"),
    sort_order: str = Query("asc", description="Sort order: asc, desc"),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Get all active categories (public)"""
    category_service = CategoryService(db)
    return category_service.get_all_categories(
        page=page,
        limit=limit,
        search=search,
        is_active=True,
        sort_by=sort_by,
        sort_order=sort_order,
        include_product_count=True,
    )


@router.get("/all")
def get_all_active_categories_list(db: Session = Depends(get_db)) -> Dict[str, Any]:
    """Get all active categories without pagination (public)"""
    category_service = CategoryService(db)
    return category_service.get_all_active_categories()


@router.get("/admin/all", dependencies=[Depends(get_current_admin)])
def get_all_categories_admin(
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(10, ge=1, le=100, description="Items per page"),
    search: Optional[str] = Query(
        None, description="Search in name, slug or description"
    ),
    is_active: Optional[bool] = Query(None, description="Filter by active status"),
    sort_by: str = Query("name", description="Sort by: id, name, slug, created_at"),
    sort_order: str = Query("asc", description="Sort order: asc, desc"),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Get all categories including inactive (admin and super admin)"""
    category_service = CategoryService(db)
    return category_service.get_all_categories(
        page=page,
        limit=limit,
        search=search,
        is_active=is_active,
        sort_by=sort_by,
        sort_order=sort_order,
        include_product_count=True,
    )


@router.get(
    "/admin/{category_id}",
    response_model=CategoryWithProductCount,
    dependencies=[Depends(get_current_admin)],
)
def get_category_admin(
    category_id: int = Path(..., ge=1, description="Category ID"),
    db: Session = Depends(get_db),
) -> CategoryWithProductCount:
    """Get category by ID including inactive (admin and super admin)"""
    category_service = CategoryService(db)
    return category_service.get_category_by_id(
        category_id, only_active=False, include_product_count=True
    )


@router.get("/slug/{slug}", response_model=CategoryResponse)
def get_category_by_slug(
    slug: str = Path(..., min_length=1, description="Category slug"),
    db: Session = Depends(get_db),
) -> CategoryResponse:
    """Get active category by slug (public)"""
    category_service = CategoryService(db)
    return category_service.get_category_by_slug(slug, only_active=True)


@router.get("/{category_id}", response_model=CategoryWithProductCount)
def get_category(
    category_id: int = Path(..., ge=1, description="Category ID"),
    db: Session = Depends(get_db),
) -> CategoryWithProductCount:
    """Get active category by ID (public)"""
    category_service = CategoryService(db)
    return category_service.get_category_by_id(
        category_id, only_active=True, include_product_count=True
    )


@router.post(
    "",
    response_model=CategoryResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(get_current_admin)],
)
def create_category(
    category_data: CategoryCreate, db: Session = Depends(get_db)
) -> CategoryResponse:
    """Create a new category (admin and super admin)"""
    category_service = CategoryService(db)
    return category_service.create_category(category_data)


@router.put(
    "/{category_id}",
    response_model=CategoryResponse,
    dependencies=[Depends(get_current_admin)],
)
def update_category(
    category_id: int = Path(..., ge=1, description="Category ID"),
    update_data: CategoryUpdate = Body(...),
    db: Session = Depends(get_db),
) -> CategoryResponse:
    """Update category (admin and super admin)"""
    category_service = CategoryService(db)
    return category_service.update_category(category_id, update_data)


@router.delete(
    "/{category_id}",
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(get_current_admin)],
)
def delete_category(
    category_id: int = Path(..., ge=1, description="Category ID"),
    hard: bool = Query(
        False,
        description="Permanently delete category (requires no associated products)",
    ),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Deactivate or permanently delete category (admin and super admin)"""
    category_service = CategoryService(db)
    return category_service.delete_category(category_id, hard=hard)


@router.post(
    "/{category_id}/restore",
    response_model=CategoryResponse,
    dependencies=[Depends(get_current_admin)],
)
def restore_category(
    category_id: int = Path(..., ge=1, description="Category ID"),
    db: Session = Depends(get_db),
) -> CategoryResponse:
    """Restore deactivated category (admin and super admin)"""
    category_service = CategoryService(db)
    return category_service.restore_category(category_id)
