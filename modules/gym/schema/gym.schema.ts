import { z } from "zod";

export const createGymSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().min(10).max(4000),
  city: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  address: z.string().max(300).optional(),
  franchiseTag: z.string().max(80).optional(),
});

export const updateGymSchema = createGymSchema.partial().extend({
  id: z.string().min(1),
});

export type CreateGymInput = z.infer<typeof createGymSchema>;
export type UpdateGymInput = z.infer<typeof updateGymSchema>;
