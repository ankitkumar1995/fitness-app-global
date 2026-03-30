import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ReviewForm } from "./ui";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "Write a Review | FitSaaS India",
  description: "Share your experience with our gyms and programs to help the community grow.",
};

export default async function NewReviewPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/reviews/new");
  }

  // Fetch gyms and programs for selection
  const [gyms, programs] = await Promise.all([
    prisma.gym.findMany({ where: { isApproved: true }, select: { id: true, name: true } }),
    prisma.program.findMany({ select: { id: true, title: true } }),
  ]);

  return (
    <div className="mx-auto max-w-3xl py-12 px-4 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-black italic tracking-tighter uppercase">Write a Review</h1>
        <p className="text-zinc-500">
          Your feedback helps gym owners improve and members find the best training grounds. 
          Reviews are verified and public.
        </p>
      </div>
      
      <div className="rounded-[2rem] border border-zinc-200 bg-card p-10 dark:border-zinc-800 shadow-xl">
        <ReviewForm gyms={gyms} programs={programs} />
      </div>
    </div>
  );
}
