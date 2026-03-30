"use client";

import { useState } from "react";

export function BmiCalc() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight || !height) return;
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    setBmi(Math.round((w / (h * h)) * 10) / 10);
  };

  const getStatus = (val: number) => {
    if (val < 18.5) return "Underweight";
    if (val < 25) return "Healthy";
    if (val < 30) return "Overweight";
    return "Obese";
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
         <h3 className="text-3xl font-black italic tracking-tighter uppercase">BMI Calculator</h3>
         <p className="text-sm text-zinc-500">Body Mass Index provides a quick baseline for healthy weight ranges.</p>
      </div>

      <form onSubmit={calculate} className="max-w-md space-y-6">
         <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Weight (kg)</label>
            <input 
              type="number" 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 outline-none focus:border-primary dark:border-zinc-800"
              placeholder="e.g., 75"
            />
         </div>
         <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Height (cm)</label>
            <input 
              type="number" 
              value={height} 
              onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 outline-none focus:border-primary dark:border-zinc-800"
              placeholder="e.g., 175"
            />
         </div>
         <button className="w-full rounded-2xl bg-primary py-4 text-xs font-black uppercase tracking-widest text-primary-foreground shadow-xl transition-all hover:scale-105 active:scale-95">Calculate</button>
      </form>

      {bmi && (
        <div className="rounded-[2.5rem] bg-zinc-50 p-8 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 animate-in zoom-in duration-300">
           <div className="flex items-center justify-between">
              <div>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Your BMI</p>
                 <p className="text-5xl font-black italic tracking-tighter text-primary">{bmi}</p>
              </div>
              <div className="text-right">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</p>
                 <p className="text-2xl font-black italic tracking-tighter uppercase">{getStatus(bmi)}</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
