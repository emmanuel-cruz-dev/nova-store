from typing import List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import or_, func, case

from app.models.category import Category
from app.models.product import Product


class CategoryRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, category_id: int) -> Optional[Category]:
        return self.db.query(Category).filter(Category.id == category_id).first()

    def get_by_slug(self, slug: str) -> Optional[Category]:
        return (
            self.db.query(Category)
            .filter(func.lower(Category.slug) == slug.strip().lower())
            .first()
        )

    def get_by_name(self, name: str) -> Optional[Category]:
        return (
            self.db.query(Category)
            .filter(func.lower(Category.name) == name.strip().lower())
            .first()
        )

    def get_all(
        self,
        skip: int = 0,
        limit: int = 100,
        search: Optional[str] = None,
        is_active: Optional[bool] = None,
        sort_by: str = "name",
        sort_order: str = "asc"
    ) -> Tuple[List[Category], int]:
        query = self.db.query(Category)

        if is_active is not None:
            query = query.filter(Category.is_active == is_active)

        if search:
            search_pattern = f"%{search}%"
            query = query.filter(
                or_(
                    Category.name.ilike(search_pattern),
                    Category.slug.ilike(search_pattern),
                    Category.description.ilike(search_pattern)
                )
            )

        sort_columns = {
            "id": Category.id,
            "name": Category.name,
            "slug": Category.slug,
            "created_at": Category.created_at,
        }
        order_column = sort_columns.get(sort_by, Category.name)

        if sort_order == "desc":
            query = query.order_by(order_column.desc())
        else:
            query = query.order_by(order_column.asc())

        total = query.count()
        categories = query.offset(skip).limit(limit).all()

        return categories, total

    def get_all_active(self) -> List[Category]:
        return (
            self.db.query(Category)
            .filter(Category.is_active == True)
            .order_by(Category.name.asc())
            .all()
        )

    def get_product_counts_map(self, only_active_products: bool = False) -> dict[int, int]:
        if only_active_products:
            count_expr = func.coalesce(
                func.sum(case((Product.is_active == True, 1), else_=0)),
                0
            )
        else:
            count_expr = func.count(Product.id)

        rows = (
            self.db.query(Category.id, count_expr.label("product_count"))
            .outerjoin(Product, Product.category_id == Category.id)
            .group_by(Category.id)
            .all()
        )
        return {category_id: int(count) for category_id, count in rows}

    def count_products(self, category_id: int, only_active: bool = False) -> int:
        query = self.db.query(Product).filter(Product.category_id == category_id)
        if only_active:
            query = query.filter(Product.is_active == True)
        return query.count()

    def create(self, category_data: dict) -> Category:
        category = Category(**category_data)
        self.db.add(category)
        self.db.commit()
        self.db.refresh(category)
        return category

    def update(self, category: Category, update_data: dict) -> Category:
        for key, value in update_data.items():
            setattr(category, key, value)
        self.db.commit()
        self.db.refresh(category)
        return category

    def soft_delete(self, category: Category) -> Category:
        category.is_active = False
        self.db.commit()
        self.db.refresh(category)
        return category

    def restore(self, category: Category) -> Category:
        category.is_active = True
        self.db.commit()
        self.db.refresh(category)
        return category

    def hard_delete(self, category: Category) -> None:
        self.db.delete(category)
        self.db.commit()

