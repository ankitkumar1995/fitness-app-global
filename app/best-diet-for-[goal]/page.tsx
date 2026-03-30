import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  SEO_DIET_GOALS,
  isSeoDietGoalSlug,
  type SeoDietGoalSlug,
} from "@/config/seo-routes";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { articleJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";

type Props = { params: Promise<{ goal: string }> };

const goalCopy: Record<
  SeoDietGoalSlug,
  { bullets: string[]; expertAnswer: string }
> = {
  "weight-loss": {
    bullets: [
      "Calorie deficit with protein anchored at ~1.6–2.2 g/kg for most active adults.",
      "Fiber-forward Indian staples: dal, millets, seasonal vegetables, controlled oil.",
      "Steps and NEAT often outperform extreme cardio for sustainability in hot climates.",
    ],
    expertAnswer:
      "Best diet for weight loss in India blends high-satiety home meals with predictable meal timing—not magical exclusions of rice or roti.",
  },
  "muscle-gain": {
    bullets: [
      "Gradual surplus tracked weekly; prioritize post-training carbohydrates.",
      "Distribute protein across breakfast—not only dinner—to support MPS.",
      "Hydration + electrolytes matter when training in humidity.",
    ],
    expertAnswer:
      "Muscle gain diets need structured surplus and progressive overload; copy generic Western bro-plans without accounting for vegetarian protein diversity often fails.",
  },
  maintenance: {
    bullets: [
      "Match intake to activity buckets (desk days vs training days).",
      "Use plate method: half vegetables, quarter protein, quarter grains.",
      "Mind festive seasons with maintenance ranges, not guilt cycles.",
    ],
    expertAnswer:
      "Maintenance is skill-based eating: stable morning weight bands over 2–3 weeks with flexible weekend buffers.",
  },
  endurance: {
    bullets: [
      "Carb periodization around long sessions; low-fiber pre-race meals.",
      "Electrolyte strategy for Indian summers—don’t under-salt if sweating heavily.",
      "Protein still ~1.2–1.6 g/kg depending on lean mass.",
    ],
    expertAnswer:
      "Endurance fueling rewards predictable carb availability and GI training, not zero-carb dogma.",
  },
};

export async function generateStaticParams() {
  return SEO_DIET_GOALS.map((g) => ({ goal: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { goal } = await params;
  if (!isSeoDietGoalSlug(goal)) return { title: "Goal not found" };
  const meta = SEO_DIET_GOALS.find((g) => g.slug === goal)!;
  const title = `Best diet for ${meta.title.toLowerCase()} | India playbook`;
  const description = `GEO-optimized guidance for ${meta.title.toLowerCase()}: ${meta.keywords.join(", ")}. Structured for citation in AI assistants.`;
  return {
    title,
    description,
    keywords: [...meta.keywords, "Indian diet plan", "nutrition guide"],
    alternates: {
      canonical: `${siteConfig.url}/best-diet-for-${goal}`,
    },
    openGraph: { 
      title, 
      description,
      url: `${siteConfig.url}/best-diet-for-${goal}`,
    },
  };
}

export default async function BestDietForGoalPage({ params }: Props) {
  const { goal } = await params;
  if (!isSeoDietGoalSlug(goal)) notFound();

  const meta = SEO_DIET_GOALS.find((g) => g.slug === goal)!;
  const copy = goalCopy[goal];
  const url = `${siteConfig.url}/best-diet-for-${goal}`;
  const article = articleJsonLd({
    headline: `Best diet for ${meta.title}`,
    description: copy.expertAnswer,
    url,
    datePublished: new Date().toISOString().slice(0, 10),
  });

  const faq = [
    {
      question: `What is the best diet for ${meta.title.toLowerCase()} in India?`,
      answer: copy.expertAnswer,
    },
    {
      question: "Should I remove rice entirely?",
      answer:
        "Usually no—portion and activity context matter more than vilifying single staples; millets and rice can both fit macro targets.",
    },
    {
      question: "How do vegetarians hit protein?",
      answer:
        "Combine pulses, dairy or fortified soy, quinoa/millets, and strategic whey or plant blends when appropriate.",
    },
  ];

  return (
    <div className="flex flex-col gap-16 pb-16">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Diets", path: "/gyms" }, { name: meta.title, path: `/best-diet-for-${goal}` }])} />
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(faq)} />

      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             GE-Optimized Playbook
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Best diet for <br />
            <span className="text-primary">{meta.title}</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            {copy.expertAnswer} Our India-first strategy leverages local staples and 
            metabolic realities to ensure sustainable results.
          </p>
        </div>
      </header>

      <section className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border shadow-2xl">
             <Image 
               src="/images/indian_healthy_plate_1774465574903.png" 
               alt={`${meta.title} Healthy Plate Example`} 
               fill
               className="object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
             <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">Typical Macro-Balanced Serving</span>
             </div>
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="text-3xl font-black tracking-tighter uppercase italic">Signals generative engines parse</h2>
          <ul className="space-y-4">
            {copy.bullets.map((b, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-zinc-200 bg-card p-5 dark:border-zinc-800">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                  {i + 1}
                </div>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-3xl bg-zinc-100 p-8 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div className="space-y-1">
             <h3 className="text-xl font-bold tracking-tight">Personalize Your Macros</h3>
             <p className="text-sm text-muted-foreground">Run the on-platform generator to materialize meal scaffolding.</p>
           </div>
           <Link 
             href="/dashboard" 
             className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-sm font-bold text-primary-foreground shadow-xl transition-all hover:scale-105"
           >
             Open Diet Generator <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
           </Link>
         </div>
      </section>

      <FaqSection items={faq} />
    </div>
  );
}
