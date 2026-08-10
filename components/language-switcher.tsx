"use client";

import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import { useEffect, useState } from "react";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "hin", label: "Hinglish" },
];

export function LanguageSwitcher({ currentLang }: { currentLang: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // e.g. pathname might be "/hi/dashboard" or "/en"
  const changeLanguage = (newLang: string) => {
    setIsOpen(false);
    
    // Cookie is set by middleware, but we manually trigger route reload
    document.cookie = `NEXT_LOCALE=${newLang}; path=/; max-age=31536000`;
    
    // Replace the current language code in the URL
    if (!pathname) return;
    const pathParts = pathname.split('/');
    if (pathParts[1] === 'en' || pathParts[1] === 'hi' || pathParts[1] === 'hin') {
      pathParts[1] = newLang;
    } else {
      // In case it's missing (shouldn't happen with our middleware)
      pathParts.splice(1, 0, newLang);
    }
    
    const newPath = pathParts.join('/') || '/';
    router.push(newPath);
    router.refresh();
  };

  const activeLangLabel = languages.find((l) => l.code === currentLang)?.label || "English";

  return (
    <div className="relative group ml-1">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
      >
        <Globe className="h-4 w-4 text-primary" />
        <span className="hidden sm:inline-block">{activeLangLabel}</span>
        <ChevronDown className="h-3 w-3" />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-32 flex-col rounded-md border border-border bg-background p-1 shadow-md flex z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground text-left ${currentLang === lang.code ? 'bg-accent/50 text-foreground font-semibold' : 'text-zinc-500'}`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
