import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";

export class PlanRepository {
  async findByGymId(gymId: string) {
    return prisma.membershipPlan.findMany({
      where: { gymId, isActive: true },
      orderBy: { price: "asc" },
    });
  }

  async findById(id: string) {
    return prisma.membershipPlan.findUnique({
      where: { id },
    });
  }

  async create(data: Prisma.MembershipPlanUncheckedCreateInput) {
    return prisma.membershipPlan.create({ data });
  }

  async update(id: string, gymId: string, data: Prisma.MembershipPlanUpdateInput) {
    return prisma.membershipPlan.update({
      where: { id, gymId },
      data,
    });
  }
}

export const planRepository = new PlanRepository();
