import { z } from "zod";
import { DietPreference, MemberStatus } from "@prisma/client";

export const memberFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone must be at least 10 characters"),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
  healthGoal: z.string().optional(),
  dietPreference: z.nativeEnum(DietPreference).default(DietPreference.CUSTOM),
  membershipPlanId: z.string().min(1, "Plan is required"),
  joinDate: z.date().optional(),
  notes: z.string().optional(),
});

export type MemberFormInput = z.infer<typeof memberFormSchema>;
