"""migrate product category enum to categories table

Revision ID: 9378f451a1c1
Revises: 77511d5c581b
"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "9378f451a1c1"
down_revision = "77511d5c581b"
branch_labels = None
depends_on = None


OLD_VALUES = [
    "electronics",
    "gaming",
    "clothing",
    "books",
    "home",
    "sports",
    "beauty",
]


def upgrade() -> None:
    # 1. Agregar category_id temporalmente nullable
    op.add_column("products", sa.Column("category_id", sa.Integer(), nullable=True))

    # 2. Insertar las categorías originales
    categories = sa.table(
        "categories",
        sa.column("name", sa.String()),
        sa.column("slug", sa.String()),
        sa.column("is_active", sa.Boolean()),
    )

    op.bulk_insert(
        categories,
        [
            {
                "name": value.replace("_", " ").title(),
                "slug": value,
                "is_active": True,
            }
            for value in OLD_VALUES
        ],
    )

    # 3. Asociar los productos existentes
    op.execute("""
        UPDATE products p
        SET category_id = c.id
        FROM categories c
        WHERE lower(CAST(p.category AS TEXT)) = c.slug
    """)

    # 4. Verificar que todos los productos tengan categoría
    op.execute("""
        DO $$
        BEGIN
            IF EXISTS (
                SELECT 1
                FROM products
                WHERE category_id IS NULL
            ) THEN
                RAISE EXCEPTION
                    'Migration aborted: some products have no matching category';
            END IF;
        END $$;
    """)

    # 5. Convertir category_id en NOT NULL
    op.alter_column(
        "products", "category_id", existing_type=sa.Integer(), nullable=False
    )

    # 6. Crear Foreign Key
    op.create_foreign_key(
        "fk_products_category_id",
        "products",
        "categories",
        ["category_id"],
        ["id"],
        ondelete="RESTRICT",
    )

    # 7. Crear índice
    op.create_index(
        "ix_products_category_id", "products", ["category_id"], unique=False
    )

    # 8. Eliminar índice y columna anteriores
    op.drop_index("ix_products_category", table_name="products")

    op.drop_column("products", "category")

    # 9. Eliminar ENUM anterior
    op.execute("DROP TYPE IF EXISTS productcategory")


def downgrade() -> None:
    # Recrear ENUM original
    enum = postgresql.ENUM(
        *[value.upper() for value in OLD_VALUES], name="productcategory"
    )
    enum.create(op.get_bind(), checkfirst=True)

    # Restaurar columna anterior
    op.add_column(
        "products",
        sa.Column(
            "category",
            postgresql.ENUM(name="productcategory", create_type=False),
            nullable=True,
        ),
    )

    # Recuperar los valores originales
    op.execute("""
        UPDATE products p
        SET category = COALESCE(
            (
                SELECT upper(c.slug)
                FROM categories c
                WHERE c.id = p.category_id
                  AND upper(c.slug) = ANY (
                      enum_range(NULL::productcategory)::text[]
                  )
            ),
            'HOME'
        )::productcategory
    """)

    op.alter_column(
        "products",
        "category",
        existing_type=postgresql.ENUM(name="productcategory", create_type=False),
        nullable=False,
    )

    # Restaurar índice original
    op.create_index("ix_products_category", "products", ["category"], unique=False)

    # Eliminar estructura nueva
    op.drop_index("ix_products_category_id", table_name="products")

    op.drop_constraint("fk_products_category_id", "products", type_="foreignkey")

    op.drop_column("products", "category_id")
