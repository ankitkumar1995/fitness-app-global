import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import Image from "next/image";

const FALLBACK_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200",
    caption: "State-of-the-art strength training floor",
  },
  {
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200",
    caption: "HIIT and functional training zone",
  },
  {
    url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200",
    caption: "Modern cardio and recovery lounge",
  },
  {
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200",
    caption: "Olympic lifting platforms and racks",
  },
  {
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200",
    caption: "Dedicated yoga and mobility studio",
  },
  {
    url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200",
    caption: "Community events and group sessions",
  },
];

export const metadata = {
  title: "Fitness Gallery | FitSaaS India",
  description: "Explore our community training grounds, equipment highlights, and member transformations.",
};

export default function GalleryPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  return (
    <div className="flex flex-col gap-12 pb-16">
      <JsonLd data={breadcrumbs} />
      
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             Visual Experience
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Fitness <br />
            <span className="text-primary">Gallery</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            A visual showcase of elite training environments across Bharat. From 
            Olympic platforms to recovery hubs, see where gravity meets discipline.
          </p>
        </div>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FALLBACK_IMAGES.map((img, i) => (
          <div 
            key={i} 
            className="group relative aspect-square overflow-hidden rounded-[2rem] border border-zinc-200 bg-card shadow-lg dark:border-zinc-800"
          >
            <Image 
              src={img.url} 
              alt={img.caption} 
              fill 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <p className="text-sm font-bold text-white uppercase tracking-wider">{img.caption}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="rounded-[2.5rem] bg-zinc-100 p-12 text-center dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-800">
         <h2 className="text-2xl font-bold tracking-tight">Contributing to the Gallery</h2>
         <p className="mx-auto mt-4 max-w-lg text-zinc-500">
            Gym owners can upload flagship facility photos via their console. Members can 
            tag their home gyms in social posts to be featured in our curated regional spotlights.
         </p>
      </div>
    </div>
  );
}
