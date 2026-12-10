import { Offcanvas, Button, Spinner } from "react-bootstrap";

import { useCategoryForm } from "../../hooks";
import CategoryForm from "./CategoryForm";
import { CategorySidebarFormProps } from "../../types";

function CategorySidebarForm({
  show,
  onHide,
  categoryId,
  onUpdate,
  onSuccess,
}: CategorySidebarFormProps) {
  const {
    register,
    handleSubmit,
    errors,
    watch,
    setValue,
    loadingCategory,
    saving,
    loading,
    error,
    isEditMode,
    resetForm,
  } = useCategoryForm(categoryId, onUpdate, onSuccess);

  const handleClose = () => {
    resetForm();
    onHide();
  };

  return (
    <Offcanvas
      show={show}
      onHide={handleClose}
      placement="end"
      style={{ width: "500px", maxWidth: "90vw" }}
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title className="fw-bold">
          {isEditMode ? "Editar Categoría" : "Crear Nueva Categoría"}
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column p-0">
        {loadingCategory ? (
          <div className="text-center py-5 flex-grow-1 d-flex align-items-center justify-content-center">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Cargando...</span>
            </Spinner>
          </div>
        ) : (
          <>
            <div className="flex-grow-1 overflow-auto px-4 py-3">
              <form id="category-form" onSubmit={handleSubmit}>
                <CategoryForm
                  register={register}
                  errors={errors}
                  watch={watch}
                  setValue={setValue}
                  isEditMode={isEditMode}
                  error={error}
                />
              </form>
            </div>

            <div className="d-flex gap-2 p-3 border-top bg-light">
              <Button
                variant="secondary"
                onClick={handleClose}
                disabled={saving}
                className="flex-fill"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                form="category-form"
                variant="primary"
                disabled={loading || saving}
                className="flex-fill"
              >
                {saving ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Guardando...
                  </>
                ) : isEditMode ? (
                  "Guardar Cambios"
                ) : (
                  "Crear Categoría"
                )}
              </Button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default CategorySidebarForm;

