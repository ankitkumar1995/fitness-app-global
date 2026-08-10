import { prisma } from "@/lib/db";
import { Prisma } from "@prisma/client";

export class AttendanceRepository {
  async findTodayByGymId(gymId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return prisma.attendance.findMany({
      where: {
        gymId,
        checkedAt: {
          gte: today,
        },
      },
      include: { 
        member: { 
          select: { name: true, phone: true, photo: true, qrCode: true } 
        } 
      },
      orderBy: { checkedAt: "desc" },
    });
  }

  async markAttendance(gymId: string, memberId: string, note?: string) {
    return prisma.attendance.create({
      data: {
        gymId,
        memberId,
        note,
      },
      include: { member: true },
    });
  }

  async countToday(gymId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return prisma.attendance.count({
      where: {
        gymId,
        checkedAt: { gte: today },
      },
    });
  }
}

export const attendanceRepository = new AttendanceRepository();
