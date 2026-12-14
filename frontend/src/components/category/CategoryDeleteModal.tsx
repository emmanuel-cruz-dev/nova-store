import { useEffect, useState } from "react";
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { AlertTriangle, Trash2 } from "lucide-react";

import { CategoryDeleteModalProps } from "../../types";

function CategoryDeleteModal({
  show,
  onClose,
  onConfirm,
  category,
  loading = false,
}: CategoryDeleteModalProps) {
  const hasProducts = (category?.product_count ?? 0) > 0;
  const isInactive = category ? !category.is_active : false;
  const canHardDelete = !hasProducts;

  const [hardDelete, setHardDelete] = useState(false);

  useEffect(() => {
    if (show) {
      setHardDelete(isInactive && canHardDelete);
    }
  }, [show, isInactive, canHardDelete]);

  if (!category) return null;

  const isPermanentAction = hardDelete && canHardDelete;
  const isBlocked = isInactive && hasProducts;

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center gap-2">
          <Trash2 size={20} className="text-danger" aria-hidden="true" />
          {isPermanentAction
            ? "Eliminar Categoría Permanentemente"
            : "Desactivar Categoría"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ fontSize: ".95rem" }}>
        <p className="mb-3">
          ¿Estás seguro de que deseas{" "}
          {isPermanentAction ? "eliminar permanentemente" : "desactivar"} la
          categoría <strong>{category.name}</strong>?
        </p>

        {hasProducts && (
          <Alert variant="warning" className="d-flex align-items-start gap-2">
            <AlertTriangle
              size={18}
              className="flex-shrink-0 mt-1"
              aria-hidden="true"
            />
            <div>
              Esta categoría tiene{" "}
              <strong>
                {category.product_count}{" "}
                {category.product_count === 1
                  ? "producto asociado"
                  : "productos asociados"}
              </strong>
              . No puede eliminarse permanentemente hasta reasignar esos
              productos, pero{" "}
              {isInactive ? "ya está inactiva" : "puedes desactivarla"}.
            </div>
          </Alert>
        )}

        {canHardDelete && !isInactive && (
          <Form.Check
            id="hard-delete-category"
            type="checkbox"
            checked={hardDelete}
            onChange={(e) => setHardDelete(e.target.checked)}
            label="Eliminar permanentemente (esta acción no se puede deshacer)"
            className="text-danger small"
          />
        )}

        {!isPermanentAction && !isBlocked && (
          <p className="text-muted small mb-0 mt-2">
            La categoría dejará de mostrarse a los clientes, pero podrás
            restaurarla en cualquier momento.
          </p>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button
          variant={isPermanentAction ? "danger" : "warning"}
          onClick={() => onConfirm(isPermanentAction)}
          disabled={loading || isBlocked}
        >
          <Trash2 size={16} className="me-1" aria-hidden="true" />
          {loading
            ? "Procesando..."
            : isPermanentAction
            ? "Eliminar Permanentemente"
            : "Desactivar"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default CategoryDeleteModal;
