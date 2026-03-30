import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { SEO_CITIES, SEO_DIET_GOALS } from "@/config/seo-routes";
import { prisma } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/login",
    "/register",
    "/dashboard",
    "/gyms",
    "/supplements",
    "/gallery",
    "/programs",
    "/blog",
    "/reviews",
    "/ayurveda",
    "/tools",
    "/sitemap",
    "/guides/weight-loss-vs-muscle-gain",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const cityRoutes: MetadataRoute.Sitemap = SEO_CITIES.map((c) => ({
    url: `${base}/gyms-in-${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const dietRoutes: MetadataRoute.Sitemap = SEO_DIET_GOALS.map((g) => ({
    url: `${base}/best-diet-for-${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  let exerciseRoutes: MetadataRoute.Sitemap = [];
  let supplementRoutes: MetadataRoute.Sitemap = [];
  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    const [exercises, supplements, blogs] = await Promise.all([
      prisma.exercise.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.supplementArticle.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.blog.findMany({ 
        select: { slug: true, updatedAt: true } 
      }),
    ]);

    exerciseRoutes = exercises.map((e) => ({
      url: `${base}/exercise/${e.slug}`,
      lastModified: e.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    supplementRoutes = supplements.map((s) => ({
      url: `${base}/supplements/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    blogRoutes = blogs.map((b) => ({
      url: `${base}/blog/${b.slug}`,
      lastModified: b.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error("Sitemap generation error:", error);
  }

  return [
    ...staticRoutes,
    ...cityRoutes,
    ...dietRoutes,
    ...exerciseRoutes,
    ...supplementRoutes,
    ...blogRoutes,
  ];
}
