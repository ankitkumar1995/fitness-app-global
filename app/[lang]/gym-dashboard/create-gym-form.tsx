"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function CreateGymForm() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = Object.fromEntries(fd.entries());
    startTransition(async () => {
      const res = await fetch("/api/gyms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { error?: string; gym?: { slug: string } };
      if (!res.ok) {
        setMessage(data.error ?? "Could not create gym");
        return;
      }
      setMessage(`Created — slug: ${data.gym?.slug}. Await admin approval for public listings.`);
      form.reset();
      router.refresh();
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
    >
      <h2 className="text-lg font-semibold">Onboard a gym (SaaS tenant)</h2>
      <input name="name" required placeholder="Brand name" className="w-full rounded-md border px-3 py-2 text-sm dark:border-zinc-600" />
      <textarea
        name="description"
        required
        placeholder="SEO-friendly description (equipment, coaches, hours)"
        rows={4}
        className="w-full rounded-md border px-3 py-2 text-sm dark:border-zinc-600"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="city" required placeholder="City" className="rounded-md border px-3 py-2 text-sm dark:border-zinc-600" />
        <input name="state" required placeholder="State" className="rounded-md border px-3 py-2 text-sm dark:border-zinc-600" />
      </div>
      <input name="address" placeholder="Street (optional)" className="w-full rounded-md border px-3 py-2 text-sm dark:border-zinc-600" />
      <input name="franchiseTag" placeholder="Franchise tag e.g. Cult/Gold’s" className="w-full rounded-md border px-3 py-2 text-sm dark:border-zinc-600" />
      {message ? <p className="text-sm text-zinc-700 dark:text-zinc-300">{message}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-foreground px-4 py-2 text-sm text-background disabled:opacity-60"
      >
        {pending ? "Saving…" : "Create draft listing"}
      </button>
    </form>
  );
}
