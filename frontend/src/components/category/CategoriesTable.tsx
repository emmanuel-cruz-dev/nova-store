import { TagPlus } from "lucide-react";

import { SectionHeader } from "..";

function CategoriesTable() {
  return (
    <section>
      <div
        className="d-flex justify-content-between align-items-center"
        style={{ marginBottom: "-28px" }}
      >
        <SectionHeader
          title="Categorías"
          subtitle="Gestiona las categorías de tu tienda"
        />
        <button className="btn btn-primary mb-5 px-4 d-flex align-items-center gap-2">
          <TagPlus size={16} />
          Crear categoría
        </button>
      </div>
    </section>
  );
}

export default CategoriesTable;
