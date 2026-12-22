import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresá tu nombre")
    .max(60, "Máximo 60 caracteres"),
  email: z.email("Ingresá un email válido"),
  subject: z
    .string()
    .trim()
    .min(3, "Escribí un asunto")
    .max(100, "Máximo 100 caracteres"),
  message: z
    .string()
    .trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .max(300, "Máximo 300 caracteres"),

  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
