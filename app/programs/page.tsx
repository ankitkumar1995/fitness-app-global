import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import Link from "next/link";
import Image from "next/image";

const PROGRAM_CATEGORIES = [
  {
    name: "Body Transformation",
    description: "Core protocols for significant body composition changes.",
    programs: [
      {
        title: "100-Day Fat to Fit Journey",
        slug: "fat-to-fit",
        description: "The ultimate metabolic reset challenge. 100 days of pure transformation with precision nutrition and elite protocols.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800",
        difficulty: "Intermediate",
        duration: "100 Days",
      },
      {
        title: "12-Week Strength Foundation",
        slug: "strength-foundation",
        description: "Master the compound lifts with structured linear periodization. Perfect for beginners.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
        difficulty: "Beginner",
        duration: "12 Weeks",
      },
      {
        title: "Elite Body Recomposition",
        slug: "body-recomp",
        description: "Advanced protocol combining high-volume resistance training with calorie cycling.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
        difficulty: "Advanced",
        duration: "16 Weeks",
      },
      {
        title: "Obesity Weight Loss",
        slug: "obesity-weight-loss",
        description: "Low-impact, high-metabolic demand routines designed for safe, sustainable fat loss.",
        image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800",
        difficulty: "Beginner",
        duration: "20 Weeks",
      },
    ]
  },
  {
    name: "Clinical & Wellness",
    description: "Targeted exercise protocols for specific health conditions.",
    programs: [
      {
        title: "PCOS Exercise Guide",
        slug: "pcos-guide",
        description: "Hormone-balancing workouts focusing on insulin sensitivity and stress reduction.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800",
        difficulty: "Beginner",
        duration: "8 Weeks",
      },
      {
        title: "Thyroid Metabolic Boost",
        slug: "thyroid-boost",
        description: "Low-intensity steady state and functional movements to support endocrine health.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800",
        difficulty: "Intermediate",
        duration: "10 Weeks",
      },
      {
        title: "Senior Functional Vitality",
        slug: "senior-fitness",
        description: "Focus on balance, joint health, and bone density for active aging.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800",
        difficulty: "Beginner",
        duration: "Ongoing",
      },
    ]
  },
  {
    name: "Performance Elite",
    description: "Pushing the boundaries of human capacity and athletic power.",
    programs: [
      {
        title: "Metabolic HIIT Engine",
        slug: "hiit-engine",
        description: "High-intensity intervals designed for maximum caloric flux and cardiovascular endurance.",
        image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800",
        difficulty: "Intermediate",
        duration: "8 Weeks",
      },
      {
        title: "Athlete Training Protocol",
        slug: "athlete-protocol",
        description: "Sport-specific strength, plyometrics, and reactive power for competitive edges.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
        difficulty: "Advanced",
        duration: "12 Weeks",
      },
    ]
  }
];

export const metadata = {
  title: "Scientific Training Programs | FitSaaS India",
  description: "Browse categorized fitness routines from transformation protocols to clinical wellness guides.",
};

export default function ProgramsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Programs", path: "/programs" },
  ]);

  return (
    <div className="flex flex-col gap-16 pb-16">
      <JsonLd data={breadcrumbs} />
      
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             AI-Powered Curriculum
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Protocol <br />
            <span className="text-primary">Library</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            Scientifically structured workout systems designed for the modern AI world. 
            From clinical hormone balance to elite power, select your metabolic path.
          </p>
        </div>
      </header>

      {PROGRAM_CATEGORIES.map((cat) => (
        <section key={cat.name} className="space-y-8 px-4 sm:px-0">
          <div className="space-y-2 border-l-4 border-primary pl-6">
             <h2 className="text-3xl font-black italic tracking-tighter uppercase sm:text-4xl">{cat.name}</h2>
             <p className="text-sm text-zinc-500 font-medium">{cat.description}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cat.programs.map((p) => (
              <Link 
                key={p.slug}
                href={`/programs/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200 bg-card transition-all hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl dark:border-zinc-800"
              >
                <div className="relative aspect-video overflow-hidden">
                   <Image 
                     src={p.image} 
                     alt={p.title} 
                     fill 
                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                     className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                   />
                   <div className="absolute top-4 left-4">
                     <span className="rounded-full bg-black/50 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                       {p.duration}
                     </span>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
                </div>
                <div className="flex flex-1 flex-col p-8">
                   <div className="mb-4 flex items-center gap-2">
                     <span className={`h-2 w-2 rounded-full ${p.difficulty === 'Beginner' ? 'bg-green-500' : p.difficulty === 'Intermediate' ? 'bg-orange-500' : 'bg-red-500'}`} />
                     <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{p.difficulty}</span>
                   </div>
                   <h3 className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">{p.title}</h3>
                   <p className="mt-4 text-sm leading-relaxed text-zinc-500 line-clamp-2">{p.description}</p>
                   
                   <div className="mt-8 flex items-center justify-between">
                     <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary">
                       Access Protocol <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                     </div>
                     <span className="rounded-md bg-zinc-100 dark:bg-zinc-900 px-2 py-1 text-[8px] font-bold uppercase tracking-widest text-zinc-400">AI Verified</span>
                   </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <div className="rounded-[2.5rem] bg-zinc-100 p-12 text-center dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
         <h2 className="text-2xl font-bold tracking-tight">Standardizing Fitness with SaaS</h2>
         <p className="mx-auto mt-4 max-w-xl text-zinc-500">
           Gym owners! You can now provision these world-class protocols to your members 
           automatically. Use our platform to track adherence, PRs, and metabolic trends 
           without manual intervention.
         </p>
         <Link href="/register" className="mt-8 inline-block rounded-xl bg-black px-8 py-3 text-xs font-bold uppercase tracking-widest text-white hover:scale-105 active:scale-95 transition-all">
           Upgrade Your Gym Stack
         </Link>
      </div>
    </div>
  );
}
