import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must not exceed 80 characters"),
  email: z
    .string()
    .email("Please provide a valid email address")
    .min(5, "Email is too short")
    .max(100, "Email must not exceed 100 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must not exceed 2000 characters"),
  // Honeypot field - must be empty for legitimate users
  website_hp: z.string().max(0, "Bot submission detected").optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

