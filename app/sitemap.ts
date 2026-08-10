import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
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
    "/blog",
    "/sitemap",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    const blogs = await prisma.blog.findMany({ 
      select: { slug: true, updatedAt: true } 
    });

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
    ...blogRoutes,
  ];
}
