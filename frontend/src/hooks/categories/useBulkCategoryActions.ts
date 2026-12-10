import { useState, useCallback } from "react";
import { toast } from "react-toastify";

import { categoryService } from "../../api";

export function useBulkCategoryActions(onSuccess: () => void) {
  const [isProcessing, setIsProcessing] = useState(false);

  const bulkActivate = useCallback(
    async (categoryIds: number[]) => {
      setIsProcessing(true);
      try {
        const result = await categoryService.bulkUpdateStatus(
          categoryIds,
          true
        );

        if (result.success) {
          toast.success(
            `${result.count} categoría(s) activada(s) correctamente`
          );
        } else {
          toast.warning(
            `${result.count} de ${categoryIds.length} categorías activadas. Algunas fallaron.`
          );
        }
        onSuccess();
      } catch (error) {
        toast.error("Error al activar categorías");
        console.error(error);
      } finally {
        setIsProcessing(false);
      }
    },
    [onSuccess]
  );

  const bulkDeactivate = useCallback(
    async (categoryIds: number[]) => {
      setIsProcessing(true);
      try {
        const result = await categoryService.bulkUpdateStatus(
          categoryIds,
          false
        );

        if (result.success) {
          toast.success(
            `${result.count} categoría(s) desactivada(s) correctamente`
          );
        } else {
          toast.warning(
            `${result.count} de ${categoryIds.length} categorías desactivadas. Algunas fallaron.`
          );
        }
        onSuccess();
      } catch (error) {
        toast.error("Error al desactivar categorías");
        console.error(error);
      } finally {
        setIsProcessing(false);
      }
    },
    [onSuccess]
  );

  const bulkDelete = useCallback(
    async (categoryIds: number[], hard = false) => {
      setIsProcessing(true);
      try {
        const result = await categoryService.bulkDelete(categoryIds, hard);

        if (result.success) {
          toast.success(
            hard
              ? `${result.count} categoría(s) eliminada(s) permanentemente`
              : `${result.count} categoría(s) desactivada(s) correctamente`
          );
        } else {
          toast.warning(
            `${result.count} de ${categoryIds.length} categorías procesadas. Algunas tienen productos asociados o fallaron.`
          );
        }
        onSuccess();
      } catch (error) {
        toast.error("Error al eliminar categorías");
        console.error(error);
      } finally {
        setIsProcessing(false);
      }
    },
    [onSuccess]
  );

  return {
    isProcessing,

    bulkActivate,
    bulkDeactivate,
    bulkDelete,
  };
}
