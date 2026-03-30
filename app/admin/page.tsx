import type { Metadata } from "next";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { FaqSection } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/json-ld";
import { approveGymFormAction, hideGymFormAction } from "./actions";

export const metadata: Metadata = {
  title: "Admin — gym moderation",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return (
      <p className="text-sm text-zinc-600">You need an admin account to view this.</p>
    );
  }

  const pending = await prisma.gym.findMany({
    where: { isApproved: false },
    orderBy: { createdAt: "desc" },
  });

  const faq = [
    {
      question: "How do gym approvals protect SEO quality?",
      answer:
        "Approvals prevent spam listings from diluting locality pages and help Google trust NAP consistency for Indian cities.",
    },
    {
      question: "What should admins verify before approval?",
      answer:
        "Confirm real addresses, franchise tagging accuracy, and that subscription records exist for SaaS billing alignment.",
    },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Admin moderation</h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Approve gyms before they surface on public SEO locality hubs.
          </p>
        </div>
        <ul className="space-y-4">
          {pending.length === 0 ? (
            <li className="text-sm text-zinc-600">No pending gyms.</li>
          ) : null}
          {pending.map((g) => (
            <li
              key={g.id}
              className="flex flex-col gap-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{g.name}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {g.city}, {g.state} · {g.franchiseTag ?? "Independent"}
                </p>
              </div>
              <div className="flex gap-2">
                <form action={approveGymFormAction}>
                  <input type="hidden" name="gymId" value={g.id} />
                  <button
                    type="submit"
                    className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm text-white"
                  >
                    Approve
                  </button>
                </form>
                <form action={hideGymFormAction}>
                  <input type="hidden" name="gymId" value={g.id} />
                  <button
                    type="submit"
                    className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-600"
                  >
                    Hide
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
        <FaqSection items={faq} />
      </div>
    </>
  );
}
