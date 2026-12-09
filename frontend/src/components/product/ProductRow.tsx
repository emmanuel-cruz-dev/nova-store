import { Badge, Form } from "react-bootstrap";
import { Box, Pencil, Trash2 } from "lucide-react";

import { CustomTooltip, ProductStockIndicator } from "..";
import { formatPrice } from "../../utils";
import { Product } from "../../types";

const ProductRow = ({
  product,
  onEdit,
  onDelete,
  isSelected,
  onToggleSelect,
  isProcessing,
}: {
  product: Product;
  onEdit: (productId: number) => void;
  onDelete: (product: Product) => void;
  isSelected: boolean;
  onToggleSelect: (productId: number) => void;
  isProcessing: boolean;
}) => (
  <tr
    key={product.id}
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
        />
      ) : (
        <Form.Check
          id={`select-product-${product.id}`}
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(product.id)}
          aria-label={`Seleccionar ${product.name}`}
        />
      )}
    </td>
    <td className="align-middle">
      <div className="d-flex align-items-center gap-2">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="rounded border flex-shrink-0"
            style={{ width: "36px", height: "36px", objectFit: "cover" }}
          />
        ) : (
          <span
            className="rounded bg-light border d-inline-flex align-items-center justify-content-center flex-shrink-0 text-muted"
            style={{ width: "36px", height: "36px" }}
          >
            <Box size={16} />
          </span>
        )}
        <div style={{ minWidth: 0 }}>
          <div className="fw-medium text-truncate">{product.name}</div>
          {product.description && (
            <small
              className="text-muted d-block text-truncate"
              style={{ maxWidth: "240px" }}
              title={product.description}
            >
              {product.description}
            </small>
          )}
        </div>
      </div>
    </td>
    <td className="align-middle">${formatPrice(product.price)}</td>
    <td className="text-nowrap align-middle">{product.category.name}</td>
    <td className="text-nowrap align-middle">
      {product.stock.toString().padStart(2, "0")}
      <ProductStockIndicator stock={product.stock} />
    </td>
    <td className="align-middle">
      <Badge bg={product.is_active ? "success" : "secondary"}>
        {product.is_active ? "Activo" : "Inactivo"}
      </Badge>
    </td>
    <td className="text-nowrap align-middle">
      <CustomTooltip text="Editar">
        <button
          onClick={() => onEdit(product.id)}
          className="btn btn-secondary me-2 d-inline-flex align-items-center justify-content-center rounded-circle"
          style={{ width: "40px", height: "40px", padding: 0 }}
        >
          <Pencil size={18} />
        </button>
      </CustomTooltip>

      <CustomTooltip text="Eliminar">
        <button
          onClick={() => onDelete(product)}
          className="btn btn-secondary d-inline-flex align-items-center justify-content-center rounded-circle"
          style={{
            width: "40px",
            height: "40px",
            padding: 0,
          }}
        >
          <Trash2 size={18} />
        </button>
      </CustomTooltip>
    </td>
  </tr>
);

export default ProductRow;
