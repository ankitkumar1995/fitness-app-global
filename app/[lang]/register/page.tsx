import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "./ui";

export const metadata: Metadata = {
  title: "Create Your Account | Join FitSaaS India",
  description: "Join the largest fitness ecosystem in India. Register as a gym owner to grow your business or as a member to achieve your health goals.",
  keywords: ["gym owner signup India", "fitness community registration", "create fitness account"],
};

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Create account</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Gym owners unlock onboarding after login. Members start with health
          profiling and diet tools.
        </p>
      </div>
      <RegisterForm />
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-foreground underline">
          Login
        </Link>
      </p>
    </div>
  );
}
