import { z } from "zod";

export const classFormSchema = z.object({
  name: z.string().min(2, "Class name must be at least 2 characters"),
  instructor: z.string().optional(),
  capacity: z.coerce.number().min(1).default(20),
  startTime: z.coerce.date(),
  duration: z.coerce.number().min(10).default(60), // in minutes
});

export type ClassFormInput = z.infer<typeof classFormSchema>;

export const bookingFormSchema = z.object({
  classId: z.string().min(1),
  memberId: z.string().min(1),
});
