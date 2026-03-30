import { prisma } from "@/lib/db";

export const exerciseRepository = {
  findBySlug(slug: string) {
    return prisma.exercise.findUnique({ where: { slug } });
  },

  listByDifficulty(difficulty?: "BEGINNER" | "INTERMEDIATE" | "ADVANCED") {
    return prisma.exercise.findMany({
      where: difficulty ? { difficulty } : undefined,
      orderBy: { name: "asc" },
    });
  },
};
