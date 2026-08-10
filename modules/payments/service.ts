import { paymentRepository } from "./repository";
import { PaymentFormInput } from "./schema";
import { whatsappService } from "@/lib/notifications/whatsapp.service";
import { prisma } from "@/lib/db";

export class PaymentService {
  async recordPayment(gymId: string, data: PaymentFormInput) {
    // Generate a simple receipt number
    const receiptNo = `RCPT-${gymId.substring(0, 4).toUpperCase()}-${Date.now()}`;
    
    return paymentRepository.create({
      ...data,
      gymId,
      receiptNo,
      paidAt: data.paidAt || new Date(),
    });

    // Fire & Forget background notification
    const member = await prisma.member.findUnique({ where: { id: data.memberId } });
    if (member && member.phone) {
      whatsappService.sendReceipt(member.phone, data.amount).catch(console.error);
    }

    return payment;
  }
}

export const paymentService = new PaymentService();
