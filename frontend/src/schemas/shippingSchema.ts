import { z } from "zod";

export const shippingSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "El nombre es requerido")
    .max(50, "Máximo 50 caracteres"),
  lastName: z
    .string()
    .trim()
    .min(1, "El apellido es requerido")
    .max(50, "Máximo 50 caracteres"),
  email: z.string().trim().email("Email inválido"),
  phone: z
    .string()
    .trim()
    .min(8, "El teléfono debe tener al menos 8 caracteres")
    .max(20, "Máximo 20 caracteres"),
  address: z
    .string()
    .trim()
    .min(5, "La dirección debe tener al menos 5 caracteres")
    .max(200, "Máximo 200 caracteres"),
  city: z
    .string()
    .trim()
    .min(2, "La ciudad es requerida")
    .max(50, "Máximo 50 caracteres"),
  state: z
    .string()
    .trim()
    .min(2, "La provincia/estado es requerida")
    .max(50, "Máximo 50 caracteres"),
  zipCode: z
    .string()
    .trim()
    .min(3, "El código postal es requerido")
    .max(20, "Máximo 20 caracteres"),
  country: z
    .string()
    .trim()
    .min(2, "El país es requerido")
    .max(50, "Máximo 50 caracteres"),
  paymentMethod: z.enum([
    "credit_card",
    "debit_card",
    "paypal",
    "cash_on_delivery",
  ]),
  notes: z.string().max(500, "Máximo 500 caracteres").optional(),
});

export type ShippingFormData = z.infer<typeof shippingSchema>;
