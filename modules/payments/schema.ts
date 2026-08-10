import { z } from "zod";
import { PaymentMode } from "@prisma/client";

export const paymentFormSchema = z.object({
  memberId: z.string().min(1, "Member is required"),
  amount: z.coerce.number().min(1, "Amount must be greater than 0"),
  mode: z.nativeEnum(PaymentMode).default(PaymentMode.CASH),
  note: z.string().optional(),
  paidAt: z.date().optional(),
});

export type PaymentFormInput = z.infer<typeof paymentFormSchema>;
