from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime

from app.schemas.category import CategorySummary
from app.schemas.types import TrimmedStr
from app.utils.enums import StockLevel


class ProductBase(BaseModel):
    name: TrimmedStr(200)
    description: Optional[str] = None
    price: float = Field(..., gt=0)
    stock: int = Field(..., ge=0)
    category_id: int = Field(..., ge=1)
    brand: TrimmedStr(100)
    is_active: bool = True
    image: Optional[str] = None
    rating: float = Field(default=0.0, ge=0.0, le=5.0)


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    price: Optional[float] = Field(None, gt=0)
    stock: Optional[int] = Field(None, ge=0)
    category_id: Optional[int] = Field(None, ge=1)
    brand: Optional[str] = Field(None, min_length=1, max_length=100)
    is_active: Optional[bool] = None
    image: Optional[str] = None
    rating: Optional[float] = Field(None, ge=0.0, le=5.0)


class ProductResponse(ProductBase):
    id: int
    category: CategorySummary
    stock_level: Optional[StockLevel] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class ProductWithSales(ProductResponse):
    total_sold: int = 0
    revenue: float = 0.0

    model_config = ConfigDict(from_attributes=True)
