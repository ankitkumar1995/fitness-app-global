"use client";

import { useState } from "react";

export function BmrCalc() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [bmr, setBmr] = useState<number | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight || !height || !age) return;
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);
    
    // Mifflin-St Jeor Equation
    let val = 10 * w + 6.25 * h - 5 * a;
    val = gender === "male" ? val + 5 : val - 161;
    setBmr(Math.round(val));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
         <h3 className="text-3xl font-black italic tracking-tighter uppercase">BMR Calculator</h3>
         <p className="text-sm text-zinc-500">Basal Metabolic Rate is the number of calories your body needs to maintain basic functions at rest.</p>
      </div>

      <form onSubmit={calculate} className="max-w-lg grid gap-6 sm:grid-cols-2">
         <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Gender</label>
            <div className="flex gap-2">
               <button type="button" onClick={() => setGender("male")} className={`flex-1 rounded-xl py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${gender === 'male' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-zinc-100 dark:bg-zinc-900'}`}>Male</button>
               <button type="button" onClick={() => setGender("female")} className={`flex-1 rounded-xl py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${gender === 'female' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-zinc-100 dark:bg-zinc-900'}`}>Female</button>
            </div>
         </div>
         <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Age</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 outline-none focus:border-primary dark:border-zinc-800" placeholder="e.g., 25" />
         </div>
         <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Weight (kg)</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 outline-none focus:border-primary dark:border-zinc-800" placeholder="e.g., 75" />
         </div>
         <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Height (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-background px-6 py-4 outline-none focus:border-primary dark:border-zinc-800" placeholder="e.g., 175" />
         </div>
         <button className="sm:col-span-2 rounded-2xl bg-black py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl transition-all hover:scale-[1.02] active:scale-95">Calculate BMR</button>
      </form>

      {bmr && (
        <div className="rounded-[2.5rem] bg-zinc-50 p-8 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 animate-in zoom-in duration-300">
           <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Maintenance Base</p>
           <p className="text-5xl font-black italic tracking-tighter text-black dark:text-white mt-2">{bmr} <span className="text-xl italic text-primary">Calories/day</span></p>
           <p className="mt-4 text-xs text-zinc-500 leading-relaxed italic">Add your activity level factor (approx. 1.2 for sedentary to 1.7 for very active) to find your total daily energy expenditure (TDEE).</p>
        </div>
      )}
    </div>
  );
}
