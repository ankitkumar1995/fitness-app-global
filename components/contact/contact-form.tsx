"use client";

import { useState } from "react";
import { submitContactForm } from "@/app/actions/contact";
import { useFormStatus } from "react-dom";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setStatus("idle");
    setErrorMessage(null);
    
    const result = await submitContactForm(formData);
    
    if (result.success) {
      setStatus("success");
      const form = document.getElementById("contact-form") as HTMLFormElement;
      form?.reset();
    } else {
      setStatus("error");
      setErrorMessage(Object.values(result.error || {}).flat().join(", "));
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-950 p-8 shadow-2xl md:p-12">
      {/* Background Orbs */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-2xl space-y-10 text-center">
        <div className="space-y-4">
          <h2 className="text-4xl font-black italic tracking-tighter text-white sm:text-5xl">
            GET IN TOUCH
          </h2>
          <p className="text-zinc-400">
            Have a question? We're here to help you scale your fitness empire or member results.
          </p>
        </div>

        <form id="contact-form" action={handleSubmit} className="grid gap-6 text-left">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="firstName" className="text-xs font-bold uppercase tracking-widest text-zinc-400">First Name</label>
              <input
                required
                id="firstName"
                name="firstName"
                placeholder="John"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-zinc-600 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="lastName" className="text-xs font-bold uppercase tracking-widest text-zinc-400">Last Name</label>
              <input
                required
                id="lastName"
                name="lastName"
                placeholder="Doe"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-zinc-600 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
            <input
              required
              id="email"
              type="email"
              name="email"
              placeholder="john@example.com"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-zinc-600 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block">Query Type</span>
            <div className="flex gap-4 p-1.5 rounded-2xl bg-white/5 border border-white/5">
              <label className="flex-1 cursor-pointer group">
                <input type="radio" name="type" value="B2B" className="peer hidden" defaultChecked />
                <div className="h-12 flex items-center justify-center rounded-xl text-sm font-bold transition-all peer-checked:bg-primary peer-checked:text-primary-foreground text-zinc-500 hover:bg-white/5">
                  B2B (Gym Owner)
                </div>
              </label>
              <label className="flex-1 cursor-pointer group">
                <input type="radio" name="type" value="B2C" className="peer hidden" />
                <div className="h-12 flex items-center justify-center rounded-xl text-sm font-bold transition-all peer-checked:bg-primary peer-checked:text-primary-foreground text-zinc-500 hover:bg-white/5">
                  B2C (Fitness Member)
                </div>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-zinc-400">Message</label>
            <textarea
              required
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us how we can assist you..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-zinc-600 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all resize-none"
            />
          </div>

          <SubmitButton />

          {status === "success" && (
            <div className="rounded-2xl bg-green-500/10 border border-green-500/20 p-4 text-sm font-bold text-green-500 text-center animate-in fade-in zoom-in">
              Your message has been sent successfully! We'll get back to you soon.
            </div>
          )}
          
          {status === "error" && (
            <div className="rounded-2xl bg-red-500/10 border border-red-500/20 p-4 text-sm font-bold text-red-500 text-center animate-in fade-in zoom-in">
              {errorMessage || "Failed to send message. Please check the form."}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="group relative h-16 w-full overflow-hidden rounded-2xl bg-primary text-base font-black uppercase tracking-tighter text-primary-foreground shadow-2xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span className="relative z-10">
        {pending ? "Transmitting..." : "Send Query"}
      </span>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </button>
  );
}
