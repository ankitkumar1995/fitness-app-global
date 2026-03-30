import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./ui";

export const metadata: Metadata = {
  title: "Login | FitSaaS India - Access Your Fitness Dashboard",
  description: "Sign in to your FitSaaS India account. Access your personalized diet plans, gym listings, and fitness tools.",
  keywords: ["fitness login India", "gym owner login", "member portal sign in"],
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  return (
    <div className="mx-auto max-w-md space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Access diet tooling, gym onboarding, and franchise dashboards.
        </p>
      </div>
      <LoginForm callbackUrl={callbackUrl} />
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        New here?{" "}
        <Link href="/register" className="font-medium text-foreground underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
