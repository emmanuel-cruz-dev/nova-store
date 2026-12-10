import { Form } from "react-bootstrap";

import { useIndeterminateCheckbox } from "../../hooks";
import { CheckboxState } from "../../types";

function CategoryTableHeader({
  checkboxState,
  onToggleSelectAll,
}: {
  checkboxState: CheckboxState;
  onToggleSelectAll: () => void;
}) {
  const checkboxRef = useIndeterminateCheckbox(checkboxState);

  return (
    <thead>
      <tr>
        <th className="text-center" style={{ width: "50px" }}>
          <Form.Check
            id="select-all-categories"
            ref={checkboxRef}
            type="checkbox"
            checked={checkboxState === "checked"}
            onChange={onToggleSelectAll}
            aria-label="Seleccionar todas las categorías"
          />
        </th>
        <th>Nombre</th>
        <th>Slug</th>
        <th>Productos</th>
        <th>Estado</th>
        <th style={{ width: "220px", height: "100%" }}>Acciones</th>
      </tr>
    </thead>
  );
}

export default CategoryTableHeader;

