import { z } from "zod";
import { DietPreference } from "@prisma/client";

export const dietGenerateSchema = z.object({
  goal: z.enum(["weight-loss", "muscle-gain", "maintenance", "endurance"]),
  preference: z.nativeEnum(DietPreference).default(DietPreference.CUSTOM),
  caloriesTarget: z.number().int().min(1200).max(4500).optional(),
  allergies: z.array(z.string()).optional(),
});

export type DietGenerateInput = z.infer<typeof dietGenerateSchema>;
