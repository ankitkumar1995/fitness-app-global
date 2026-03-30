import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { articleJsonLd, faqJsonLd } from "@/lib/json-ld";
import { supplementRepository } from "@/modules/supplements/repository/supplement.repository";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = await supplementRepository.findBySlug(slug);
  if (!doc || !doc.published) return { title: "Guide" };
  return {
    title: doc.metaTitle ?? doc.title,
    description: doc.metaDescription ?? doc.summary,
    keywords: ["supplements India", doc.title],
  };
}

export default async function SupplementArticlePage({ params }: Props) {
  const { slug } = await params;
  const doc = await supplementRepository.findBySlug(slug);
  if (!doc || !doc.published) notFound();

  const url = `${siteConfig.url}/supplements/${slug}`;
  const article = articleJsonLd({
    headline: doc.title,
    description: doc.summary,
    url,
    datePublished: doc.createdAt.toISOString().slice(0, 10),
    dateModified: doc.updatedAt.toISOString().slice(0, 10),
  });

  const faq = [
    {
      question: "Is this medical advice?",
      answer:
        "No—it's general education. Discuss renal, endocrine, or cardiac considerations with your clinician.",
    },
    {
      question: "How often should guidance change?",
      answer:
        "Revisit quarterly as new Indian import SKUs and third-party testing data evolve.",
    },
  ];

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(faq)} />
      <article>
        <h1 className="text-3xl font-semibold tracking-tight">{doc.title}</h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{doc.summary}</p>
        <div className="prose prose-zinc dark:prose-invert mt-8 max-w-none whitespace-pre-wrap text-sm">
          {doc.body}
        </div>
      </article>
      <FaqSection items={faq} />
    </>
  );
}
