import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import Link from "next/link";
import Image from "next/image";

const AYURVEDA_CONDITIONS = [
  {
    title: "PCOS & Hormonal Balance",
    description: "Natural protocols for insulin sensitivity and cycle regulation using Ayurvedic herbs and Dosha-specific diets.",
    icon: "🌸",
    slug: "pcos-ayurveda",
  },
  {
    title: "Thyroid & Metabolism",
    description: "Boosting metabolic fire (Agni) with clinically reviewed Ayurvedic remedies and lifestyle modifications.",
    icon: "🔥",
    slug: "thyroid-ayurveda",
  },
  {
    title: "Gut Health & Digestion",
    description: "Restoring digestive balance (Aam-shodhan) to improve nutrient absorption and reduce systemic inflammation.",
    icon: "🌿",
    slug: "gut-health-ayurveda",
  },
  {
    title: "Stress & Mental Vitality",
    description: "Using Adaptogens like Ashwagandha and Brahmi to balance the nervous system and improve recovery.",
    icon: "🧠",
    slug: "stress-ayurveda",
  },
];

const DOSHAS = [
  {
    name: "Vata",
    elements: "Air & Space",
    focus: "Mobility, nervous system, and creative energy. Needs grounding routines.",
  },
  {
    name: "Pitta",
    elements: "Fire & Water",
    focus: "Metabolism, temperature, and digestive fire. Needs cooling activities.",
  },
  {
    name: "Kapha",
    elements: "Earth & Water",
    focus: "Structure, stability, and fluid balance. Needs stimulating workouts.",
  },
];

export const metadata = {
  title: "Ayurveda & Metabolic Health | FitSaaS India",
  description: "Ancient wisdom for modern metabolic health. Clinically-backed Ayurvedic protocols for PCOS, Thyroid, and fat loss.",
};

export default function AyurvedaPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ayurveda", path: "/ayurveda" },
  ]);

  return (
    <div className="flex flex-col gap-12 pb-16">
      <JsonLd data={breadcrumbs} />
      
      <header className="relative overflow-hidden rounded-[2.5rem] bg-[#064e3b] px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-[80px]" />
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-200">
             <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
             Medically Reviewed by BAMS Experts
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase leading-tight">
            Ancient Wisdom <br />
            <span className="text-emerald-400">Modern Metabolism</span>
          </h1>
          <p className="text-xl leading-relaxed text-emerald-100/80">
            How can Ayurvedic protocols reverse modern metabolic diseases? We bridge 
            the gap between Dosha-balancing and data-driven training.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
             <Link 
               href="/tools?tool=dosha" 
               className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-black uppercase tracking-widest text-white shadow-xl transition-all hover:scale-105 active:scale-95"
             >
               Find Your Dosha
             </Link>
             <Link 
               href="/ayurveda/consultation" 
               className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/20"
             >
               Book BAMS Consultation
             </Link>
          </div>
        </div>
      </header>

      <section className="space-y-8">
        <div className="space-y-2">
           <h2 className="text-3xl font-black italic tracking-tighter uppercase">Clinical Focus Areas</h2>
           <p className="text-zinc-500">Targeting the root cause of lifestyle disorders through integrative protocols.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AYURVEDA_CONDITIONS.map((c) => (
            <div key={c.slug} className="group relative rounded-[2rem] border border-zinc-200 bg-card p-8 transition-all hover:border-emerald-500/50 hover:shadow-2xl dark:border-zinc-800">
               <span className="mb-4 block text-4xl">{c.icon}</span>
               <h3 className="mb-3 text-xl font-bold tracking-tight">{c.title}</h3>
               <p className="text-sm leading-relaxed text-zinc-500">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[3rem] bg-zinc-950 p-12 text-white">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
           <div className="space-y-6">
              <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-tight">
                The Power of <br />
                <span className="text-emerald-400">Prakriti (Doshas)</span>
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Unique health is not one-size-fits-all. Understanding your unique 
                constitutions is the secret to effortless weight loss and sustainable energy.
              </p>
              <div className="space-y-4">
                {DOSHAS.map((d) => (
                  <div key={d.name} className="flex gap-4">
                     <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 font-black">
                        {d.name[0]}
                     </span>
                     <div>
                        <h4 className="font-bold text-emerald-400">{d.name} ({d.elements})</h4>
                        <p className="text-sm text-zinc-500 leading-relaxed">{d.focus}</p>
                     </div>
                  </div>
                ))}
              </div>
           </div>
           <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-zinc-800">
              <Image 
                src="https://images.unsplash.com/photo-1612152605347-f93296cb657d?q=80&w=1200" 
                alt="Ayurvedic Herbs and Balance" 
                fill 
                className="object-cover opacity-80"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-8">
                 <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">BAMS Recommendation</p>
                 <p className="mt-2 text-sm italic">"Integrating Dosha-specific nutrition with progressive resistance training is the next evolution of metabolic health in Bharat."</p>
              </div>
           </div>
        </div>
      </section>
      
      <div className="rounded-[2.5rem] bg-zinc-100 p-12 text-center dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
         <h2 className="text-2xl font-bold tracking-tight">For Gym Owners</h2>
         <p className="mx-auto mt-4 max-w-lg text-zinc-500">
           Enable Ayurveda-lite modules for your gym. Provide member assessments and Dosha-coded diet 
           playbooks as a premium tier in your SaaS instance.
         </p>
         <Link href="/register" className="mt-8 inline-block rounded-xl bg-black px-8 py-3 text-xs font-black uppercase tracking-widest text-white transition-all hover:scale-105 active:scale-95">
           Partner with FitSaaS
         </Link>
      </div>
    </div>
  );
}
