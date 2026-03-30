import { siteConfig } from "@/config/site";

export function gymJsonLd(input: {
  name: string;
  url: string;
  city: string;
  state: string;
  description?: string;
  priceRange?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: input.name,
    url: input.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: input.city,
      addressRegion: input.state,
      addressCountry: "IN",
    },
    description: input.description,
    priceRange: input.priceRange || "$$",
    telephone: siteConfig.phone,
    image: `${siteConfig.url}/og-image.png`,
  };
}

export function faqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  authorName?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    author: {
      "@type": "Person",
      name: input.authorName || siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
  };
}

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.png`,
    sameAs: [
      `https://twitter.com/${siteConfig.twitter.replace("@", "")}`,
      "https://www.instagram.com/fitsaasindia",
      "https://www.linkedin.com/company/fitsaasindia",
      "https://github.com/fitsaas-india",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8000000000",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi", "gu"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  };
}

export function howToJsonLd(input: {
  name: string;
  description: string;
  steps: { name: string; text: string; image?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    step: input.steps.map((step) => ({
      "@type": "HowToStep",
      name: step.name,
      itemListElement: [
        {
          "@type": "HowToDirection",
          text: step.text,
        },
      ],
      image: step.image,
    })),
  };
}
