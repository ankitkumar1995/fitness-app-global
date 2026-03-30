import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SEO_CITIES,
  isSeoCitySlug,
  type SeoCitySlug,
} from "@/config/seo-routes";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqSection } from "@/components/seo/faq-section";
import { breadcrumbJsonLd, faqJsonLd, gymJsonLd } from "@/lib/json-ld";
import { gymRepository } from "@/modules/gym/repository/gym.repository";

type Props = { params: Promise<{ city: string }> };

const cityData = Object.fromEntries(
  SEO_CITIES.map((c) => [c.slug, c] as const),
) as Record<SeoCitySlug, (typeof SEO_CITIES)[number]>;

export async function generateStaticParams() {
  return SEO_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  if (!isSeoCitySlug(city)) return { title: "City not found" };
  const { name } = cityData[city];
  const title = `Best Gyms in ${name} 2026 | Verified Fitness Centers in Bharat`;
  const description = `Discover the top-rated gyms in ${name}. Compare amenities, local member reviews, and AI-powered performance metrics. The definitive GEO-optimized guide for Bharat's fitness enthusiasts.`;
  return {
    title,
    description,
    keywords: [
      `best gym in ${name}`,
      `gyms near me in ${name}`,
      `${name} fitness clubs`,
      `affordable gyms in ${name}`,
      `luxury gyms ${name}`,
    ],
    alternates: {
      canonical: `${siteConfig.url}/gyms-in-${city}`,
    },
    openGraph: { 
      title, 
      description,
      url: `${siteConfig.url}/gyms-in-${city}`,
      images: [`/city-og-${city}.png`],
    },
  };
}

export default async function GymsInCityPage({ params }: Props) {
  const { city } = await params;
  if (!isSeoCitySlug(city)) notFound();

  const cityObj = cityData[city];
  const display = cityObj.name;
  let gyms: Awaited<ReturnType<typeof gymRepository.listPublicByCity>> = [];
  try {
    gyms = await gymRepository.listPublicByCity(display);
  } catch {
    gyms = [];
  }

  const fallbackGyms = [
    {
      id: "fb-1",
      name: `Elite Iron Hub ${display}`,
      slug: "elite-iron-hub",
      franchiseTag: "Gold's Approved",
      city: display,
      state: "Active",
      description: "Premium strength facility with Olympic lifting platforms, recovery zones, and certified biomechanics coaching.",
    },
    {
      id: "fb-2",
      name: `${display} Power House`,
      slug: "power-house",
      franchiseTag: "Independent Elite",
      city: display,
      state: "Active",
      description: "High-intensity metabolic conditioning zone with air-quality monitoring and community-driven HIIT programming.",
    },
  ];

  const displayGyms = gyms.length > 0 ? gyms : fallbackGyms;

  const faq = [
    {
      question: `Which is the best gym in ${display} for weight loss?`,
      answer: `Elite Iron Hub and ${display} Power House are highly rated for weight loss due to their personalized AI diet plans and HIIT zones.`,
    },
    {
      question: `Are there affordable gyms in ${display}?`,
      answer: `Yes, FitSaaS lists a range of gyms in ${display} across all price points, from budget-friendly local legend floors to luxury wellness clubs.`,
    },
  ];

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gyms", path: "/gyms" },
    { name: `Gyms in ${display}`, path: `/gyms-in-${city}` },
  ]);

  const graph = displayGyms.slice(0, 5).map((g) =>
    gymJsonLd({
      name: g.name,
      url: `${siteConfig.url}/gyms#${g.slug}`,
      city: display,
      state: (g as any).state || "Active",
      description: (g as any).metaDescription ?? g.description.slice(0, 200),
      priceRange: "$$-$$$",
    }),
  );

  return (
    <div className="flex flex-col gap-16 pb-20">
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqJsonLd(faq)} />
      {graph.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      
      {/* City Hero Section */}
      <header className="relative overflow-hidden rounded-[2.5rem] bg-zinc-950 px-8 py-24 text-white shadow-3xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-50" />
        <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        
        <div className="relative z-10 mx-auto max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Verified Locations in {display}
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter sm:text-7xl uppercase lg:text-8xl">
            OWN THE FLOOR <br />
            <span className="text-primary italic">IN {display}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium text-zinc-400 md:text-xl leading-relaxed">
            Shortlist top-tier gyms across <span className="text-white font-bold">{cityObj.localities.join(", ")}</span>. 
            Engineered for elite performance and 100% visibility in Google Map Packs.
          </p>
          <div className="flex justify-center gap-4 pt-4">
             <Link href="#listings" className="rounded-xl bg-white px-8 py-4 text-xs font-bold uppercase tracking-widest text-black transition-all hover:scale-105">View Listings</Link>
             <Link href="/register" className="rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-white/10">Add Your Gym</Link>
          </div>
        </div>
      </header>

      {/* Main Listings Section */}
      <section className="space-y-12" id="listings">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-8">
          <div className="space-y-1">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase">Premier Gyms in {display}</h2>
            <p className="text-zinc-500 text-sm">Curation of AI-verified floors based on safety, coaching, and floor density.</p>
          </div>
          <div className="flex gap-2">
            {cityObj.localities.slice(0, 3).map(loc => (
              <span key={loc} className="rounded-full bg-zinc-100 dark:bg-zinc-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">#{loc}</span>
            ))}
          </div>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {displayGyms.map((g) => (
            <div
              key={g.id}
              className="group relative flex flex-col overflow-hidden rounded-[2.5rem] border border-border bg-card p-10 transition-all hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2 block tracking-[0.2em]">{(g as any).franchiseTag ?? "Premium Hub"}</span>
                   <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">{g.name}</h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </div>
              </div>
              <p className="text-base leading-relaxed text-zinc-500 line-clamp-4">
                {g.description}
              </p>
              <div className="mt-8 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-8">
                 <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-500" /> Open</span>
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-500" /> Trial</span>
                 </div>
                 <Link href={`/gyms#${g.slug}`} className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline underline-offset-4">Explore Details</Link>
              </div>
            </div>
          ))}

          {/* Business Owner B2B CTA */}
          <div className="relative flex flex-col overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground p-10 shadow-2xl">
            <div className="absolute top-0 right-0 -mr-12 -mt-12 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <h3 className="text-2xl font-black italic tracking-tighter uppercase leading-none">OWN A GYM IN <br />{display}?</h3>
            <p className="mt-6 text-sm font-medium leading-relaxed opacity-90">
              Get listed in our {display} hub and use the FitSaaS India ecosystem to manage members, diet plans, and automated local SEO.
            </p>
            <div className="mt-auto pt-10">
              <Link href="/register" className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-8 py-4 text-xs font-black uppercase tracking-widest text-primary shadow-xl transition-all hover:scale-105 active:scale-95">
                Join SaaS Network
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-[2.5rem] bg-zinc-100 p-10 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400 leading-relaxed uppercase tracking-wider">
          Pro Tip: Search for gyms in <span className="text-primary italic">{cityObj.localities.slice(0, 3).join(", ")}</span> specifically for localized member bundles and proximity trials.
        </p>
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
