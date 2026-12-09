import { CategoryDataProps } from "../../types";

export function handleRetry() {
  window.location.reload();
}

export const getColSize = (displayCategories: CategoryDataProps[]) => {
  const count = displayCategories.length;
  if (count === 1) return 12;
  if (count === 2) return 6;
  if (count === 3) return 4;
  return 3;
};

export const getStockStatus = (
  stock: number
): {
  label: string;
  color: string;
  description: string;
} => {
  if (stock <= 5)
    return {
      label: "Crítico",
      color: "danger",
      description: "Quedan muy pocas unidades",
    };

  if (stock <= 10)
    return {
      label: "Bajo",
      color: "warning",
      description: "Conviene reponer stock",
    };

  if (stock <= 20)
    return {
      label: "OK",
      color: "success",
      description: "Stock saludable",
    };

  return {
    label: "Alto",
    color: "primary",
    description: "Stock elevado",
  };
};

export const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ");

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as { response?: unknown }).response === "object"
  ) {
    const data = (error as { response?: { data?: { detail?: unknown } } })
      .response?.data;
    if (typeof data?.detail === "string" && data.detail.trim()) {
      return data.detail;
    }
    if (Array.isArray(data?.detail) && data.detail.length > 0) {
      const firstMsg = data.detail[0]?.msg;
      if (typeof firstMsg === "string" && firstMsg.trim()) {
        return firstMsg;
      }
    }
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return fallback;
};
