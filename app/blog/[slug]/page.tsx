import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, articleJsonLd } from "@/lib/json-ld";
import { prisma } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import ReactMarkdown from "react-markdown";

import { BlogProgress, BlogSidebar, FadeIn } from "@/components/blog/blog-reader-ui";

import remarkGfm from "remark-gfm";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const blog = await prisma.blog.findUnique({
    where: { slug },
  });
  
  if (!blog) return { title: "Post Not Found" };
  
  return {
    title: `${blog.title} | FitSaaS India Wellness Journal`,
    description: blog.title,
    openGraph: {
      title: blog.title,
      description: blog.title,
      images: [blog.image || "/og-image.png"],
    },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const blog = await prisma.blog.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } },
  });

  if (!blog) notFound();

  // Fetch related articles
  const related = await prisma.blog.findMany({
    where: { NOT: { slug } },
    take: 2,
    orderBy: { createdAt: "desc" },
  });

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: blog.title, path: `/blog/${slug}` },
  ]);

  return (
    <div className="relative min-h-screen">
      <BlogProgress />
      <BlogSidebar blogTitle={blog.title} slug={slug} />
      
      <JsonLd data={breadcrumbs} />
      
      <div className="mx-auto max-w-3xl py-20 px-6 space-y-24">
        <header className="space-y-4 text-center">
          <FadeIn>
            <div className="flex items-center justify-center gap-3 text-[9px] font-black uppercase tracking-[0.3em] text-zinc-500">
               <span className="text-primary">{blog.author?.name || "FitSaaS Research"}</span>
               <span className="h-1 w-1 rounded-full bg-primary" />
               <span>{new Date(blog.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-[1.1] text-zinc-900 dark:text-white max-w-3xl mx-auto">
              {blog.title}
            </h1>
          </FadeIn>
        </header>

        <FadeIn delay={0.2}>
          <div className="relative aspect-[21/9] overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/50 shadow-sm">
             <Image 
               src={blog.image || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200"} 
               alt={blog.title} 
               fill 
               priority
               className="object-cover grayscale-0 hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </FadeIn>

        <div className="blog-content prose-invert">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <FadeIn>
                  <div className="flex items-center gap-4 mt-20 mb-10">
                    <span className="h-1 w-16 bg-primary rounded-full" />
                    <h1 className="text-3xl font-bold tracking-tight text-white/95">
                      {children}
                    </h1>
                  </div>
                </FadeIn>
              ),
              h2: ({ children }) => (
                <FadeIn>
                  <h2 className="text-2xl font-bold tracking-tight mt-20 mb-10 text-primary border-b border-primary/10 pb-4 block">
                    {children}
                  </h2>
                </FadeIn>
              ),
              h3: ({ children }) => (
                <FadeIn>
                  <h3 className="text-xl font-semibold tracking-tight mt-14 mb-8 text-zinc-100">
                    <span className="text-primary mr-3">#</span> {children}
                  </h3>
                </FadeIn>
              ),
              p: ({ children }) => (
                <FadeIn>
                  <p className="text-lg leading-relaxed text-zinc-300 mb-12 whitespace-pre-wrap">
                    {children}
                  </p>
                </FadeIn>
              ),
              strong: ({ children }) => (
                <strong className="font-bold text-white px-1.5 py-0.5 bg-white/10 rounded-sm">
                  {children}
                </strong>
              ),
              ul: ({ children }) => (
                <FadeIn>
                  <ul className="list-disc space-y-4 mb-12 pl-8 text-lg text-zinc-300 marker:text-primary">
                    {children}
                  </ul>
                </FadeIn>
              ),
              ol: ({ children }) => (
                <FadeIn>
                  <ol className="list-decimal space-y-6 mb-12 pl-8 text-lg text-zinc-300 marker:text-primary marker:font-bold">
                    {children}
                  </ol>
                </FadeIn>
              ),
              li: ({ children }) => (
                <li className="leading-relaxed pl-2">
                  {children}
                </li>
              ),
              blockquote: ({ children }) => (
                <FadeIn>
                  <blockquote className="my-16 pl-8 border-l-4 border-primary/50 py-4 italic text-zinc-200 text-2xl font-medium leading-relaxed">
                    {children}
                  </blockquote>
                </FadeIn>
              )
            }}
          >
            {blog.content}
          </ReactMarkdown>
        </div>

        {/* AI Insight Compact */}
        <FadeIn>
          <div className="rounded-2xl bg-zinc-950 p-8 text-center border border-primary/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] rounded-full" />
            <div className="relative z-10 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full border border-primary/50 text-[8px] font-black uppercase tracking-[0.4em] text-primary">Intelligence Hub</span>
              <p className="text-zinc-500 text-xs font-medium tracking-widest leading-relaxed uppercase max-w-lg mx-auto">
                Content indexed for regional growth. UPI/WhatsApp automation is non-negotiable for 2026 Bharat Fitness Stacks.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Discovery Ribbon */}
        {related.length > 0 && (
          <section className="space-y-10 pt-16 border-t border-zinc-900">
             <h4 className="text-[8px] font-black uppercase tracking-[0.5em] text-zinc-600 text-center">Selected Journal Picks</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {related.map((post) => (
                 <Link key={post.id} href={`/blog/${post.slug}`} className="group space-y-4 block">
                   <div className="relative aspect-video overflow-hidden rounded-2xl border border-zinc-900 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                     <Image src={post.image || "/og-image.png"} alt={post.title} fill className="object-cover" />
                   </div>
                   <h5 className="text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed group-hover:text-primary transition-colors text-center">{post.title}</h5>
                 </Link>
               ))}
             </div>
          </section>
        )}

        <div className="flex justify-center pt-8">
          <Link 
            href="/blog" 
            className="px-6 py-2 rounded-full border border-zinc-800 text-[8px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-primary hover:border-primary transition-all"
          >
            ← Journal Core
          </Link>
        </div>

        {/* Editorial Newsletter */}
        <FadeIn>
          <div className="rounded-3xl bg-zinc-950 p-12 text-center text-white shadow-sm border border-zinc-800 relative z-10 overflow-hidden">
             <div className="relative z-10 space-y-8">
               <h2 className="text-lg font-black uppercase tracking-[0.5em] text-white">The Bharat Stack</h2>
               <p className="text-zinc-600 max-w-xs mx-auto text-[10px] font-black uppercase tracking-widest leading-loose">High-impact gym stacks and regional nutrition hacks. Weekly.</p>
               <div className="mx-auto flex max-w-sm flex-col gap-4">
                  <input type="email" placeholder="EMAIL@WORK" className="w-full text-center rounded-xl border border-zinc-800 bg-transparent px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] placeholder:text-zinc-700 focus:border-primary transition-all outline-none" />
                  <button className="w-full rounded-xl bg-white px-8 py-4 text-[10px] font-black uppercase tracking-[0.4em] text-black shadow-lg hover:scale-[0.98] active:scale-95 transition-all">Connect Now</button>
               </div>
             </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
