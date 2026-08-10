import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Unauthorized",
  robots: { index: false, follow: false },
};

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto max-w-lg text-center">
      <h1 className="text-2xl font-semibold">Access denied</h1>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Your account does not have permission for that console. Admin areas
        require elevated roles.
      </p>
      <Link href="/dashboard" className="mt-6 inline-block text-sm underline">
        Back to dashboard
      </Link>
    </div>
  );
}
