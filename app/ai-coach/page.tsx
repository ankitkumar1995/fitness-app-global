import { siteConfig } from "@/config/site";
import { Sparkles, MessageSquare, Brain, Target, Zap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "AI Health Coach | FitSaaS India",
  description: "Get personalized fitness and nutrition advice from Bharat's first AI-driven health coach. Precision diagnostics meets Ayurvedic wisdom.",
};

export default function AiCoachPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <header className="relative overflow-hidden rounded-[2.5rem] bg-emerald-950 px-8 py-20 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-[80px]" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
             <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
             AI-Powered Wellness
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl lg:text-7xl uppercase">
            Your Personal <br />
            <span className="text-emerald-500">AI Coach</span>
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            Meet the first AI coach engineered for Bharat. Combining modern sports science 
            with Ayurvedic precision to build your 100% personalized health blueprint.
          </p>
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-[3rem] border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-950 min-h-[500px] flex flex-col">
            <div className="flex items-center gap-4 border-b border-zinc-100 pb-6 dark:border-zinc-800">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-bold text-lg">Active Session</h2>
                <p className="text-xs text-zinc-500">FitSaaS AI v2.4 • Low Latency</p>
              </div>
            </div>

            <div className="flex-1 py-8 space-y-6">
              <div className="flex gap-4 max-w-[80%]">
                <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-[10px]">AI</div>
                <div className="rounded-2xl bg-zinc-100 p-4 text-sm dark:bg-zinc-900 leading-relaxed">
                  Hi! I'm your AI Fitness Coach. I can build a 100% personalized diet & workout plan for you. 
                  Ask me anything to get started! Try asking: 'Plan for PCOS weight loss' or 'Vegetarian muscle gain diet'
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Type your health goal or query..."
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all dark:border-zinc-800 dark:bg-zinc-900"
                />
                <button className="absolute right-2 top-2 rounded-xl bg-emerald-500 p-2.5 text-white hover:bg-emerald-600 transition-colors">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                Press Enter to Chat • Privacy Guaranteed
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2.5rem] bg-zinc-100 p-8 dark:bg-zinc-900">
            <h3 className="font-bold text-lg mb-6 tracking-tight uppercase italic">Try These Prompts</h3>
            <div className="space-y-4">
              {[
                { icon: Target, text: "Plan for rapid weight loss", color: "text-blue-500" },
                { icon: Zap, text: "Keto diet for beginners", color: "text-amber-500" },
                { icon: MessageSquare, text: "Indian vegetarian muscle building", color: "text-emerald-500" },
              ].map((item, i) => (
                <button key={i} className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-sm font-semibold text-zinc-600 shadow-sm transition-all hover:scale-[1.02] hover:shadow-md dark:bg-zinc-950 dark:text-zinc-400">
                   <item.icon className={cn("h-4 w-4", item.color)} />
                   <span className="flex-1 text-left">{item.text}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-emerald-500 p-8 text-white shadow-xl shadow-emerald-500/20">
             <h3 className="font-bold text-lg mb-2">Unlock Pro Coaching</h3>
             <p className="text-sm text-emerald-100 leading-relaxed mb-6">
               Get unlimited sessions, biometric sync, and custom PDF exports with FitSaaS Pro.
             </p>
             <Button variant="secondary" className="w-full rounded-xl bg-white text-emerald-600 font-bold hover:bg-emerald-50">
               Upgrade Now
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
