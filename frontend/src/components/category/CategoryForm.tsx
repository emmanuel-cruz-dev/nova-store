import { Form, Row, Col, Alert } from "react-bootstrap";

import { CategoryFormProps } from "../../types";
import { getApiErrorMessage } from "../../utils";

function CategoryForm({
  register,
  errors,
  watch,
  setValue,
  isEditMode,
  error,
}: CategoryFormProps) {
  const nameLength = watch("name")?.length || 0;
  const slugLength = watch("slug")?.length || 0;
  const descriptionLength = watch("description")?.length || 0;
  const imageUrl = watch("image");

  return (
    <>
      {error && (
        <Alert variant="danger" dismissible>
          {getApiErrorMessage(error, "Error desconocido")}
        </Alert>
      )}

      {imageUrl && (
        <figure className="text-center mb-4">
          <img
            src={imageUrl}
            alt={watch("name") || "Categoría"}
            className="img-fluid rounded"
            style={{ maxHeight: "140px", objectFit: "contain" }}
          />
        </figure>
      )}

      <Row className="mb-3">
        <Form.Group as={Col} controlId="categoryFormName">
          <Form.Label className="mb-1">
            Nombre <span className="text-danger">*</span>
          </Form.Label>
          <Form.Control
            type="text"
            {...register("name")}
            autoComplete="off"
            isInvalid={!!errors.name}
            maxLength={100}
            placeholder="Ej. Tecnología"
          />
          <Form.Control.Feedback type="invalid">
            {errors.name?.message}
          </Form.Control.Feedback>
          <Form.Text className="text-muted">
            {nameLength}/100 caracteres
          </Form.Text>
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group as={Col} md={8} controlId="categoryFormSlug">
          <Form.Label className="mb-1">Slug</Form.Label>
          <Form.Control
            type="text"
            {...register("slug")}
            autoComplete="off"
            isInvalid={!!errors.slug}
            maxLength={100}
            placeholder="ej. tecnologia"
          />
          <Form.Control.Feedback type="invalid">
            {errors.slug?.message}
          </Form.Control.Feedback>
          <Form.Text className="text-muted">
            {isEditMode
              ? `${slugLength}/100 caracteres. Si queda vacío, se mantiene el actual.`
              : `Opcional (${slugLength}/100). Se genera automáticamente si se deja vacío.`}
          </Form.Text>
        </Form.Group>

        <Form.Group as={Col} md={4} controlId="categoryFormStatus">
          <Form.Label className="mb-1">Estado</Form.Label>
          <Form.Select
            value={watch("is_active") ? "true" : "false"}
            onChange={(e) => setValue("is_active", e.target.value === "true")}
            isInvalid={!!errors.is_active}
          >
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            {errors.is_active?.message}
          </Form.Control.Feedback>
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="categoryFormDescription">
          <Form.Label className="mb-1">Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            {...register("description")}
            isInvalid={!!errors.description}
            maxLength={500}
            placeholder="Descripción de la categoría..."
          />
          <Form.Control.Feedback type="invalid">
            {errors.description?.message}
          </Form.Control.Feedback>
          <Form.Text className="text-muted">
            {descriptionLength}/500 caracteres
          </Form.Text>
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="categoryFormImage">
          <Form.Label className="mb-1">URL de Imagen</Form.Label>
          <Form.Control
            type="url"
            {...register("image")}
            placeholder="https://ejemplo.com/categoria.jpg"
            maxLength={500}
            isInvalid={!!errors.image}
          />
          <Form.Control.Feedback type="invalid">
            {errors.image?.message}
          </Form.Control.Feedback>
        </Form.Group>
      </Row>
    </>
  );
}

export default CategoryForm;

