import Link from "next/link";
import { auth } from "@/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserAccountNav } from "./user-account-nav";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export async function SiteHeader() {
  const session = await auth();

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
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-accent hover:text-foreground transition-all outline-none dark:text-zinc-400">
                Explore <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/programs/fat-to-fit" className="font-bold text-primary">100-Day Fat to Fit</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/gyms">Gyms</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/supplements">Supplements</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/programs">Programs</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-accent hover:text-foreground transition-all outline-none dark:text-zinc-400">
                Community <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/gallery">Gallery</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/blog">Blog</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/reviews">Reviews</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-accent hover:text-foreground transition-all outline-none dark:text-zinc-400">
                Wellness <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/ayurveda" className="font-bold text-primary">Ayurveda</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/tools">Tools</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/ai-coach"
            className="hidden sm:flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="h-4 w-4 fill-white" />
            AI Coach
          </Link>

          <div className="flex items-center gap-3 pl-2 border-l border-border">
            <ThemeToggle />
            {session?.user ? (
              <UserAccountNav user={session.user} />
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:text-foreground hover:bg-accent transition-all dark:text-zinc-400"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="relative group rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-md hover:shadow-lg transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

