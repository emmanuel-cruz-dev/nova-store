import { z } from "zod";

import { isValidUrl } from "../utils";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre es requerido")
    .max(100, "El nombre no puede exceder 100 caracteres"),

  slug: z
    .string()
    .trim()
    .max(100, "El slug no puede exceder 100 caracteres")
    .refine(
      (val) => val === "" || /[a-zA-Z0-9]/.test(val),
      "El slug debe contener al menos un carácter alfanumérico"
    ),

  description: z
    .string()
    .max(500, "La descripción no puede exceder 500 caracteres")
    .optional()
    .or(z.literal("")),

  image: z
    .string()
    .trim()
    .max(500, "La URL de la imagen no puede exceder 500 caracteres")
    .refine((val) => val === "" || isValidUrl(val), "Debe ser una URL válida"),

  is_active: z.boolean(),
});

export type CategoryFormData = z.infer<typeof categorySchema>;

