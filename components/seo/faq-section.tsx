"use client";

import { useState } from "react";

type FaqItem = { question: string; answer: string };

export function FaqSection({
  id = "faq",
  title = "Frequently Asked Questions",
  items,
}: {
  id?: string;
  title?: string;
  items: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id={id}
      className="mt-20 scroll-mt-24 rounded-3xl border border-border bg-card/50 p-8 md:p-12"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400 font-medium">
          Everything you need to know about the FitSaaS ecosystem.
        </p>
      </div>
      
      <div className="mx-auto max-w-3xl space-y-4">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                isOpen 
                  ? "border-primary/50 bg-primary/5 shadow-md" 
                  : "border-border bg-background hover:border-primary/30 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
              }`}
            >
              <button
                id={`faq-button-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-content-${index}`}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-all"
              >
                <span className={`text-base font-semibold transition-colors ${isOpen ? "text-primary" : "text-foreground group-hover:text-primary"}`}>
                  {item.question}
                </span>
                <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen ? "border-primary bg-primary text-primary-foreground rotate-180" : "border-border text-muted-foreground group-hover:border-primary/50 group-hover:text-primary"
                }`}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </button>
              <div
                id={`faq-content-${index}`}
                role="region"
                aria-labelledby={`faq-button-${index}`}
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    <div className="h-px w-full bg-border/50 mb-4" />
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
