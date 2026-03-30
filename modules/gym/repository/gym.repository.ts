import { prisma } from "@/lib/db";

export const gymRepository = {
  listPublicByCity(city: string, take = 50) {
    return prisma.gym.findMany({
      where: { city: { equals: city, mode: "insensitive" }, isApproved: true },
      take,
      orderBy: { name: "asc" },
      include: { subscription: true },
    });
  },

  listApproved(take = 100) {
    return prisma.gym.findMany({
      where: { isApproved: true },
      take,
      orderBy: { updatedAt: "desc" },
      include: { subscription: true },
    });
  },

  findBySlug(slug: string) {
    return prisma.gym.findUnique({
      where: { slug },
      include: { owner: true, subscription: true },
    });
  },

  findOwned(ownerId: string) {
    return prisma.gym.findMany({
      where: { ownerId },
      include: { subscription: true },
      orderBy: { updatedAt: "desc" },
    });
  },

  create(data: Parameters<typeof prisma.gym.create>[0]["data"]) {
    return prisma.gym.create({ data });
  },

  update(
    id: string,
    ownerId: string,
    data: Parameters<typeof prisma.gym.update>[0]["data"],
  ) {
    return prisma.gym.update({
      where: { id, ownerId },
      data,
    });
  },

  setApproved(id: string, isApproved: boolean) {
    return prisma.gym.update({ where: { id }, data: { isApproved } });
  },
};
