import { useState } from "react";
import { toast } from "react-toastify";

import {
  useAdminCategories,
  useDeleteCategory,
  useRestoreCategory,
} from "./useCategories";
import { CategoryAdmin } from "../../types";
import { getApiErrorMessage } from "../../utils";

export function useCategoriesTable(initialPage = 1, initialLimit = 100) {
  const {
    categories,
    loading,
    error,
    refetch,
    page,
    limit,
    totalCategories,
    goToPage,
  } = useAdminCategories(initialPage, initialLimit, "all");

  const { deleteCategory, loading: loadingDelete } = useDeleteCategory();
  const { restoreCategory } = useRestoreCategory();

  const [showModal, setShowModal] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategoryAdmin | null>(null);
  const [restoringId, setRestoringId] = useState<number | null>(null);

  const totalPages = Math.ceil(totalCategories / limit);

  const notify = (message: string, type: "success" | "error" | string) => {
    if (type === "success") {
      toast.success(message);
    } else if (type === "error") {
      toast.error(message);
    } else {
      toast(message);
    }
  };

  const handleModalShow = () => {
    setSelectedCategoryId(null);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedCategoryId(null);
  };

  const handleCategorySaved = () => {
    setShowModal(false);
    setSelectedCategoryId(null);
    refetch();
  };

  const handleEditCategory = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
    setShowModal(true);
  };

  const handleDeleteCategory = (category: CategoryAdmin) => {
    setCategoryToDelete(category);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setCategoryToDelete(null);
  };

  const handleConfirmDelete = async (hard = false) => {
    if (loadingDelete || !categoryToDelete?.id) return;

    try {
      await deleteCategory(categoryToDelete.id, hard);
      notify(
        hard
          ? "Categoría eliminada permanentemente"
          : "Categoría desactivada exitosamente",
        "success"
      );
      handleCloseDeleteModal();
      refetch();
    } catch (err) {
      notify(
        getApiErrorMessage(err, "Error al eliminar la categoría"),
        "error"
      );
      console.error("Error al eliminar categoría:", err);
    }
  };

  const handleRestoreCategory = async (category: CategoryAdmin) => {
    if (restoringId !== null) return;

    setRestoringId(category.id);
    try {
      await restoreCategory(category.id);
      notify("Categoría restaurada exitosamente", "success");
      refetch();
    } catch (err) {
      notify(
        getApiErrorMessage(err, "Error al restaurar la categoría"),
        "error"
      );
      console.error("Error al restaurar categoría:", err);
    } finally {
      setRestoringId(null);
    }
  };

  return {
    categories,
    loading,
    error,
    page,
    totalPages,
    totalCategories,

    showModal,
    selectedCategoryId,
    showDeleteModal,
    categoryToDelete,
    loadingDelete,
    restoringId,

    goToPage,
    refetch,
    mutate: refetch,
    notify,
    handleModalShow,
    handleModalClose,
    handleCategorySaved,
    handleEditCategory,
    handleDeleteCategory,
    handleCloseDeleteModal,
    handleConfirmDelete,
    handleRestoreCategory,
  };
}

