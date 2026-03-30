import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { articleJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { prisma } from "@/lib/db";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const rows = await prisma.exercise.findMany({ select: { slug: true } });
    return rows.map((r) => ({ slug: r.slug }));
  } catch {
    return [];
  }
}

export const dynamicParams = true;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ex = await prisma.exercise.findUnique({ where: { slug } });
  if (!ex) return { title: "Exercise" };
  const title = ex.metaTitle ?? `${ex.name} | Exercise library`;
  const description =
    ex.metaDescription ?? ex.instructions.slice(0, 155).replace(/\s+/g, " ");
  return {
    title,
    description,
    keywords: [ex.category, ex.difficulty, "warmup routine India", ex.name],
    alternates: {
      canonical: `${siteConfig.url}/exercise/${slug}`,
    },
    openGraph: { 
      title, 
      description,
      url: `${siteConfig.url}/exercise/${slug}`,
    },
  };
}

export default async function ExercisePage({ params }: Props) {
  const { slug } = await params;
  const ex = await prisma.exercise.findUnique({ where: { slug } });
  if (!ex) notFound();

  const url = `${siteConfig.url}/exercise/${slug}`;
  const article = articleJsonLd({
    headline: ex.name,
    description: ex.instructions.slice(0, 240),
    url,
    datePublished: ex.createdAt.toISOString().slice(0, 10),
    dateModified: ex.updatedAt.toISOString().slice(0, 10),
  });

  const faq = [
    {
      question: `How do beginners scale ${ex.name}?`,
      answer:
        "Reduce range of motion or tempo, use assistance, and accumulate weekly volume before intensity spikes.",
    },
    {
      question: "Do I need machines?",
      answer:
        "Not necessarily—this library favors patterns transferable across Indian gym equipment availability.",
    },
    {
      question: "Where does this fit in a week?",
      answer:
        ex.warmup
          ? "Use as a daily primer before heavy compounds."
          : "Place after warmups, before accessories, depending on split logic.",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Exercise Library", path: "/gyms" }, { name: ex.name, path: `/exercise/${slug}` }])} />
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(faq)} />
      <article itemScope itemType="https://schema.org/Article">
        <h1 className="text-3xl font-semibold tracking-tight" itemProp="headline">
          {ex.name}
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          {ex.difficulty} · {ex.category} {ex.warmup ? "· Warmup" : ""}
        </p>
        <div
          className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
          itemProp="articleBody"
        >
          {ex.instructions.split("\n").map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="mt-8 rounded-xl border border-zinc-200 p-4 text-sm dark:border-zinc-800">
          <p className="font-medium">Daily stack idea</p>
          <ul className="mt-2 list-disc pl-5 text-zinc-600 dark:text-zinc-400">
            <li>5 minutes easy cardio pulse raise</li>
            <li>
              Pair this drill with{" "}
              <Link href="/exercise/dynamic-hip-mobility-warmup" className="underline">
                hip mobility circuit
              </Link>{" "}
              on lower days
            </li>
            <li>Log RPE, not just weight—humidity shifts bar speed</li>
          </ul>
        </div>
      </article>
      <FaqSection items={faq} />
    </>
  );
}
