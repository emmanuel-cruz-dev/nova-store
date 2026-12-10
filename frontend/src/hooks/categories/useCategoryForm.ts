import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  useCategoryById,
  useCreateCategory,
  useUpdateCategory,
} from "./useCategories";
import {
  categorySchema,
  CategoryFormData,
} from "../../schemas/categorySchema";
import { NotificationType } from "../../types";
import { getApiErrorMessage } from "../../utils";

const INITIAL_VALUES: CategoryFormData = {
  name: "",
  slug: "",
  description: "",
  image: "",
  is_active: true,
};

export function useCategoryForm(
  categoryId: number | null,
  onUpdate: (message: string, type: NotificationType) => void,
  onSuccess: () => void
) {
  const isEditMode = !!categoryId;

  const {
    category,
    loading: loadingCategory,
    error: errorCategory,
  } = useCategoryById(categoryId, true);

  const {
    updateCategory,
    loading: loadingUpdate,
    error: errorUpdate,
  } = useUpdateCategory();

  const {
    createCategory,
    loading: loadingCreate,
    error: errorCreate,
  } = useCreateCategory();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: INITIAL_VALUES,
  });

  const saving = loadingUpdate || loadingCreate || isSubmitting;
  const loading = loadingUpdate || loadingCreate;
  const error = errorCategory || errorUpdate || errorCreate;

  useEffect(() => {
    if (category && isEditMode) {
      reset({
        name: category.name || "",
        slug: category.slug || "",
        description: category.description || "",
        image: category.image || "",
        is_active: category.is_active ?? true,
      });
    } else if (!isEditMode) {
      reset(INITIAL_VALUES);
    }
  }, [category, isEditMode, reset]);

  const onSubmit = async (data: CategoryFormData) => {
    const payload = {
      ...data,
      description: data.description || "",
    };

    try {
      if (isEditMode && categoryId) {
        await updateCategory(categoryId, payload);
        onUpdate("Categoría actualizada exitosamente", "success");
      } else {
        await createCategory(payload);
        onUpdate("Categoría creada exitosamente", "success");
      }
      onSuccess();
    } catch (err) {
      const fallback = `Error al ${
        isEditMode ? "actualizar" : "crear"
      } la categoría`;
      onUpdate(getApiErrorMessage(err, fallback), "error");
      console.error(`${fallback}:`, err);
    }
  };

  const resetForm = () => {
    reset(INITIAL_VALUES);
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    watch,
    setValue,
    loadingCategory,
    saving,
    loading,
    error,
    isEditMode,
    resetForm,
  };
}

