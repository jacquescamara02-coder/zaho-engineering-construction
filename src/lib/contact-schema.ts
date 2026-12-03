import { z } from "zod";

export const contactSchema = z.object({
  full_name: z.string().trim().min(2, "Indiquez votre nom").max(100),
  company: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().min(8, "Numéro invalide").max(30).regex(/^[+\d\s().-]+$/, "Numéro invalide"),
  service: z.string().trim().min(1, "Choisissez un service").max(120),
  location: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(10, "Message trop court (10 caractères min.)").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
