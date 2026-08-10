// lib/notifications/whatsapp.service.ts
// In the future, integrate MSG91, WATI, or Interakt API here.

export class WhatsAppService {
  async sendPaymentReminder(memberPhone: string, amount: number, dueDate: Date) {
    console.log(`[WHATSAPP STUB] Sending reminder to ${memberPhone} for fee ₹${amount} due on ${dueDate.toLocaleDateString()}`);
    // Example MSG91 API call
    // await fetch("https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/", { ... })
  }

  async sendReceipt(memberPhone: string, amount: number, receiptUrl?: string) {
    console.log(`[WHATSAPP STUB] Sending payment receipt to ${memberPhone} for ₹${amount}`);
  }

  async sendExpiryAlert(memberPhone: string, memberName: string, daysLeft: number) {
    console.log(`[WHATSAPP STUB] Alerting ${memberName} (${memberPhone}): Membership expires in ${daysLeft} days.`);
  }
}

export const whatsappService = new WhatsAppService();
