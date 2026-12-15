import { Badge, Form, Spinner } from "react-bootstrap";
import { Pencil, RotateCcw, Tag, Trash2 } from "lucide-react";

import { CustomTooltip } from "..";
import { CategoryAdmin } from "../../types";

interface CategoryRowProps {
  category: CategoryAdmin;
  onEdit: (categoryId: number) => void;
  onDelete: (category: CategoryAdmin) => void;
  onRestore: (category: CategoryAdmin) => void;
  isSelected: boolean;
  onToggleSelect: (categoryId: number) => void;
  isProcessing: boolean;
  isRestoring: boolean;
}

const CategoryRow = ({
  category,
  onEdit,
  onDelete,
  onRestore,
  isSelected,
  onToggleSelect,
  isProcessing,
  isRestoring,
}: CategoryRowProps) => (
  <tr
    className={isSelected ? "table-active" : ""}
    style={{
      backgroundColor: isSelected ? "rgba(13, 110, 253, 0.1)" : undefined,
    }}
  >
    <td className="align-middle text-center">
      {isProcessing ? (
        <div
          className="spinner-border spinner-border-sm text-primary"
          role="status"
        >
          <span className="visually-hidden">Procesando {category.name}...</span>
        </div>
      ) : (
        <Form.Check
          id={`select-category-${category.id}`}
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(category.id)}
          aria-label={`Seleccionar ${category.name}`}
        />
      )}
    </td>

    <td className="align-middle">
      <div className="d-flex align-items-center gap-2">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            className="rounded border flex-shrink-0"
            style={{ width: "36px", height: "36px", objectFit: "cover" }}
          />
        ) : (
          <span
            className="rounded bg-light border d-inline-flex align-items-center justify-content-center flex-shrink-0 text-muted"
            style={{ width: "36px", height: "36px" }}
          >
            <Tag size={16} aria-hidden="true" />
          </span>
        )}
        <div style={{ minWidth: 0 }}>
          <div className="fw-medium text-truncate">{category.name}</div>
          {category.description && (
            <small
              className="text-muted d-block text-truncate"
              style={{ maxWidth: "260px" }}
              title={category.description}
            >
              {category.description}
            </small>
          )}
        </div>
      </div>
    </td>

    <td className="align-middle">
      <code className="small text-secondary">{category.slug}</code>
    </td>

    <td className="align-middle">
      <Badge bg="light" text="dark" className="border fw-medium">
        {category.product_count}{" "}
        {category.product_count === 1 ? "producto" : "productos"}
      </Badge>
    </td>

    <td className="align-middle">
      <Badge bg={category.is_active ? "success" : "secondary"}>
        {category.is_active ? "Activo" : "Inactivo"}
      </Badge>
    </td>

    <td className="text-nowrap align-middle">
      <CustomTooltip text="Editar">
        <button
          type="button"
          onClick={() => onEdit(category.id)}
          className="btn btn-secondary me-2 d-inline-flex align-items-center justify-content-center rounded-circle"
          style={{ width: "40px", height: "40px", padding: 0 }}
          aria-label={`Editar ${category.name}`}
        >
          <Pencil size={18} aria-hidden="true" />
        </button>
      </CustomTooltip>

      {!category.is_active && (
        <CustomTooltip text="Restaurar categoría">
          <button
            type="button"
            onClick={() => onRestore(category)}
            disabled={isRestoring}
            className="btn btn-outline-success me-2 d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{ width: "40px", height: "40px", padding: 0 }}
            aria-label={`Restaurar ${category.name}`}
          >
            {isRestoring ? (
              <Spinner animation="border" size="sm" aria-hidden="true" />
            ) : (
              <RotateCcw size={18} aria-hidden="true" />
            )}
          </button>
        </CustomTooltip>
      )}

      <CustomTooltip text="Eliminar">
        <button
          type="button"
          onClick={() => onDelete(category)}
          className="btn btn-secondary d-inline-flex align-items-center justify-content-center rounded-circle"
          style={{ width: "40px", height: "40px", padding: 0 }}
          aria-label={`Eliminar ${category.name}`}
        >
          <Trash2 size={18} aria-hidden="true" />
        </button>
      </CustomTooltip>
    </td>
  </tr>
);

export default CategoryRow;
