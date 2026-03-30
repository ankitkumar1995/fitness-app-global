"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    text: "Your body build is:",
    options: [
      { text: "Lean, thin, tall", dosha: "Vata" },
      { text: "Medium, athletic", dosha: "Pitta" },
      { text: "Solid, heavy, broad", dosha: "Kapha" },
    ],
  },
  {
    text: "Your skin tends to be:",
    options: [
      { text: "Dry, cold, rough", dosha: "Vata" },
      { text: "Oily, sensitive, warm", dosha: "Pitta" },
      { text: "Soft, thick, cool", dosha: "Kapha" },
    ],
  },
  {
    text: "Your appetite is:",
    options: [
      { text: "Irregular, can miss meals", dosha: "Vata" },
      { text: "Strong, sharp hunger", dosha: "Pitta" },
      { text: "Slow, steady, can skip", dosha: "Kapha" },
    ],
  },
  {
    text: "Under stress, you become:",
    options: [
      { text: "Anxious, worried", dosha: "Vata" },
      { text: "Angry, irritable", dosha: "Pitta" },
      { text: "Calm, withdraw, slow", dosha: "Kapha" },
    ],
  },
];

export function DoshaQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ Vata: 0, Pitta: 0, Kapha: 0 });
  const [result, setResult] = useState<string | null>(null);

  const select = (dosha: string) => {
    const newScores = { ...scores, [dosha]: scores[dosha as keyof typeof scores] + 1 };
    setScores(newScores);
    
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      const top = Object.entries(newScores).sort((a, b) => b[1] - a[1])[0][0];
      setResult(top);
    }
  };

  const restart = () => {
    setStep(0);
    setScores({ Vata: 0, Pitta: 0, Kapha: 0 });
    setResult(null);
  };

  if (result) {
    return (
      <div className="space-y-8 text-center animate-in zoom-in duration-500">
         <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-3xl">✨</div>
         <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Your Primary Dosha</p>
            <h3 className="text-6xl font-black italic tracking-tighter uppercase text-emerald-500">{result}</h3>
         </div>
         <p className="mx-auto max-w-sm text-sm leading-relaxed text-zinc-500">
           Your constitution is predominantly {result}. This means your metabolic fire (Agni) 
           and health protocols should follow {result}-balancing routines for maximum results.
         </p>
         <div className="pt-6">
            <button onClick={restart} className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-emerald-500 underline">Retake Quiz</button>
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="text-center space-y-4">
          <h3 className="text-3xl font-black italic tracking-tighter uppercase">Dosha Prakriti Quiz</h3>
          <div className="flex justify-center gap-1">
             {QUESTIONS.map((_, i) => (
               <div key={i} className={`h-1.5 w-8 rounded-full transition-all ${i <= step ? 'bg-emerald-500' : 'bg-zinc-100 dark:bg-zinc-800'}`} />
             ))}
          </div>
       </div>

       <div className="space-y-8">
          <p className="text-center text-xl font-bold tracking-tight">{QUESTIONS[step].text}</p>
          <div className="grid gap-4">
             {QUESTIONS[step].options.map((opt, i) => (
               <button 
                 key={i} 
                 onClick={() => select(opt.dosha)}
                 className="w-full rounded-[1.5rem] border border-zinc-200 bg-background p-6 text-sm font-bold transition-all hover:border-emerald-500/50 hover:bg-emerald-50/50 hover:shadow-xl dark:border-zinc-800 dark:hover:bg-emerald-950/20"
               >
                 {opt.text}
               </button>
             ))}
          </div>
       </div>
    </div>
  );
}
