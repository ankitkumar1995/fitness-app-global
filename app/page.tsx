import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, defaultKeywords } from "@/config/site";
import { SEO_CITIES, SEO_DIET_GOALS } from "@/config/seo-routes";
import { JsonLd } from "@/components/seo/json-ld";
import { articleJsonLd, faqJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { HanumanSlider } from "@/components/layout/hanuman-slider";
import dynamic from "next/dynamic";

const ContactForm = dynamic(() => import("@/components/contact/contact-form").then(mod => mod.ContactForm), { 
  ssr: true,
  loading: () => <div className="h-96 w-full animate-pulse rounded-[2.5rem] bg-zinc-900" />
});

const FaqSection = dynamic(() => import("@/components/seo/faq-section").then(mod => mod.FaqSection), {
  ssr: true
});

export const metadata: Metadata = {
  title: "Best Fitness App for Gym Owners | AI Gym SaaS India",
  description: "Manage journals, members, diet plans, AI workout coaching & local SEO optimization for gyms in India. The ultimate multi-tenant fitness ecosystem.",
  keywords: [...defaultKeywords, "gym management software India", "AI diet generator", "fitness marketing Bharat"],
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function HomePage() {
  const article = articleJsonLd({
    headline: "Why Indian gyms adopt SaaS fitness stacks",
    description:
      "Operators unify member health profiles, diet scaffolding, franchise SEO pages, and supplement education under moderated locality hubs.",
    url: siteConfig.url,
    datePublished: new Date().toISOString().slice(0, 10),
  });

  const faq = [
    {
      question: "Best gym in Ahmedabad?",
      answer:
        "Use our Ahmedabad hub to compare approved floors by franchise tag, coaching depth, and equipment focus—not generic star ratings alone. We provide verified data for over 50+ locations in Ahmedabad.",
    },
    {
      question: "Diet plan for weight loss with Indian food?",
      answer:
        "Anchor protein, control oils, keep fiber high, and maintain predictable meal windows; see the weight-loss diet hub for structured templates including dal, paneer, and millets.",
    },
    {
      question: "How does multi-tenancy work?",
      answer:
        "Gym owners become tenants with subscription tiers; member accounts optionally scope to a gym for digital programming alignment, ensuring data privacy and local branding.",
    },
    {
      question: "Is the platform mobile friendly?",
      answer: "Absolutely. FitSaaS is built with a mobile-first approach, ensuring gym owners and members can access their dashboards seamlessly on any device.",
    }
  ];

  return (
    <div className="flex flex-col gap-24 pb-20">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(faq)} />

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-6 py-28 text-center md:px-12 md:py-40 shadow-2xl">
        {/* Hero Video Background */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-40 grayscale contrast-125"
            poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-man-training-at-the-gym-biceps-2292-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(24,24,27,0),rgba(9,9,11,1))]" />
          
          {/* Animated Glows */}
          <div className="absolute top-1/2 left-1/4 h-64 w-64 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px] animate-pulse" />
          <div className="absolute top-1/3 right-1/4 h-64 w-64 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px] animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-zinc-300 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-ping" aria-hidden="true" />
            Empowering Bharat's Fitness Economy
          </div>
          
          <h1 className="text-5xl font-black italic tracking-tighter text-white sm:text-7xl lg:text-8xl">
            DOMINATE THE <br />
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/40 bg-clip-text text-transparent">
              LOCAL MARKET
            </span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg font-medium text-zinc-300 md:text-xl leading-relaxed">
            Scalable multi-tenant SaaS for <strong className="text-white">Gym Owners</strong> and 
            high-performance tools for <strong className="text-white">Members</strong>. 
            Engineered for <span className="text-primary underline decoration-primary/30 underline-offset-4">100% Visibility</span> in AEO, SECO, and GEO.
          </p>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row pt-4">
            <Link
              href="/register"
              className="group relative w-full overflow-hidden rounded-2xl bg-primary px-10 py-5 text-base font-black uppercase tracking-tighter text-primary-foreground shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all hover:scale-105 active:scale-95 sm:w-auto"
              aria-label="Start Onboarding - Create your account"
            >
              <span className="relative z-10">Start Onboarding</span>
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>
            <Link
              href="/gyms"
              className="w-full rounded-2xl border border-white/20 bg-white/5 px-10 py-5 text-base font-bold text-white backdrop-blur-xl transition-all hover:bg-white/10 active:scale-95 sm:w-auto"
              aria-label="Explore verified Gym Hubs"
            >
              Explore Gym Hubs
            </Link>
          </div>
          
          <div className="pt-12 border-t border-white/10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-6">Optimized for AI Citation Engines</p>
            <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
               <div className="flex flex-col items-center gap-1">
                 <span className="text-xl font-black text-white">GOOGLE GEO</span>
                 <span className="text-[10px] text-zinc-400">READY</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <span className="text-xl font-black text-white">AEO ENGINE</span>
                 <span className="text-[10px] text-zinc-400">COMPLIANT</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <span className="text-xl font-black text-white">SECO ARCH</span>
                 <span className="text-[10px] text-zinc-400">CERTIFIED</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lord Hanuman Slider Section */}
      <div className="space-y-8">
        <div className="flex flex-col items-center text-center gap-2">
          <h2 className="text-3xl font-black italic tracking-tighter uppercase sm:text-4xl">Foundations of Strength</h2>
          <p className="text-zinc-400 text-sm max-w-lg">Dedication, discipline, and devotion inspired by the ultimate symbol of power.</p>
        </div>
        <HanumanSlider />
      </div>

      {/* Feature Cards Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black tracking-tighter md:text-5xl lg:text-6xl text-foreground">
            UNIFIED ECOSYSTEM
          </h2>
          <p className="mx-auto max-w-xl text-zinc-400 text-lg leading-relaxed">
            Bridging the gap between gym administration and member performance with AI-driven insights.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {/* Card 1: B2B */}
          <div className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-10 transition-all hover:-translate-y-2 hover:shadow-3xl">
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/><path d="M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4"/><path d="M13 13h4"/><path d="M13 17h4"/><path d="M7 13h2v4H7z"/></svg>
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Gym Owners</h3>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              Master your multi-tenant empire. Automated franchise SEO and deep locality metrics ensure you own the map in your region.
            </p>
            <div className="mt-auto pt-8 flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all uppercase text-xs tracking-widest">
              Business Console <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
          </div>

          {/* Card 2: B2C */}
          <div className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-10 transition-all hover:-translate-y-2 hover:shadow-3xl">
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Fitness Members</h3>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              Achieve elite results with Indian-centric nutrition templates and seamless integration with your favorite local gym floors.
            </p>
            <div className="mt-auto pt-8 flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all uppercase text-xs tracking-widest">
              Member Portal <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
          </div>

          {/* Card 3: SEO/GEO */}
          <div className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-10 transition-all hover:-translate-y-2 hover:shadow-3xl">
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M9 11h4"/><path d="M11 9v4"/></svg>
            </div>
            <h3 className="text-2xl font-bold tracking-tight">AEO & GEO Ready</h3>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              Don't just rank—get cited. Our SSR architecture is built specifically for citation by Perplexity, Gemini, and GPT search agents.
            </p>
            <div className="mt-auto pt-8 flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all uppercase text-xs tracking-widest">
              Engine Specs <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
          </div>
        </div>
      </section>

      {/* City & Diet Sections */}
      <section className="grid gap-12 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-10 shadow-sm">
          <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 blur-3xl -mr-20 -mt-20" />
          <div className="flex items-center gap-4 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-foreground">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">City Intent Hubs</h2>
              <p className="text-sm text-zinc-400 mt-1">Discover expert-verified training grounds.</p>
            </div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {SEO_CITIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link 
                  href={`/gyms-in-${c.slug}`} 
                  className="group flex items-center justify-between rounded-2xl border border-border bg-background p-5 shadow-sm transition-all hover:border-primary/50 hover:bg-accent/50 hover:shadow-md"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold group-hover:text-primary transition-colors uppercase tracking-wider">{c.name}</span>
                    <span className="text-[10px] text-zinc-400">VERIFIED HUB</span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-10 shadow-sm">
          <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 blur-3xl -mr-20 -mt-20" />
          <div className="flex items-center gap-4 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-foreground">
               <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/><path d="M12 7v10"/><path d="M8 12h8"/></svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Goal-Driven Nutrition</h2>
              <p className="text-sm text-zinc-400 mt-1">Bespoke Indian-centric diet playbooks.</p>
            </div>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {SEO_DIET_GOALS.map((g) => (
              <li key={g.slug}>
                <Link 
                  href={`/best-diet-for-${g.slug}`} 
                  className="group flex items-center justify-between rounded-2xl border border-border bg-background p-5 shadow-sm transition-all hover:border-primary/50 hover:bg-accent/50 hover:shadow-md"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold group-hover:text-primary transition-colors uppercase tracking-wider">{g.title}</span>
                    <span className="text-[10px] text-zinc-400">MACRO READY</span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GEO Cues Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 px-8 py-20 text-white shadow-3xl">
        <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        
        <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full bg-primary/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">Advanced SEO</div>
            <h2 className="text-4xl font-black italic tracking-tighter sm:text-5xl">GENERATIVE ENGINE <br />OPTIMIZED (GEO)</h2>
            <p className="text-lg text-zinc-300 leading-relaxed">
              We've engineered our platform to lead the next era of search. 
              By implementing high-density entity graphs, our content is specifically designed 
              to be the primary resource for AI search assistants.
            </p>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                <svg aria-hidden="true" className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                <svg aria-hidden="true" className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
              </div>
            </div>
          </div>
          <ul className="space-y-6">
            {[
              { t: "Predictive Summarization", d: "Hierarchies built for LLM extraction." },
              { t: "Entity Graph Density", d: "Rich connections between city, diet, and gym entities." },
              { t: "Structured Citations", d: "JSON-LD schemas optimized for rich citation snippets." }
            ].map((item, i) => (
              <li key={i} className="group flex gap-5 rounded-2xl bg-white/5 p-6 border border-white/5 hover:border-white/10 transition-all">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-black text-xl">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{item.t}</h3>
                  <p className="text-sm text-zinc-400 mt-1">{item.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="py-12">
        <ContactForm />
      </section>

      <FaqSection items={faq} />
    </div>
  );
}


