import { z } from "zod";
import { isValidUrl } from "../utils";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre es requerido")
    .max(200, "El nombre no puede exceder 200 caracteres"),

  description: z
    .string()
    .max(500, "La descripción no puede exceder 500 caracteres")
    .optional()
    .or(z.literal("")),

  price: z
    .number({ message: "El precio debe ser un número" })
    .positive("El precio debe ser mayor a 0")
    .max(999999, "El precio es demasiado alto"),

  stock: z
    .number({ message: "El stock debe ser un número" })
    .int("El stock debe ser un número entero")
    .nonnegative("El stock no puede ser negativo")
    .max(999999, "El stock es demasiado alto"),

  rating: z
    .number({ message: "El rating debe ser un número" })
    .min(0, "El rating debe estar entre 0 y 5")
    .max(5, "El rating debe estar entre 0 y 5"),

  brand: z
    .string()
    .trim()
    .min(1, "La marca es requerida")
    .max(100, "La marca no puede exceder 100 caracteres"),

  category_id: z.coerce
    .number({ message: "La categoría es requerida" })
    .int()
    .positive("La categoría es requerida"),

  is_active: z.boolean(),

  image: z
    .string()
    .refine((val) => val === "" || isValidUrl(val), "Debe ser una URL válida"),
});

export type ProductFormData = z.infer<typeof productSchema>;
