from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import Optional
from datetime import datetime

from app.schemas.types import Slug, TrimmedStr


class CategoryBase(BaseModel):
    name: TrimmedStr(100)
    slug: Optional[Slug] = None
    description: Optional[str] = None
    image: Optional[str] = Field(None, max_length=500)
    is_active: bool = True


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(BaseModel):
    name: Optional[TrimmedStr(100)] = None
    slug: Optional[Slug] = None
    description: Optional[str] = None
    image: Optional[str] = Field(None, max_length=500)
    is_active: Optional[bool] = None


class CategorySummary(BaseModel):
    id: int
    name: str
    slug: str
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


class CategoryResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: Optional[str] = None
    image: Optional[str] = None
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class CategoryWithProductCount(CategoryResponse):
    product_count: int = 0

    model_config = ConfigDict(from_attributes=True)
