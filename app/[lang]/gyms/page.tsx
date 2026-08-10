import type { Metadata } from "next";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { FaqSection } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { GymTabs } from "@/components/gym/gym-tabs";

export const metadata: Metadata = {
  title: "Explore Elite Gyms & Fitness Centers Across India",
  description:
    "Discover verified strength, HIIT, and training floors in top Indian cities. Verified coaching, premium equipment, and elite member experiences.",
  keywords: [
    "best gyms in India",
    "premium fitness centers Delhi",
    "top gyms Mumbai",
    "gym directory Bangalore",
  ],
};

export default async function GymsPage() {
  let gyms: Awaited<ReturnType<typeof gymRepository.listApproved>> = [];
  try {
    gyms = await gymRepository.listApproved(100);
  } catch {
    gyms = [];
  }

  const faq = [
    {
      question: "How do we select our partner gyms?",
      answer:
        "Every listing undergoes rigorous vetting for equipment quality, coaching expertise, and locality reputation. We focus on ' एक्सरसाइज-रेडी ' floors that deliver results.",
    },
    {
      question: "Missing a world-class gym?",
      answer:
        "Head to our contact section on the homepage to suggest a new training ground for vetting.",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Gyms", path: "/gyms" }])} />
      <JsonLd data={faqJsonLd(faq)} />
      <div className="flex flex-col gap-20 pb-20">
        <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-6 py-16 text-center shadow-2xl">
           <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
           <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Network of Strength
              </div>
              <h1 className="text-4xl font-black italic tracking-tighter text-white sm:text-6xl uppercase">
                COMMUNITY <br /> TRAINING GROUNDS
              </h1>
              <p className="mx-auto max-w-2xl text-sm font-medium text-zinc-400 leading-relaxed">
                Structured data marks each partner as a schema.org ExerciseGym entity. 
                Filter by locality to find approved floors near you.
              </p>
           </div>
        </header>

        <section className="space-y-12">
           <GymTabs gyms={gyms} />
        </section>

        <section className="rounded-[2.5rem] border border-white/10 bg-card p-10">
          <FaqSection items={faq} />
        </section>
      </div>
    </>
  );
}
