"use client";

import { DietPreference } from "@prisma/client";
import { useState } from "react";
import { saveDietPlan } from "@/app/actions/diet";

export function DietTool({ userId }: { userId: string }) {
  const [plan, setPlan] = useState<{ title: string; summary: string; mealPlan: any } | null>(null);
  const [preference, setPreference] = useState<DietPreference>(DietPreference.CUSTOM);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setPlan(null);
    setMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const pref = fd.get("preference") as DietPreference;
    setPreference(pref);

    try {
      const res = await fetch("/api/diet/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal: fd.get("goal"),
          preference: pref,
        }),
      });
      const data = (await res.json()) as {
        plan?: { title: string; summary: string; mealPlan: any };
        error?: string;
      };
      if (!res.ok) {
        setMessage(data.error ?? "Generation failed");
      } else if (data.plan) {
        setPlan(data.plan);
      }
    } catch (err) {
      setMessage("An error occurred during generation.");
    } finally {
      setLoading(false);
    }
  }

  async function onSave() {
    if (!plan || !userId) return;
    setSaving(true);
    try {
      await saveDietPlan(userId, plan, preference);
      setMessage("Plan saved to your history!");
    } catch (err) {
      setMessage("Failed to save plan.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Diet Plan Generator</h2>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Structured templates tuned for Indian pantry patterns. Saves to your history for future reference.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="goal">
              Primary Goal
            </label>
            <select
              id="goal"
              name="goal"
              className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            >
              <option value="weight-loss">Weight loss</option>
              <option value="muscle-gain">Muscle gain</option>
              <option value="maintenance">Maintenance</option>
              <option value="endurance">Endurance</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="preference">
              Food Preference
            </label>
            <select
              id="preference"
              name="preference"
              defaultValue={DietPreference.CUSTOM}
              className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
            >
              {Object.values(DietPreference).map((v) => (
                <option key={v} value={v}>
                  {v.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-sm font-black uppercase tracking-tighter text-primary-foreground shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
              Materializing Plan…
            </span>
          ) : (
            "Generate Meal Scaffolding"
          )}
        </button>
      </form>

      {message && (
        <div className={`rounded-2xl p-4 text-xs font-bold uppercase tracking-widest ${message.includes("saved") ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"}`}>
          {message}
        </div>
      )}

      {plan && (
        <div className="mt-4 space-y-6 animate-in fade-in slide-in-from-top-4">
          <div className="rounded-3xl bg-zinc-50 p-6 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <h3 className="text-xl font-bold tracking-tight text-primary uppercase italic">{plan.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{plan.summary}</p>
            
            <div className="mt-6 space-y-4">
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Meal Scaffolding</h4>
               <div className="grid gap-3">
                  {Object.entries(plan.mealPlan as Record<string, string>).map(([meal, desc]) => (
                    <div key={meal} className="flex flex-col gap-1 rounded-2xl bg-white p-4 dark:bg-zinc-950 border border-border/50">
                       <span className="text-[10px] font-bold uppercase text-primary tracking-widest">{meal}</span>
                       <span className="text-sm font-medium text-foreground">{desc}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <button
            onClick={onSave}
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-primary bg-transparent py-4 text-sm font-black uppercase tracking-tighter text-primary transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
          >
            {saving ? "Saving to Cloud…" : "Save to History"}
          </button>
        </div>
      )}
    </div>
  );
}
