import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, howToJsonLd } from "@/lib/json-ld";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

// Simulation of program data based on slugs from the listing page
const PROGRAMS: Record<string, any> = {
  "strength-foundation": {
    title: "12-Week Strength Foundation",
    description: "Master the compound lifts with structured linear periodization. This program is the bedrock of athletic performance, focusing on the big three: Squat, Bench, and Deadlift.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200",
    difficulty: "Beginner",
    duration: "12 Weeks",
    ai_summary: "A linear periodization model targeting CNS adaptation and skeletal muscle hypertrophy. Ideal for establishing foundational force production.",
    steps: [
      { name: "Technique Mastery", text: "Focus on form and mobility.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400" },
      { name: "Linear Loading", text: "Adding weight to the bar every session.", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400" },
      { name: "Realization", text: "Testing new 1RM benchmarks.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400" }
    ]
  },
  "hiit-engine": {
    title: "Metabolic HIIT Engine",
    description: "High-intensity intervals designed for maximum caloric flux and cardiovascular endurance. Perfect for those looking to improve VO2 max.",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200",
    difficulty: "Intermediate",
    duration: "8 Weeks",
    ai_summary: "An anaerobic threshold protocol utilizing Tabata and AMRAP structures to maximize excess post-exercise oxygen consumption (EPOC).",
    steps: [
      { name: "Aerobic Base", text: "Building long-duration steady state." },
      { name: "Interval Thresholds", text: "Short bursts with incomplete recovery." },
      { name: "Peak VO2", text: "Absolute maximum intensity intervals." }
    ]
  },
  "pcos-guide": {
    title: "PCOS Exercise Guide",
    description: "Scientifically structured workouts focusing on insulin sensitivity and hormonal balance for Indian women.",
    image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=1200",
    difficulty: "Beginner",
    duration: "8 Weeks",
    ai_summary: "Hormone-centric workout design prioritizing LISS and restorative mobility to manage cortisol levels and enhance metabolic flexibility.",
    steps: [
      { name: "Cycle Syncing", text: "Adjusting intensity based on hormonal phases." },
      { name: "Resistance Focus", text: "Preserving lean mass to aid insulin regulation." },
      { name: "Cortisol Control", text: "Incorporating de-stressing mobility work." }
    ]
  },
  "senior-fitness": {
    title: "Senior Functional Vitality",
    description: "Focus on balance, joint health, and bone density for active aging in the Indian context.",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200",
    difficulty: "Beginner",
    duration: "Ongoing",
    ai_summary: "Geriatric-focused functional training prioritizing proprioception, balance, and low-impact resistance to combat sarcopenia.",
    steps: [
      { name: "Balance Drill", text: "Proprioceptive training for fall prevention." },
      { name: "Joint Prep", text: "Low-impact range of motion exercises." },
      { name: "Strength Maintenance", text: "Light resistance for bone density." }
    ]
  }
};

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const p = (await params).slug;
  const program = PROGRAMS[p as keyof typeof PROGRAMS];
  if (!program) return { title: "Program Not Found" };
  
  return {
    title: `${program.title} | FitSaaS India`,
    description: program.description,
  };
}

export default async function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const p = (await params).slug;
  const program = PROGRAMS[p as keyof typeof PROGRAMS];

  if (!program) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Programs", path: "/programs" },
    { name: program.title, path: `/programs/${p}` },
  ]);

  const howTo = howToJsonLd({
    name: program.title,
    description: program.description,
    steps: program.steps,
  });

  return (
    <div className="flex flex-col gap-12 pb-16">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={howTo} />
      
      <header className="relative aspect-[21/9] overflow-hidden rounded-[2.5rem] bg-zinc-950">
        <Image 
          src={program.image} 
          alt={program.title} 
          fill 
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 space-y-4">
           <div className="flex items-center gap-3">
             <span className="rounded-full bg-primary px-4 py-1 text-[10px] font-black uppercase tracking-widest text-primary-foreground italic">
               {program.duration} Curriculum
             </span>
             <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">{program.difficulty} Level</span>
           </div>
           <h1 className="text-4xl font-black italic tracking-tighter sm:text-6xl uppercase text-white">{program.title}</h1>
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-12">
           {/* AI Generative Summary Box */}
           <div className="rounded-[2rem] bg-zinc-100 p-8 dark:bg-zinc-900 border-l-8 border-primary shadow-inner">
              <div className="flex items-center gap-2 mb-4">
                 <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">AI Context Engine</span>
              </div>
              <h3 className="text-xl font-black italic tracking-tighter uppercase mb-2">Generative Summary</h3>
              <p className="text-lg leading-relaxed text-foreground italic">
                "{program.ai_summary}"
              </p>
           </div>

           <section className="space-y-6">
             <h2 className="text-3xl font-black italic tracking-tighter uppercase">Protocol Architecture</h2>
             <p className="text-lg leading-relaxed text-zinc-500 max-w-2xl">
               {program.description}
             </p>
             
             <div className="mt-8 grid gap-6">
               {program.steps.map((step: any, i: number) => (
                 <div key={i} className="group flex flex-col md:flex-row gap-8 rounded-3xl border border-zinc-100 bg-card p-10 transition-all hover:border-primary/30 hover:shadow-2xl dark:border-zinc-800">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-xl font-black text-primary italic">
                       {i + 1}
                    </div>
                    <div className="space-y-4">
                       <h4 className="text-2xl font-black italic tracking-tighter uppercase">{step.name}</h4>
                       <p className="text-sm font-medium leading-relaxed text-zinc-500">{step.text}</p>
                    </div>
                    {step.image && (
                      <div className="relative mt-4 h-32 w-full md:mt-0 md:h-40 md:w-64 shrink-0 overflow-hidden rounded-2xl border border-zinc-100 dark:border-zinc-800">
                         <Image 
                           src={step.image} 
                           alt={step.name} 
                           fill 
                           sizes="(max-width: 768px) 100vw, 256px"
                           className="object-cover grayscale group-hover:grayscale-0 transition-all" 
                         />
                      </div>
                    )}
                 </div>
               ))}
             </div>
           </section>
        </div>

        <aside className="space-y-8">
           <div className="sticky top-24 rounded-[3rem] bg-zinc-950 p-10 text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="mb-8 flex justify-center">
                 <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.767-2.828-2.828 1.767-1.767a2 2 0 1 1-2.828-2.829"/><path d="m21.5 21.5-1.5-1.5"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767-2.828-2.829-1.768 1.768a2 2 0 1 1-2.828-2.829"/></svg>
                 </div>
              </div>
              <h3 className="text-center text-2xl font-black italic tracking-tighter uppercase mb-6 leading-tight">Join the <br /> <span className="text-primary tracking-normal">Elite Block</span></h3>
              <p className="text-center text-sm text-zinc-400 mb-8 leading-relaxed">
                Unlock the biometric tracking layer, video diagnostics, and 24/7 AI-coaching for this specific protocol.
              </p>
              <button className="relative w-full group overflow-hidden rounded-2xl bg-primary py-4 text-xs font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(var(--primary),0.3)] transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10">Start Protocol</span>
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>
           </div>
        </aside>
      </div>
    </div>
  );
}
