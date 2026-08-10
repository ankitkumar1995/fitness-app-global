import { z } from "zod";

export const planFormSchema = z.object({
  name: z.string().min(2, "Plan name must be at least 2 characters"),
  durationDays: z.coerce.number().min(1, "Duration must be at least 1 day"),
  price: z.coerce.number().min(0, "Price cannot be negative"),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
});

export type PlanFormInput = z.infer<typeof planFormSchema>;
