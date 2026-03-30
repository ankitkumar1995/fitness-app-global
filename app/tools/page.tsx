import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { ToolContainer } from "./ui";

export const metadata = {
  title: "Health Tools & Calculators | FitSaaS India",
  description: "Free fitness calculators for BMI, BMR, and our unique Ayurvedic Dosha Quiz. Powerful tools for your fitness journey.",
};

export default function ToolsPage({ searchParams }: { searchParams: { tool?: string } }) {
  const activeTool = searchParams.tool || "bmi";
  
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
  ]);

  return (
    <div className="flex flex-col gap-12 pb-16">
      <JsonLd data={breadcrumbs} />
      
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             Data-Driven Fitness
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Health <br />
            <span className="text-primary">Toolbox</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            Precision measurement is the foundation of progress. From metabolic math 
            to Dosha diagnostics, our tools give you the data to train smarter.
          </p>
        </div>
      </header>

      <ToolContainer activeTool={activeTool} />
      
      <div className="rounded-[2.5rem] bg-zinc-100 p-12 text-center dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
         <h2 className="text-2xl font-bold tracking-tight">Integrating Tools in Your Gym?</h2>
         <p className="mx-auto mt-4 max-w-lg text-zinc-500">
           FitSaaS Pro licenses include white-labeled versions of these tools. Use them as 
           assessment stations or lead magnets on your gym's official subdomain.
         </p>
      </div>
    </div>
  );
}
