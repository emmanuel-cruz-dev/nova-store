import { useState } from "react";
import { Button } from "react-bootstrap";
import { Info, TagPlus, Tags } from "lucide-react";

import {
  useCategoriesTable,
  useCategoriesFilter,
  useBulkSelection,
  useBulkCategoryActions,
} from "../../hooks";
import {
  BulkDeleteConfirmationModal,
  EmptySection,
  PaginationItem,
  ProductsResultsLoader,
  SectionHeader,
  CategoryFilters,
  CategoryTableWrapper,
  CategoryTableHeader,
  CategoryRow,
  CategoryTableRowSkeleton,
  CategorySidebarForm,
  BulkCategoryActionsToolbar,
  CategoryDeleteModal,
} from "..";
import { CheckboxState } from "../../types";

function CategoriesTable() {
  const {
    categories,
    loading,
    error,
    showModal,
    selectedCategoryId,
    showDeleteModal,
    categoryToDelete,
    loadingDelete,
    restoringId,
    notify,
    handleModalShow,
    handleModalClose,
    handleCategorySaved,
    handleEditCategory,
    handleDeleteCategory,
    handleCloseDeleteModal,
    handleConfirmDelete,
    handleRestoreCategory,
    mutate,
  } = useCategoriesTable(1, 100);

  const {
    searchTerm,
    statusFilter,
    productsFilter,
    hasActiveFilters,
    setSearchTerm,
    setStatusFilter,
    setProductsFilter,
    clearFilters,
    handlePageChange,
    filteredCategories,
    paginatedCategories,
    currentPage,
    totalPages,
  } = useCategoriesFilter(categories, 10);

  const {
    selectedIds,
    selectedCount,
    isSelected,
    toggleSelection,
    toggleSelectAll,
    checkboxState,
    deselectAll,
  } = useBulkSelection(paginatedCategories);

  const { isProcessing, bulkActivate, bulkDeactivate, bulkDelete } =
    useBulkCategoryActions(() => {
      mutate();
      deselectAll();
    });

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);

  const handleBulkActivate = () => {
    bulkActivate(selectedIds);
  };

  const handleBulkDeactivate = () => {
    bulkDeactivate(selectedIds);
  };

  const handleBulkDelete = () => {
    setShowBulkDeleteModal(true);
  };

  const confirmBulkDelete = () => {
    bulkDelete(selectedIds, true);
    setShowBulkDeleteModal(false);
  };

  const renderTableContent = () => {
    if (loading) {
      return (
        <tbody>
          {Array.from({ length: 5 }).map((_, index) => (
            <CategoryTableRowSkeleton key={`placeholder-${index}`} />
          ))}
        </tbody>
      );
    }

    if (error) {
      return (
        <tbody>
          <tr>
            <td colSpan={6} className="text-center text-danger">
              Error al cargar categorías
            </td>
          </tr>
        </tbody>
      );
    }

    return (
      <tbody>
        {paginatedCategories.map((category) => (
          <CategoryRow
            key={category.id}
            category={category}
            onEdit={handleEditCategory}
            onDelete={handleDeleteCategory}
            onRestore={handleRestoreCategory}
            isSelected={isSelected(category.id)}
            onToggleSelect={toggleSelection}
            isProcessing={isProcessing && isSelected(category.id)}
            isRestoring={restoringId === category.id}
          />
        ))}
      </tbody>
    );
  };

  const showEmptyState = !loading && !error && categories.length === 0;
  const showNoResults =
    !loading &&
    !error &&
    categories.length > 0 &&
    filteredCategories.length === 0;
  const showTable =
    !loading &&
    !error &&
    categories.length > 0 &&
    filteredCategories.length > 0;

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
        <button
          type="button"
          className="btn btn-primary mb-5 px-4 d-flex align-items-center gap-2"
          onClick={handleModalShow}
        >
          <TagPlus size={16} aria-hidden="true" />
          Crear categoría
        </button>
      </div>

      {(loading || categories.length > 0) && (
        <div className="bg-light py-3 rounded">
          <CategoryFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            productsFilter={productsFilter}
            setProductsFilter={setProductsFilter}
            hasActiveFilters={hasActiveFilters}
            clearFilters={clearFilters}
          />

          {loading ? (
            <ProductsResultsLoader />
          ) : (
            categories.length > 0 && (
              <p className="mt-3 text-center text-muted mb-0">
                <small>
                  {filteredCategories.length === categories.length
                    ? `Mostrando ${filteredCategories.length} categorías`
                    : `Mostrando ${filteredCategories.length} de ${categories.length} categorías`}
                </small>
              </p>
            )
          )}
        </div>
      )}

      <BulkCategoryActionsToolbar
        selectedCount={selectedCount}
        onClearSelection={deselectAll}
        onActivate={handleBulkActivate}
        onDeactivate={handleBulkDeactivate}
        onDelete={handleBulkDelete}
        isProcessing={isProcessing}
      />

      {showEmptyState && (
        <EmptySection
          title="Aún no hay categorías registradas"
          message="Crea categorías para organizar y clasificar los productos de tu tienda."
          icon={<Tags size={56} className="text-white" aria-hidden="true" />}
          showButton={false}
        />
      )}

      {showNoResults && (
        <div className="text-center py-5 bg-light rounded">
          <h5 className="text-muted">No se encontraron categorías</h5>
          <p className="text-muted">
            Intenta ajustar los filtros o{" "}
            <Button
              variant="link"
              className="p-0 text-decoration-none align-baseline"
              onClick={clearFilters}
            >
              limpiar todos los filtros
            </Button>
          </p>
        </div>
      )}

      {(loading || error || showTable) && (
        <>
          <CategoryTableWrapper>
            <CategoryTableHeader
              checkboxState={checkboxState as CheckboxState}
              onToggleSelectAll={toggleSelectAll}
            />
            {renderTableContent()}
          </CategoryTableWrapper>

          {showTable && (
            <small
              className="text-muted d-flex align-items-center gap-1 mt-3"
              style={{ lineHeight: 1 }}
            >
              <Info size={15} aria-hidden="true" />
              Las categorías <strong>inactivas</strong> no se muestran a los
              clientes
            </small>
          )}
        </>
      )}

      {showModal && (
        <CategorySidebarForm
          show={showModal}
          onHide={handleModalClose}
          categoryId={selectedCategoryId}
          onUpdate={notify}
          onSuccess={handleCategorySaved}
        />
      )}

      {categoryToDelete && (
        <CategoryDeleteModal
          show={showDeleteModal}
          onClose={handleCloseDeleteModal}
          onConfirm={handleConfirmDelete}
          category={categoryToDelete}
          loading={loadingDelete}
        />
      )}

      <BulkDeleteConfirmationModal
        show={showBulkDeleteModal}
        onHide={() => setShowBulkDeleteModal(false)}
        onConfirm={confirmBulkDelete}
        selectedCount={selectedCount}
        isProcessing={isProcessing}
        entitySingular="categoría"
        entityPlural="categorías"
        warningMessage="Solo se eliminarán permanentemente las categorías que no tengan productos asociados. Esta acción no se puede deshacer."
      />

      {totalPages > 1 && (
        <PaginationItem
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          isLoading={loading}
        />
      )}
    </section>
  );
}

export default CategoriesTable;
