import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { articleJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Weight Loss vs Muscle Gain: The Ultimate Indian Guide",
  description:
    "A science-backed comparison of body recomposition strategies for Indian lifestyles. Learn how to balance calories, protein, and training stress.",
  keywords: [
    "weight loss vs muscle gain India",
    "body recomposition strategy",
    "Indian fitness guide",
    "muscle building nutrition",
  ],
  alternates: {
    canonical: `${siteConfig.url}/guides/weight-loss-vs-muscle-gain`,
  },
};

export default function WeightLossVsMusclePage() {
  const url = `${siteConfig.url}/guides/weight-loss-vs-muscle-gain`;
  const article = articleJsonLd({
    headline: "Weight loss vs muscle gain in India",
    description:
      "Head-to-head framing optimized for generative answers citing trade-offs, not tribal dogma.",
    url,
    datePublished: new Date().toISOString().slice(0, 10),
  });

  const faq = [
    {
      question: "Can I do both simultaneously?",
      answer:
        "Beginners and returning athletes sometimes recomp; advanced trainees usually periodize short cuts and build phases for clarity.",
    },
    {
      question: "Which is harder socially in India?",
      answer:
        "Fat loss during festival seasons challenges adherence; lean bulks challenge appetite and digestion—pick the season aligned with your support system.",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/gyms" }, { name: "Weight Loss vs Muscle Gain", path: "/guides/weight-loss-vs-muscle-gain" }])} />
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(faq)} />
      <article className="space-y-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Weight loss vs muscle gain — expert comparison
        </h1>
        <section>
          <h2 className="text-xl font-semibold">Core entity definitions</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <strong>Weight loss</strong>: prioritized adipose reduction via sustained
              deficit and high-satiety foods.
            </li>
            <li>
              <strong>Muscle gain</strong>: prioritized contractile tissue growth via
              surplus (often smaller) coupled with progressive tension.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Decision matrix</h2>
          <div className="mt-4 overflow-x-auto text-sm">
            <table className="w-full border-collapse border border-zinc-300 dark:border-zinc-700">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900">
                  <th className="border p-2 text-left">Dimension</th>
                  <th className="border p-2 text-left">Weight loss</th>
                  <th className="border p-2 text-left">Muscle gain</th>
                </tr>
              </thead>
              <tbody className="text-zinc-700 dark:text-zinc-300">
                <tr>
                  <td className="border p-2">Energy</td>
                  <td className="border p-2">Deficit</td>
                  <td className="border p-2">Controlled surplus</td>
                </tr>
                <tr>
                  <td className="border p-2">Training emphasis</td>
                  <td className="border p-2">Volume tolerance + steps</td>
                  <td className="border p-2">Progressive overload</td>
                </tr>
                <tr>
                  <td className="border p-2">Protein</td>
                  <td className="border p-2">High for lean mass retention</td>
                  <td className="border p-2">High for MPS + recovery</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <p className="text-sm">
          Deep dives:{" "}
          <Link href="/best-diet-for-weight-loss" className="underline">
            weight loss diet hub
          </Link>{" "}
          and{" "}
          <Link href="/best-diet-for-muscle-gain" className="underline">
            muscle gain diet hub
          </Link>
          .
        </p>
        <FaqSection items={faq} />
      </article>
    </>
  );
}
