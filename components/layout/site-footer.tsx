import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-zinc-50 dark:bg-zinc-950/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="FitSaaS Home">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.767-2.828-2.828 1.767-1.767a2 2 0 1 1-2.828-2.829"/><path d="m21.5 21.5-1.5-1.5"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767-2.828-2.829-1.768 1.768a2 2 0 1 1-2.828-2.829"/></svg>
              </div>
              <span className="text-lg font-bold tracking-tight">FitSaaS<span className="text-primary">.in</span></span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground mb-8">
              India's premier multi-tenant fitness platform for gym owners and enthusiasts. 
              Engineering peak performance with SSR-first architecture and AI-ready semantics.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Follow us on X (Twitter)" className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-zinc-400 hover:bg-primary hover:text-primary-foreground transition-all">
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" aria-label="Follow us on Instagram" className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-zinc-400 hover:bg-primary hover:text-primary-foreground transition-all">
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="Connect with us on LinkedIn" className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-zinc-400 hover:bg-primary hover:text-primary-foreground transition-all">
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/gyms" className="text-muted-foreground hover:text-primary transition-colors">Find Gyms</Link></li>
              <li><Link href="/supplements" className="text-muted-foreground hover:text-primary transition-colors">Supplements</Link></li>
              <li><Link href="/guides" className="text-muted-foreground hover:text-primary transition-colors">Fitness Guides</Link></li>
              <li><Link href="/best-diet-for-weight-loss" className="text-muted-foreground hover:text-primary transition-colors">Diet Plans</Link></li>
              <li><Link href="/sitemap" className="text-muted-foreground hover:text-primary transition-colors">Sitemap</Link></li>
            </ul>
          </div>

          {/* Business Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Partnership</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/register" className="text-muted-foreground hover:text-primary transition-colors">List Your Gym</Link></li>
              <li><Link href="/gym-dashboard" className="text-muted-foreground hover:text-primary transition-colors">Gym Console</Link></li>
              <li><Link href="/admin" className="text-muted-foreground hover:text-primary transition-colors">Admin Login</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Franchise Program</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Contact Us</h4>
            <address className="not-italic">
              <ul className="space-y-4 text-sm text-zinc-400">
                <li className="flex items-start gap-3">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 flex-shrink-0 text-primary"><path d="M20 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>HSR Layout, Sector 6, <br />Bengaluru, KA 560102</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-primary"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>hello@fitsaas.in</span>
                </li>
                <li className="flex items-center gap-3 font-medium text-foreground">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
                  Live: All Systems Normal
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Designed & Developed for India's Fitness Ecosystem.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
