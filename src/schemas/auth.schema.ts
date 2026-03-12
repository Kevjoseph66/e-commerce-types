import { z } from "zod";

// ─── Auth Schemas ────────────────────────────────────────────────────────────

export const syncUserSchema = z.object({
  email: z.string().email("Email inválido"),
  fullName: z.string().min(2, "Mínimo 2 caracteres").max(255).optional(),
  phone: z.string().min(7).max(30).optional(),
});

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(255).optional(),
  phone: z.string().min(7).max(30).optional(),
});

export type SyncUserInput = z.infer<typeof syncUserSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
