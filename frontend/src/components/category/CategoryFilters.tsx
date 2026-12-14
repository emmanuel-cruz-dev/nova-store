import { Form, InputGroup, Row, Col, Button } from "react-bootstrap";
import { Search, X } from "lucide-react";

import {
  CategoryFiltersProps,
  CategoryProductsFilter,
  CategoryStatusFilter,
} from "../../types";

function CategoryFilters({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  productsFilter,
  setProductsFilter,
  hasActiveFilters,
  clearFilters,
}: CategoryFiltersProps) {
  return (
    <Row className="g-3 align-items-end">
      <Col md={6} lg={5}>
        <Form.Label
          htmlFor="category-search"
          className="mb-1 small fw-semibold"
        >
          Buscar categoría
        </Form.Label>
        <InputGroup>
          <InputGroup.Text>
            <Search size={18} aria-hidden="true" />
          </InputGroup.Text>
          <Form.Control
            id="category-search"
            type="text"
            placeholder="Nombre, slug o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </Col>

      <Col md={6} lg={3}>
        <Form.Label
          htmlFor="category-status"
          className="mb-1 small fw-semibold"
        >
          Estado
        </Form.Label>
        <Form.Select
          id="category-status"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as CategoryStatusFilter)
          }
        >
          <option value="all">Todos</option>
          <option value="active">Activos</option>
          <option value="inactive">Inactivos</option>
        </Form.Select>
      </Col>

      <Col md={6} lg={2}>
        <Form.Label
          htmlFor="category-products"
          className="mb-1 small fw-semibold"
        >
          Productos
        </Form.Label>
        <Form.Select
          id="category-products"
          value={productsFilter}
          onChange={(e) =>
            setProductsFilter(e.target.value as CategoryProductsFilter)
          }
        >
          <option value="all">Todas</option>
          <option value="with-products">Con productos</option>
          <option value="without-products">Sin productos</option>
        </Form.Select>
      </Col>

      {hasActiveFilters && (
        <Col xs={12} lg="auto">
          <Button
            variant="outline-secondary"
            onClick={clearFilters}
            className="w-100 d-flex align-items-center justify-content-center gap-2"
          >
            <X size={16} aria-hidden="true" /> Limpiar filtros
          </Button>
        </Col>
      )}
    </Row>
  );
}

export default CategoryFilters;
