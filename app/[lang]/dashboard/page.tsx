import type { Metadata } from "next";
import { auth } from "@/auth";
import { profileRepository } from "@/modules/users/repository/profile.repository";
import { DietTool } from "./diet-tool";
import { ProfileForm } from "./profile-form";
import { prisma } from "@/lib/db";
import { deleteDietPlan } from "@/app/actions/diet";
import { revalidatePath } from "next/cache";

export const metadata: Metadata = {
  title: "Member dashboard",
  description:
    "Update your India-first health profile, generate diet structures, and sync with your gym tenant.",
  keywords: ["fitness profile", "diet generator India", "gym member app"],
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  const userId = session.user.id;
  const profile = await profileRepository.getForUser(userId);
  const savedPlans = await prisma.dietPlan.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-12 pb-16">
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-16 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 space-y-4">
           <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
             <span className="h-1.5 w-1.5 rounded-full bg-primary" />
             Member Console
           </div>
           <h1 className="text-4xl font-black italic tracking-tighter sm:text-5xl uppercase">
             Welcome, <span className="text-primary">{session.user.name || "Warrior"}</span>
           </h1>
           <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">
             Track your metabolic profile and manage your personalized nutritional scaffolding. 
             Signed in as <span className="text-white font-medium">{session.user.email}</span>
           </p>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-10">
           <ProfileForm
            initialProfile={
              profile
                ? {
                    heightCm: profile.heightCm,
                    weightKg: profile.weightKg,
                    goals: profile.goals,
                    dietPreference: profile.dietPreference,
                    notes: profile.notes,
                  }
                : null
            }
          />
          
          <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm">
             <h2 className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Saved Diet Plans</h2>
             {savedPlans.length === 0 ? (
               <p className="text-sm text-muted-foreground italic">No plans saved yet. Generate one to see it here.</p>
             ) : (
               <ul className="grid gap-4">
                  {savedPlans.map((plan) => (
                    <li key={plan.id} className="group relative flex flex-col gap-2 rounded-2xl border border-border bg-background p-5 transition-all hover:border-primary/50 hover:shadow-md">
                       <div className="flex items-start justify-between">
                          <div>
                             <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{plan.type.replace("_", " ")}</span>
                             <h3 className="font-extrabold tracking-tight uppercase italic">{plan.title}</h3>
                          </div>
                          <form action={async () => { "use server"; await deleteDietPlan(plan.id, userId); revalidatePath("/dashboard"); }}>
                             <button type="submit" className="rounded-full h-8 w-8 flex items-center justify-center bg-red-500/10 text-red-600 transition-colors hover:bg-red-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                             </button>
                          </form>
                       </div>
                       <p className="text-xs text-muted-foreground line-clamp-2">{plan.summary}</p>
                       <div className="mt-2 text-[10px] font-bold text-zinc-400">
                          {new Date(plan.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                       </div>
                    </li>
                  ))}
               </ul>
             )}
          </div>
        </div>

        <DietTool userId={userId} />
      </div>
    </div>
  );
}
