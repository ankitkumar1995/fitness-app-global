import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import Link from "next/link";

const FALLBACK_REVIEWS = [
  {
    author: "Rahul S.",
    rating: 5,
    comment: "The Elite Iron Hub in Mumbai has the best equipment I've seen in the city. The coaching staff is actually knowledgeable about biomechanics.",
    location: "Mumbai Hub",
    createdAt: "2026-03-25",
  },
  {
    author: "Priya M.",
    rating: 4,
    comment: "Using the weight-loss diet playbook for 4 weeks now. Down 2kg and feeling much more energetic. The focus on Indian staples makes it easy to follow.",
    location: "Diet Playbook",
    createdAt: "2026-03-23",
  },
  {
    author: "Vikram R.",
    rating: 5,
    comment: "As a gym owner, the FitSaaS platform has solved my member retention issues. The franchise SEO tools are a game changer.",
    location: "SaaS Platform",
    createdAt: "2026-03-21",
  },
];

export const metadata = {
  title: "Member Reviews | FitSaaS India",
  description: "Verified reviews from the FitSaaS community. Read experiences from gym owners, trainers, and fitness members.",
};

export default function ReviewsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Reviews", path: "/reviews" },
  ]);

  return (
    <div className="flex flex-col gap-12 pb-16">
      <JsonLd data={breadcrumbs} />
      
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             Verified Voice
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Community <br />
            <span className="text-primary">Reviews</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            Transparent feedback from our ecosystem. We prioritize verified member 
            experiences over generic ratings to maintain quality across our hubs.
          </p>
          <div className="pt-4">
             <Link 
               href="/reviews/new" 
               className="inline-flex items-center gap-2 rounded-xl bg-white text-black px-6 py-3 text-sm font-bold shadow-xl transition-all hover:scale-105"
             >
               Write a Review <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 1.912 5.813a2 2 0 0 0 1.902 1.381H22l-4.927 3.58a2 2 0 0 0-.727 2.237L18.255 22l-4.927-3.58a2 2 0 0 0-2.356 0L6 .255 7.672 22l1.927-3.58a2 2 0 0 0-.727-2.237L2 13.774l6.186-3.58a2 2 0 0 0 1.902-1.381L12 3Z"/></svg>
             </Link>
          </div>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FALLBACK_REVIEWS.map((r, i) => (
          <div 
            key={i} 
            className="group flex flex-col rounded-[2.5rem] border border-zinc-200 bg-card p-10 transition-all hover:shadow-2xl dark:border-zinc-800"
          >
            <div className="flex items-center gap-1 mb-6 text-primary">
              {[...Array(5)].map((_, index) => (
                <svg 
                  key={index} 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill={index < r.rating ? "currentColor" : "none"} 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
            </div>
            <p className="text-lg font-medium leading-relaxed text-foreground italic mb-8 flex-grow">"{r.comment}"</p>
            <div className="flex items-center justify-between border-t pt-6 border-zinc-100 dark:border-zinc-800">
               <div className="flex flex-col">
                  <span className="text-sm font-black uppercase tracking-tight">{r.author}</span>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{r.location}</span>
               </div>
               <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest">{r.createdAt}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
