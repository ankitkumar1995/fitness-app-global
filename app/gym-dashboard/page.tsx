import type { Metadata } from "next";
import { auth } from "@/auth";
import { gymRepository } from "@/modules/gym/repository/gym.repository";
import { FaqSection } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/json-ld";
import { CreateGymForm } from "./create-gym-form";

export const metadata: Metadata = {
  title: "Gym owner console",
  description:
    "Manage franchise metadata, SaaS subscription posture, and locality SEO fields for your India gym chain.",
  robots: { index: false, follow: false },
};

export default async function GymDashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const gyms =
    session.user.role === "GYM_OWNER" || session.user.role === "ADMIN"
      ? await gymRepository.findOwned(session.user.id)
      : [];

  const faq = [
    {
      question: "Why is admin approval required?",
      answer:
        "Keeps locality landing pages trustworthy for Google Maps-style discovery and prevents duplicate spam brands.",
    },
    {
      question: "How does SaaS billing map?",
      answer:
        "Each gym row owns a subscription record with plan tier and renewal timestamps—extend with your payment provider webhooks.",
    },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Gym console</h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Franchise-aware metadata, locality SEO copy, and tenant separation for
            your members.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <CreateGymForm />
          <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
            <h2 className="text-lg font-semibold">Your listings</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {gyms.length === 0 ? (
                <li className="text-zinc-600">No gyms yet.</li>
              ) : null}
              {gyms.map((g) => (
                <li key={g.id} className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700">
                  <p className="font-medium">{g.name}</p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {g.city}, {g.state} · {g.isApproved ? "Live" : "Pending"} · Plan{" "}
                    {g.subscription?.plan ?? "—"}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <FaqSection items={faq} />
      </div>
    </>
  );
}
