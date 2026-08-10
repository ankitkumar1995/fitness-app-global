import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";

export class MemberRepository {
  async findByGymId(gymId: string, query?: string) {
    const where: Prisma.MemberWhereInput = { gymId };
    
    if (query) {
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { phone: { contains: query } },
      ];
    }

    return prisma.member.findMany({
      where,
      include: { plan: true },
      orderBy: { joinDate: "desc" },
    });
  }

  async findById(id: string, gymId: string) {
    return prisma.member.findFirst({
      where: { id, gymId },
      include: {
        plan: true,
        payments: { orderBy: { paidAt: "desc" } },
        attendances: { orderBy: { checkedAt: "desc" }, take: 30 },
      },
    });
  }

  async create(data: Prisma.MemberUncheckedCreateInput) {
    return prisma.member.create({ data });
  }

  async update(id: string, data: Prisma.MemberUpdateInput) {
    return prisma.member.update({
      where: { id },
      data,
    });
  }

  async countActive(gymId: string) {
    return prisma.member.count({
      where: { gymId, status: "ACTIVE" },
    });
  }
}

export const memberRepository = new MemberRepository();
