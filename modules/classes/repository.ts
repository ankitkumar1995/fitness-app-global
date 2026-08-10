import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";

export class ClassRepository {
  async findUpcomingByGymId(gymId: string) {
    const now = new Date();
    return prisma.gymClass.findMany({
      where: { gymId, isActive: true, startTime: { gte: now } },
      include: {
        _count: { select: { bookings: { where: { status: "CONFIRMED" } } } }
      },
      orderBy: { startTime: "asc" },
    });
  }

  async findById(id: string) {
    return prisma.gymClass.findUnique({
      where: { id },
      include: {
        bookings: {
          include: { member: { select: { name: true, phone: true } } }
        }
      }
    });
  }

  async create(data: Prisma.GymClassUncheckedCreateInput) {
    return prisma.gymClass.create({ data });
  }

  async bookClass(classId: string, memberId: string) {
    return prisma.classBooking.create({
      data: { classId, memberId, status: "CONFIRMED" }
    });
  }

  async countBookings(classId: string) {
    return prisma.classBooking.count({
      where: { classId, status: "CONFIRMED" }
    });
  }
}

export const classRepository = new ClassRepository();
