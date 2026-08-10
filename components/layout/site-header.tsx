import Link from "next/link";
import { auth } from "@/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserAccountNav } from "./user-account-nav";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/lib/dictionary";
import { Button } from "@/components/ui/button";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export async function SiteHeader({ lang }: { lang: string }) {
  const session = await auth();
  const dict = await getDictionary(lang);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md dark:bg-zinc-900/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group transition-all" aria-label="FitSaaS Home">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14.4 14.4 9.6 9.6" />
                <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.767-2.828-2.828 1.767-1.767a2 2 0 1 1-2.828-2.829" />
                <path d="m21.5 21.5-1.5-1.5" />
                <path d="M3.9 3.9 2.5 2.5" />
                <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767-2.828-2.829-1.768 1.768a2 2 0 1 1-2.828-2.829" />
              </svg>
              <div className="absolute -inset-0.5 rounded-xl bg-primary blur opacity-20 group-hover:opacity-40 transition-opacity" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              FitSaaS<span className="text-primary tracking-tighter">.in</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <div className="relative group">
              <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                {dict.navigation.explore} <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full mt-1 hidden w-40 flex-col rounded-md border border-border bg-background p-1 shadow-md group-hover:flex opacity-0 group-hover:opacity-100 transition-opacity">
                <Link href={`/${lang}/gyms`} className="relative flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                  {dict.navigation.gyms}
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                {dict.navigation.community} <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full mt-1 hidden w-40 flex-col rounded-md border border-border bg-background p-1 shadow-md group-hover:flex opacity-0 group-hover:opacity-100 transition-opacity">
                <Link href={`/${lang}/gallery`} className="relative flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                  {dict.navigation.gallery}
                </Link>
                <Link href={`/${lang}/blog`} className="relative flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                  {dict.navigation.blog}
                </Link>
              </div>
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-4">


          <div className="flex items-center gap-3 pl-2 border-l border-border">
            <LanguageSwitcher currentLang={lang} />
            <ThemeToggle />
            {session?.user ? (
              <UserAccountNav user={session.user} />
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href={`/${lang}/login`}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:text-foreground hover:bg-accent transition-all dark:text-zinc-400"
                >
                  {dict.navigation.login}
                </Link>
                <Link
                  href={`/${lang}/register`}
                  className="relative group rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-md hover:shadow-lg transition-all"
                >
                  {dict.navigation.getStarted}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

