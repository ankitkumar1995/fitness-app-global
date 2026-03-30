"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BmiCalc } from "./tools/bmi-calc";
import { BmrCalc } from "./tools/bmr-calc";
import { DoshaQuiz } from "./tools/dosha-quiz";

export function ToolContainer({ activeTool }: { activeTool: string }) {
  const [currentTool, setCurrentTool] = useState(activeTool);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-12">
      <div className="flex justify-center">
        <div className="inline-flex rounded-2xl bg-zinc-100 p-2 dark:bg-zinc-900">
           {["bmi", "bmr", "dosha"].map((t) => (
             <button
               key={t}
               onClick={() => setCurrentTool(t)}
               className={`rounded-xl px-8 py-3 text-xs font-black uppercase tracking-widest transition-all ${
                 currentTool === t 
                 ? "bg-white text-black shadow-lg shadow-zinc-200 dark:bg-zinc-800 dark:text-white dark:shadow-none" 
                 : "text-zinc-500 hover:text-foreground"
               }`}
             >
               {t}
             </button>
           ))}
        </div>
      </div>

      <div className="min-h-[500px] rounded-[3rem] border border-zinc-200 bg-card p-12 shadow-2xl dark:border-zinc-800">
        {currentTool === "bmi" && <BmiCalc />}
        {currentTool === "bmr" && <BmrCalc />}
        {currentTool === "dosha" && <DoshaQuiz />}
      </div>
    </div>
  );
}
