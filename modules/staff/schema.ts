import { z } from "zod";
import { StaffRole } from "@prisma/client";

export const staffFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone must be at least 10 characters"),
  role: z.nativeEnum(StaffRole).default(StaffRole.TRAINER),
  salary: z.coerce.number().optional(),
  joinDate: z.date().optional(),
  isActive: z.boolean().default(true),
});

export type StaffFormInput = z.infer<typeof staffFormSchema>;
