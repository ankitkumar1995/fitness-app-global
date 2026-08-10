import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";

export class PaymentRepository {
  async findByGymId(gymId: string) {
    return prisma.payment.findMany({
      where: { gymId },
      include: { member: { select: { name: true, phone: true } } },
      orderBy: { paidAt: "desc" },
    });
  }

  async findByMemberId(memberId: string) {
    return prisma.payment.findMany({
      where: { memberId },
      orderBy: { paidAt: "desc" },
    });
  }

  async create(data: Prisma.PaymentUncheckedCreateInput) {
    return prisma.payment.create({ data, include: { member: true } });
  }

  async getTotalRevenue(gymId: string, startDate?: Date, endDate?: Date) {
    const where: Prisma.PaymentWhereInput = { gymId };
    
    if (startDate || endDate) {
      where.paidAt = {};
      if (startDate) where.paidAt.gte = startDate;
      if (endDate) where.paidAt.lte = endDate;
    }

    const result = await prisma.payment.aggregate({
      where,
      _sum: { amount: true },
    });
    
    return result._sum.amount ? Number(result._sum.amount) : 0;
  }
}

export const paymentRepository = new PaymentRepository();
