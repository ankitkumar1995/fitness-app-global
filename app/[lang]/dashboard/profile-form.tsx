"use client";

import { DietPreference } from "@prisma/client";
import { useActionState } from "react";
import { saveHealthProfile } from "@/app/actions/profile";

const initial = {} as { error?: string; ok?: boolean };

export function ProfileForm({
  initialProfile,
}: {
  initialProfile: {
    heightCm: number | null;
    weightKg: number | null;
    goals: string | null;
    dietPreference: DietPreference;
    notes: string | null;
  } | null;
}) {
  const [state, formAction, pending] = useActionState(saveHealthProfile, initial);
  return (
    <form action={formAction} className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-black tracking-tighter uppercase italic">Metabolic Profile</h2>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Update your stats for more accurate AI-generated nutrition scaffolding.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="heightCm">
            Height (cm)
          </label>
          <input
            id="heightCm"
            name="heightCm"
            type="number"
            defaultValue={initialProfile?.heightCm ?? ""}
            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="weightKg">
            Weight (kg)
          </label>
          <input
            id="weightKg"
            name="weightKg"
            type="number"
            step="0.1"
            defaultValue={initialProfile?.weightKg ?? ""}
            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="goals">
          Primary Objectives
        </label>
        <textarea
          id="goals"
          name="goals"
          rows={3}
          defaultValue={initialProfile?.goals ?? ""}
          placeholder="e.g. Lose 5kg in 2 months, build muscle mass..."
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
        />
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="dietPreference">
          Default Diet Preference
        </label>
        <select
          id="dietPreference"
          name="dietPreference"
          defaultValue={initialProfile?.dietPreference ?? "CUSTOM"}
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
        >
          {Object.values(DietPreference).map((v) => (
            <option key={v} value={v}>
              {v.replace("_", " ")}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-zinc-500" htmlFor="notes">
          Health Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={2}
          defaultValue={initialProfile?.notes ?? ""}
          placeholder="Injuries, medical conditions, schedule constraints..."
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium focus:border-primary focus:ring-1 focus:ring-primary dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
        />
      </div>
      
      {state?.error ? (
        <div className="rounded-2xl bg-red-500/10 p-4 text-xs font-bold uppercase tracking-widest text-red-600">
          {state.error}
        </div>
      ) : null}
      {state?.ok ? (
        <div className="rounded-2xl bg-green-500/10 p-4 text-xs font-bold uppercase tracking-widest text-green-600">
          Metabolic metrics synchronized.
        </div>
      ) : null}
      
      <button
        type="submit"
        disabled={pending}
        className="flex items-center justify-center gap-2 rounded-2xl bg-foreground py-4 text-sm font-black uppercase tracking-tighter text-background shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
      >
        {pending ? "Syncing with Cloud..." : "Update Profile"}
      </button>
    </form>
  );
}
