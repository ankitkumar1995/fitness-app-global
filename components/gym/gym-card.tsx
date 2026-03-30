import Link from "next/link";
import { slugify } from "@/lib/slug";

interface GymCardProps {
  gym: {
    id: string;
    name: string;
    description: string;
    city: string;
    slug: string;
    franchiseTag?: string | null;
  };
}

export function GymCard({ gym }: GymCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/50 p-6 transition-all hover:-translate-y-2 hover:bg-zinc-900 hover:shadow-3xl">
      {/* Decorative Glow */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-[60px] transition-all group-hover:bg-primary/20" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <Link 
            href={`/gyms-in-${slugify(gym.city)}`} 
            className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-zinc-500 border border-white/5 hover:border-primary/30 transition-colors"
          >
            {gym.city}
          </Link>
          {gym.franchiseTag && (
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider italic">
              {gym.franchiseTag}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold tracking-tight text-white mb-3">
          <Link href={`/gyms/${gym.slug}`} className="hover:text-primary transition-colors">
            {gym.name}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-zinc-400 line-clamp-3 mb-6">
          {gym.description}
        </p>

        <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
          <div className="flex gap-1" aria-hidden="true">
             {[1,2,3,4,5].map(i => (
               <svg key={i} className="h-3 w-3 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
             ))}
          </div>
          <Link
            href={`/gyms/${gym.slug}`}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-300 group-hover:text-primary transition-colors"
            aria-label={`View details for ${gym.name}`}
          >
            Details <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
