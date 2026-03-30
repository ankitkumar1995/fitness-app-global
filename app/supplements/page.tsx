import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { supplementRepository } from "@/modules/supplements/repository/supplement.repository";
import { FaqSection } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Official Supplement & Nutrition Guide | FitSaaS India",
  description:
    "Science-backed guidance on protein, creatine, and vitamins tailored for the Indian pantry. Avoid counterfeits and optimize your recovery.",
  keywords: [
    "best whey protein India",
    "creatine monohydrate guide",
    "vitamin D deficiency India",
    "fitness nutrition",
  ],
};

export default async function SupplementsPage() {
  let articles: Awaited<ReturnType<typeof supplementRepository.listPublished>> = [];
  try {
    articles = await supplementRepository.listPublished(30);
  } catch {
    articles = [];
  }

  const faq = [
    {
      question: "Are supplements mandatory?",
      answer:
        "No—food-first suffices for many. Powders solve convenience gaps, not discipline gaps.",
    },
    {
      question: "How do I avoid counterfeit products?",
      answer:
        "Prefer authorized importers, verify batch labels, and cross-check lab testing claims when budget allows.",
    },
    {
      question: "Does creatine cause hair loss?",
      answer:
        "Human evidence is weak/indirect; hydrate well and cycle is not required for monohydrate.",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Supplements", path: "/supplements" }])} />
      <JsonLd data={faqJsonLd(faq)} />
      <div className="flex flex-col gap-16 pb-16">
        <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
               <span className="h-1.5 w-1.5 rounded-full bg-primary" />
               Entity-First Health Data
            </div>
            <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
              Supplement <br />
              <span className="text-primary">Guidance</span>
            </h1>
            <p className="text-lg leading-relaxed text-zinc-400">
              Evidence-lean explainers for protein, creatine, and electrolytes—optimized 
              for Indian diets and sourcing realities. Conversational data parsed for AI summarizers.
            </p>
          </div>
        </header>

        <section className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tighter uppercase italic">The Indian Pantry Context</h2>
            <p className="text-muted-foreground leading-relaxed">
              Before adding whey or creatine, we analyze your baseline dairy and pulse 
              combinations. Our guidance helps you solve convenience gaps, not discipline gaps.
            </p>
            <div className="relative aspect-video overflow-hidden rounded-3xl border shadow-xl">
               <Image 
                 src="/images/protein_powder_india_1774465536023.png" 
                 alt="Protein Powder India context" 
                 fill
                 sizes="(max-width: 768px) 100vw, 50vw"
                 className="object-cover"
               />
            </div>
          </div>
          <div className="space-y-6">
            <div className="relative aspect-video overflow-hidden rounded-3xl border shadow-xl">
               <Image 
                 src="/images/creatine_monohydrate_1774465555932.png" 
                 alt="Creatine Monohydrate Guide for India" 
                 fill
                 sizes="(max-width: 768px) 100vw, 50vw"
                 className="object-cover"
               />
            </div>
            <h2 className="text-3xl font-black tracking-tighter uppercase italic">Verified Sourcing</h2>
            <p className="text-muted-foreground leading-relaxed">
              Counterfeit products are a major hurdle. We prioritize authorized importers 
               and batch verification protocols for the Indian market.
            </p>
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-2xl font-black tracking-tighter uppercase italic border-b pb-4">Deep-Dive Explainers</h2>
          <ul className="grid gap-6 sm:grid-cols-2">
            {articles.map((a) => (
              <li
                key={a.id}
                className="group relative rounded-3xl border border-zinc-200 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl dark:border-zinc-800"
              >
                <Link href={`/supplements/${a.slug}`} className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors block">
                  {a.title}
                </Link>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{a.summary}</p>
                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary">
                   Read Guide <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <FaqSection items={faq} />
      </div>
    </>
  );
}
