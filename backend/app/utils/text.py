import re
import unicodedata


def slugify(value: str) -> str:
    """Normalize a string into a URL-friendly lowercase slug."""
    normalized = (
        unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    )
    return re.sub(r"[^a-zA-Z0-9]+", "-", normalized.strip().lower()).strip("-")
