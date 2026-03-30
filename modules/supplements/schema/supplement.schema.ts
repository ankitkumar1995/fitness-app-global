import { z } from "zod";

export const supplementQuerySchema = z.object({
  q: z.string().max(80).optional(),
});
