import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";

export class StaffRepository {
  async findByGymId(gymId: string) {
    return prisma.staff.findMany({
      where: { gymId, isActive: true },
      orderBy: { joinDate: "desc" },
    });
  }

  async create(data: Prisma.StaffUncheckedCreateInput) {
    return prisma.staff.create({ data });
  }

  async update(id: string, gymId: string, data: Prisma.StaffUpdateInput) {
    return prisma.staff.update({
      where: { id, gymId },
      data,
    });
  }
}

export const staffRepository = new StaffRepository();
