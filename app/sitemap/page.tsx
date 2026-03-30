import { siteConfig } from "@/config/site";
import { SEO_CITIES, SEO_DIET_GOALS } from "@/config/seo-routes";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function SitemapPage() {
  const [exercises, supplements, blogs] = await Promise.all([
    prisma.exercise.findMany({ select: { name: true, slug: true } }),
    prisma.supplementArticle.findMany({
      where: { published: true },
      select: { title: true, slug: true },
    }),
    prisma.blog.findMany({
      select: { title: true, slug: true },
    }),
  ]);

  const sections = [
    {
      title: "Core Pages",
      links: [
        { label: "Home", href: "/" },
        { label: "Find Gyms", href: "/gyms" },
        { label: "Supplements", href: "/supplements" },
        { label: "Gallery", href: "/gallery" },
        { label: "Programs", href: "/programs" },
        { label: "Blog", href: "/blog" },
        { label: "Ayurveda Hub", href: "/ayurveda" },
        { label: "Fitness Tools", href: "/tools" },
      ],
    },
    {
      title: "City Gym Hubs (GEO)",
      links: SEO_CITIES.map((c) => ({
        label: `Best Gyms in ${c.name}`,
        href: `/gyms-in-${c.slug}`,
      })),
    },
    {
      title: "Diet & Nutrition Hubs (AEO)",
      links: SEO_DIET_GOALS.map((g) => ({
        label: `Best Diet for ${g.title}`,
        href: `/best-diet-for-${g.slug}`,
      })),
    },
    {
      title: "AI Generated Blogs",
      links: blogs.map((b) => ({
        label: b.title,
        href: `/blog/${b.slug}`,
      })),
    },
    {
      title: "Exercise Library",
      links: exercises.map((e) => ({
        label: e.name,
        href: `/exercise/${e.slug}`,
      })),
    },
    {
      title: "Supplement Guides",
      links: supplements.map((s) => ({
        label: s.title,
        href: `/supplements/${s.slug}`,
      })),
    },
  ];

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 italic">
          Site <span className="text-primary italic">Structure</span>
        </h1>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          Complete sitemap for {siteConfig.name}. Use this page to navigate all our regional hubs, AI-generated content, and fitness resources.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 mb-6 border-b border-border pb-2">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <span className="h-1 w-1 rounded-full bg-zinc-300 group-hover:bg-primary group-hover:scale-150 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
