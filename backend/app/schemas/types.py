from typing import Annotated
from pydantic import AfterValidator, StringConstraints
from app.utils.text import slugify


def _slugify_validator(v: str) -> str:
    normalized = slugify(v)
    if not normalized:
        raise ValueError("Slug must contain alphanumeric characters")
    return normalized


TrimmedStr = lambda max_len: Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=max_len)
]

Slug = Annotated[
    str, StringConstraints(max_length=100), AfterValidator(_slugify_validator)
]
