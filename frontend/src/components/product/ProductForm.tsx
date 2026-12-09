import { Form, Row, Col, Alert } from "react-bootstrap";

import { ProductFormProps } from "../../types";
import { useCategories } from "../../hooks";

function ProductForm({
  register,
  errors,
  watch,
  error,
  errorUpdate,
  setValue,
}: ProductFormProps) {
  const {
    categories,
    loading: loadingCategories,
    error: errorCategories,
  } = useCategories();
  const nameLength = watch("name")?.length || 0;
  const descriptionLength = watch("description")?.length || 0;
  const imageUrl = watch("image");

  return (
    <>
      {(error || errorUpdate || errorCategories) && (
        <Alert variant="danger" dismissible>
          {error?.message ||
            errorUpdate?.message ||
            errorCategories?.message ||
            "Error desconocido"}
        </Alert>
      )}

      {imageUrl && (
        <figure className="text-center mb-4">
          <img
            src={imageUrl}
            alt={watch("name") || "Producto"}
            className="img-fluid rounded"
            style={{ maxHeight: "140px", objectFit: "contain" }}
          />
        </figure>
      )}

      <Row className="mb-3">
        <Form.Group as={Col} md={8} controlId="formName">
          <Form.Label className="mb-1">
            Nombre <span className="text-danger">*</span>
          </Form.Label>
          <Form.Control
            type="text"
            {...register("name")}
            autoComplete="off"
            isInvalid={!!errors.name}
            maxLength={200}
            placeholder="Ej. Remera blanca"
          />
          <Form.Control.Feedback type="invalid">
            {errors.name?.message}
          </Form.Control.Feedback>
          <Form.Text className="text-muted">
            {nameLength}/200 caracteres
          </Form.Text>
        </Form.Group>

        <Form.Group as={Col} md={4} controlId="formPrice">
          <Form.Label className="mb-1">
            Precio ($) <span className="text-danger">*</span>
          </Form.Label>
          <Form.Control
            type="number"
            {...register("price", { valueAsNumber: true })}
            min="0"
            step="0.01"
            isInvalid={!!errors.price}
          />
          <Form.Control.Feedback type="invalid">
            {errors.price?.message}
          </Form.Control.Feedback>
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="formDescription">
          <Form.Label className="mb-1">Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            {...register("description")}
            isInvalid={!!errors.description}
            maxLength={500}
            placeholder="Detalles del producto..."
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
        <Form.Group as={Col} md={4} controlId="formStock">
          <Form.Label className="mb-1">Stock</Form.Label>
          <Form.Control
            type="number"
            {...register("stock", { valueAsNumber: true })}
            min="0"
            isInvalid={!!errors.stock}
          />
          <Form.Control.Feedback type="invalid">
            {errors.stock?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group as={Col} md={4} controlId="formRating">
          <Form.Label className="mb-1">Rating</Form.Label>
          <Form.Control
            type="number"
            {...register("rating", { valueAsNumber: true })}
            min="0"
            max="5"
            step="0.1"
            isInvalid={!!errors.rating}
          />
          <Form.Control.Feedback type="invalid">
            {errors.rating?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group as={Col} md={4} controlId="formBrand">
          <Form.Label className="mb-1">Marca</Form.Label>
          <Form.Control
            type="text"
            {...register("brand")}
            isInvalid={!!errors.brand}
            maxLength={100}
            placeholder="Ej. Nike"
          />
          <Form.Control.Feedback type="invalid">
            {errors.brand?.message}
          </Form.Control.Feedback>
        </Form.Group>
      </Row>

      <Row className="mb-3">
        <Form.Group as={Col} md={8} controlId="formCategory">
          <Form.Label className="mb-1">
            Categoría <span className="text-danger">*</span>
          </Form.Label>
          <Form.Select
            {...register("category_id", { valueAsNumber: true })}
            isInvalid={!!errors.category_id}
            disabled={loadingCategories}
          >
            <option value="0" disabled>
              {loadingCategories
                ? "Cargando categorías..."
                : "Seleccionar categoría"}
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            {errors.category_id?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group as={Col} md={4} controlId="formStatus">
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
        <Form.Group as={Col} controlId="formImage">
          <Form.Label className="mb-1">URL de Imagen</Form.Label>
          <Form.Control
            type="url"
            {...register("image")}
            placeholder="https://ejemplo.com/imagen.jpg"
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

export default ProductForm;
