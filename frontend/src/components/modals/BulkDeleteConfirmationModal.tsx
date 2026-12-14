import { Modal, Button, Alert } from "react-bootstrap";
import { Trash2 } from "lucide-react";

import { BulkDeleteConfirmationModalProps } from "../../types";

function BulkDeleteConfirmationModal({
  show,
  onHide,
  onConfirm,
  selectedCount,
  isProcessing,
  entitySingular = "producto",
  entityPlural = "productos",
  warningMessage,
}: BulkDeleteConfirmationModalProps) {
  const isSingle = selectedCount === 1;
  const entityLabel = isSingle ? entitySingular : entityPlural;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title className="text-danger d-flex align-items-center gap-2">
          <Trash2 size={24} aria-hidden="true" />
          Confirmar Eliminación
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="danger">
          <strong>¡Advertencia!</strong> Esta acción no se puede deshacer.
        </Alert>
        <p>
          ¿Estás seguro de que deseas eliminar <strong>{selectedCount}</strong>{" "}
          {entityLabel}?
        </p>
        <p className="text-muted mb-0">
          <small>
            {warningMessage ||
              `Todos los datos de ${
                isSingle
                  ? `este/a ${entitySingular}`
                  : `estos/as ${entityPlural}`
              } se eliminarán permanentemente.`}
          </small>
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide} disabled={isProcessing}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isProcessing}>
          {isProcessing ? "Eliminando..." : "Eliminar Permanentemente"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default BulkDeleteConfirmationModal;
