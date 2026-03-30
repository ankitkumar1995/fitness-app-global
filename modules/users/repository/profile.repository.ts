import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export const profileRepository = {
  upsertForUser(
    userId: string,
    data: Omit<Prisma.HealthProfileUncheckedUpdateInput, "userId" | "id">,
  ) {
    return prisma.healthProfile.upsert({
      where: { userId },
      create: { ...data, userId } as Prisma.HealthProfileUncheckedCreateInput,
      update: data,
    });
  },

  getForUser(userId: string) {
    return prisma.healthProfile.findUnique({ where: { userId } });
  },
};
