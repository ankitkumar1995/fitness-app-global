"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Plus, 
  Minus, 
  Calculator, 
  FileText, 
  Download, 
  Play, 
  User, 
  Phone, 
  Calendar, 
  ChevronRight,
  Sparkles,
  Target,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- Components ---

function MacroCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState("sedentary");
  const [results, setResults] = useState<{ calories: number; protein: number; fat: number; carbs: number } | null>(null);

  const calculate = () => {
    // Basic BMR (Mifflin-St Jeor Equation)
    let bmr = 0;
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725
    };

    const tdee = Math.round(bmr * activityMultipliers[activity]);
    
    // Simple Macro Split (P: 30%, F: 30%, C: 40%)
    setResults({
      calories: tdee,
      protein: Math.round((tdee * 0.3) / 4),
      fat: Math.round((tdee * 0.3) / 9),
      carbs: Math.round((tdee * 0.4) / 4)
    });
  };

  return (
    <div className="rounded-[3rem] bg-white p-8 shadow-2xl dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">Macro <span className="text-primary">Calculator</span></h2>
        <p className="text-sm text-zinc-500 mt-2">Get your personalized nutrition blueprint in seconds.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Height (cm)</label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(e.target.value)}
                placeholder="175"
                className="w-full rounded-2xl bg-zinc-50 border-none px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Weight (kg)</label>
              <input 
                type="number" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70"
                className="w-full rounded-2xl bg-zinc-50 border-none px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Age</label>
              <input 
                type="number" 
                value={age} 
                onChange={(e) => setAge(e.target.value)}
                placeholder="25"
                className="w-full rounded-2xl bg-zinc-50 border-none px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Gender</label>
              <select 
                value={gender} 
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-2xl bg-zinc-50 border-none px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Activity Level</label>
            <select 
              value={activity} 
              onChange={(e) => setActivity(e.target.value)}
              className="w-full rounded-2xl bg-zinc-50 border-none px-5 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900"
            >
              <option value="sedentary">Sedentary (Office job, no exercise)</option>
              <option value="light">Lightly Active (Light exercise 1-3 days/week)</option>
              <option value="moderate">Moderately Active (Moderate exercise 3-5 days/week)</option>
              <option value="active">Very Active (Hard exercise 6-7 days/week)</option>
            </select>
          </div>

          <Button onClick={calculate} className="w-full rounded-2xl py-6 font-black uppercase italic tracking-tighter">
            Calculate Macros
          </Button>
        </div>

        <div className="flex flex-col justify-center gap-4 rounded-[2rem] bg-zinc-50 p-8 dark:bg-zinc-900">
          {results ? (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Target Calories</p>
                <p className="text-5xl font-black text-primary">{results.calories} <span className="text-lg">kcal</span></p>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <div className="text-center">
                  <p className="text-sm font-black">{results.protein}g</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Protein</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-black">{results.fat}g</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Fats</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-black">{results.carbs}g</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Carbs</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-200 dark:bg-zinc-800 text-zinc-400">
                 <Calculator className="h-8 w-8" />
              </div>
              <p className="text-sm font-medium text-zinc-500 max-w-[200px] mx-auto">Fill in your details to see your calorie & macro targets.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const RESOURCES = [
  { title: "High Thermogenesis Effect Foods", type: "PDF", size: "1.2 MB" },
  { title: "Acidity & Bloating - Indian Guide", type: "PDF", size: "2.4 MB" },
  { title: "Naturally Boosting GLP-1 Foods", type: "PDF", size: "1.8 MB" },
  { title: "Vegetarian High-Protein Diet Plan", type: "PDF", size: "3.1 MB" },
  { title: "Healthy Navratri Guide", type: "PDF", size: "1.5 MB" },
  { title: "Metabolism Boosting Guide", type: "PDF", size: "2.1 MB" },
  { title: "Caffeine Consumption Guidebook", type: "PDF", size: "1.1 MB" },
  { title: "Homemade Wheat Momos Recipe", type: "PDF", size: "0.9 MB" },
];

function ResourceGrid() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black italic tracking-tighter uppercase">Elite <span className="text-primary">Toolbox</span></h2>
        <p className="text-zinc-500 max-w-lg mx-auto">Download structured metabolic guides designed for safe, sustainable body recomposition.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 px-4 sm:px-0">
        {RESOURCES.map((res, i) => (
          <div key={i} className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-6 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-xl">
             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500 font-black text-xs">
                {res.type}
             </div>
             <div className="flex-1 overflow-hidden">
                <h3 className="text-sm font-bold truncate leading-tight group-hover:text-primary transition-colors">{res.title}</h3>
                <p className="text-[10px] text-zinc-400 mt-1 uppercase font-bold tracking-widest">{res.size}</p>
             </div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <Button variant="outline" className="rounded-2xl border-2 px-10 py-6 font-black uppercase tracking-widest hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-black">
          View All Resources
        </Button>
      </div>
    </div>
  );
}

// --- Page ---

export default function FatToFitPage() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] bg-zinc-950 px-8 py-24 text-center text-white shadow-3xl lg:py-40">
        <div className="absolute inset-0 z-0 opacity-40 grayscale">
          <Image 
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2000" 
            alt="Transformation Background" 
            fill 
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 border border-primary/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
             <Sparkles className="h-3 w-3 animate-pulse" />
             The Ultimate 100-Day Challenge
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter sm:text-7xl lg:text-9xl uppercase leading-none">
            FAT TO <br />
            <span className="bg-gradient-to-r from-primary to-primary/40 bg-clip-text text-transparent">FIT JOURNEY</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-300 md:text-xl leading-relaxed">
            Join thousands in the most intensive body recomposition challenge in Bharat. 
            Stop wishing, start commanding. 100 days of discipline, data, and pure strength.
          </p>
          <div className="pt-6">
            <Button className="h-16 rounded-[2rem] px-12 text-lg font-black uppercase italic tracking-tighter shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              Join The Challenge Now!
            </Button>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-0">
        <MacroCalculator />
      </section>

      {/* Resource Grid */}
      <section className="max-w-6xl mx-auto w-full">
        <ResourceGrid />
      </section>

      {/* Video Transformation Section */}
      <section className="space-y-12 max-w-6xl mx-auto w-full px-4 sm:px-0">
        <div className="text-center space-y-4">
           <h2 className="text-4xl font-black italic tracking-tighter uppercase">Real-Time <span className="text-primary">Transformation</span></h2>
           <p className="text-zinc-500">Watch the journey unfold. Real people, real metabolic data, real results.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
           {[1, 2, 3].map((i) => (
             <div key={i} className="group relative aspect-[9/16] overflow-hidden rounded-[2.5rem] bg-zinc-900 shadow-2xl">
                <Image 
                  src={`https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&i=${i}`} 
                  alt={`Transformation ${i}`} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                   <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white cursor-pointer hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 fill-white ml-1" />
                   </div>
                </div>
                <div className="absolute bottom-10 left-8 z-30">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Day 45 / 100</p>
                   <p className="font-black text-white italic tracking-tighter text-xl">Metabolic Reset</p>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Lead Form Section */}
      <section className="relative grid lg:grid-cols-2 overflow-hidden rounded-[3rem] border border-border bg-card shadow-3xl">
         <div className="relative hidden lg:block overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200" 
              alt="Coach Background" 
              fill 
              sizes="50vw"
              className="object-cover grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card" />
         </div>
         <div className="p-12 lg:p-20 space-y-10">
            <div className="space-y-4">
               <h2 className="text-4xl font-black italic tracking-tighter uppercase sm:text-5xl">Apply For The <br /><span className="text-primary">Next Cohort</span></h2>
               <p className="text-zinc-500 leading-relaxed max-w-md">
                 We accept only 50 warriors per batch to ensure personalized attention 
                 and precision-guided results. Apply today to secure your metabolic slot.
               </p>
            </div>

            <form className="space-y-6">
               <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">FullName</label>
                     <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                        <input className="w-full rounded-2xl bg-zinc-50 border-none pl-12 pr-6 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900" placeholder="John Doe" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Contact Number</label>
                     <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                        <input className="w-full rounded-2xl bg-zinc-50 border-none pl-12 pr-6 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900" placeholder="+91 00000 00000" />
                     </div>
                  </div>
               </div>

               <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Age</label>
                     <input className="w-full rounded-2xl bg-zinc-50 border-none px-6 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900" placeholder="25" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Preferred Slot</label>
                     <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                        <select className="w-full border-none rounded-2xl bg-zinc-50 pl-12 pr-6 py-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900 appearance-none">
                           <option>Select date and time</option>
                           <option>June 2026 Batch</option>
                           <option>July 2026 Batch</option>
                        </select>
                     </div>
                  </div>
               </div>

               <Button className="w-full rounded-[2rem] py-8 text-lg font-black uppercase italic tracking-tighter">
                  Join The 100-Day Challenge Now!
               </Button>
            </form>

            <div className="pt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-zinc-100 dark:border-zinc-800 text-[10px] font-black uppercase tracking-widest text-zinc-400">
               <span className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Limited Availability</span>
               <span className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Certified Guidance</span>
            </div>
         </div>
      </section>
    </div>
  );
}
