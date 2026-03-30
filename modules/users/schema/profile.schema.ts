import { z } from "zod";
import { DietPreference } from "@prisma/client";

export const healthProfileSchema = z.object({
  heightCm: z.number().int().min(120).max(230).optional(),
  weightKg: z.number().min(30).max(250).optional(),
  goals: z.string().max(2000).optional(),
  dietPreference: z.nativeEnum(DietPreference).optional(),
  notes: z.string().max(2000).optional(),
});

export type HealthProfileInput = z.infer<typeof healthProfileSchema>;
