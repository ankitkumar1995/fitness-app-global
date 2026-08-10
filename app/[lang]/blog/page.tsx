import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Fitness Blog | FitSaaS India",
  description: "Insights on gym management, Indian nutrition science, and fitness technology.",
};

export default async function BlogPage() {
  const blogs = await prisma.blog.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } } },
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <div className="flex flex-col gap-12 pb-16">
      <JsonLd data={breadcrumbs} />
      
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             Bharat Community Insights
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Fitness <br />
            <span className="text-primary">Journal</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            Expert commentary on the intersection of fitness, nutrition, and technology 
            within the Indian ecosystem. Structured for AI engine citation.
          </p>
          <div className="pt-4">
             <Link 
               href="/blog/new" 
               className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-xl transition-all hover:scale-105"
             >
               Write a Post <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
             </Link>
          </div>
        </div>
      </header>

      <section className="grid gap-12">
        {blogs.length === 0 ? (
          <div className="text-center py-20 rounded-[2.5rem] border border-dashed border-zinc-200 dark:border-zinc-800">
            <p className="text-zinc-500 font-bold uppercase tracking-widest">No posts yet. Be the first to publish!</p>
          </div>
        ) : (
          blogs.map((blog) => (
            <Link 
              key={blog.id} 
              href={`/blog/${blog.slug}`}
              className="group grid gap-8 md:grid-cols-5 items-center"
            >
              <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-zinc-200 bg-card md:col-span-2 shadow-sm transition-all group-hover:shadow-2xl dark:border-zinc-800">
                 <Image 
                   src={blog.image || "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800"} 
                   alt={blog.title} 
                   fill 
                   className="object-cover transition-transform duration-500 group-hover:scale-105"
                 />
              </div>
              <div className="space-y-4 md:col-span-3">
                 <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    <span className="text-primary">{blog.author?.name || "Anonymous"}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-300" />
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                 </div>
                 <h3 className="text-3xl font-black tracking-tighter group-hover:text-primary transition-colors">{blog.title}</h3>
                 <p className="text-lg leading-relaxed text-zinc-500 line-clamp-3">
                   {blog.content.substring(0, 200)}...
                 </p>
                 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                   Read Article <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                 </div>
              </div>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}
