"use client";

import { useState } from "react";
import { GymCard } from "./gym-card";
import { SEO_CITIES } from "@/config/seo-routes";

interface Gym {
  id: string;
  name: string;
  description: string;
  city: string;
  slug: string;
  franchiseTag?: string | null;
}

interface GymTabsProps {
  gyms: Gym[];
}

export function GymTabs({ gyms }: GymTabsProps) {
  const [activeCity, setActiveCity] = useState("all");

  const filteredGyms = activeCity === "all" 
    ? gyms 
    : gyms.filter(g => g.city.toLowerCase() === activeCity.toLowerCase());

  return (
    <div className="space-y-12">
      {/* City Filters */}
      <div className="flex flex-wrap gap-3 overflow-x-auto pb-4 no-scrollbar" role="tablist" aria-label="Filter gyms by city">
        <button
          role="tab"
          aria-selected={activeCity === "all"}
          onClick={() => setActiveCity("all")}
          className={`shrink-0 rounded-2xl px-6 py-2.5 text-xs font-black uppercase tracking-widest transition-all border ${
            activeCity === "all"
              ? "bg-primary text-primary-foreground border-primary shadow-xl scale-105"
              : "bg-white/5 text-zinc-400 border-white/5 hover:border-white/10 hover:text-zinc-300"
          }`}
        >
          All Locations
        </button>
        {SEO_CITIES.map((city) => (
          <button
            key={city.slug}
            role="tab"
            aria-selected={activeCity === city.name}
            onClick={() => setActiveCity(city.name)}
            className={`shrink-0 rounded-2xl px-6 py-2.5 text-xs font-black uppercase tracking-widest transition-all border ${
              activeCity === city.name
                ? "bg-primary text-primary-foreground border-primary shadow-xl scale-105"
                : "bg-white/5 text-zinc-400 border-white/5 hover:border-white/10 hover:text-zinc-300"
            }`}
          >
            {city.name}
          </button>
        ))}
      </div>

      {/* Gym Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredGyms.length > 0 ? (
          filteredGyms.map((gym) => (
            <div key={gym.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <GymCard gym={gym} />
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 rounded-[2.5rem] border border-dashed border-white/10 bg-white/5 opacity-50">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 text-zinc-500"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/><path d="M12 7v10"/><path d="M8 12h8"/></svg>
            <p className="font-bold uppercase tracking-[0.2em] text-zinc-500 text-xs">No gyms found in {activeCity}</p>
          </div>
        )}
      </div>
    </div>
  );
}
