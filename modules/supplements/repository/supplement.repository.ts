import { prisma } from "@/lib/db";

export const supplementRepository = {
  listPublished(limit = 20) {
    return prisma.supplementArticle.findMany({
      where: { published: true },
      take: limit,
      orderBy: { updatedAt: "desc" },
    });
  },

  findBySlug(slug: string) {
    return prisma.supplementArticle.findUnique({ where: { slug } });
  },
};
