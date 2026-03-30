# Testing guide: app flow, SEO, AEO & GEO

This doc explains **where** to test, **how** to run the full product flow, and **sample prompts** for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO).  
Use your **stable production URL** on Vercel (e.g. `https://your-app.vercel.app`) after env vars are set.

---

## 1. Fix `MissingSecret` on Vercel (Auth.js)

**Error:** `[auth][error] MissingSecret: Please define a secret`

**Cause:** `AUTH_SECRET` is not set in the Vercel deployment environment.

**Fix:**

1. Open [Vercel Dashboard](https://vercel.com) → your project → **Settings** → **Environment Variables**.
2. Add:

   | Name | Value | Environments |
   |------|--------|----------------|
   | `AUTH_SECRET` | Output of `openssl rand -base64 32` (or any long random string) | Production, Preview, Development |
   | `DATABASE_URL` | Neon connection string (`?sslmode=require`) | All |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-deployment.vercel.app` (no trailing slash) | All |

3. **Redeploy** (Deployments → … → Redeploy) so the new variables apply.

**Optional:** You can set `NEXTAUTH_SECRET` to the **same value** as `AUTH_SECRET`; the app reads `AUTH_SECRET` first, then `NEXTAUTH_SECRET`.

---

## 2. End-to-end product flow (manual)

Run these on your **deployed** or **local** URL after DB is migrated and seeded (`npm run db:push` + `npm run db:seed`).

| Step | Where | What to do |
|------|--------|------------|
| 1 | `/` | Home loads; theme toggle works; links to SEO pages work. |
| 2 | `/register` | Create a **Member** (`USER`) account. |
| 3 | `/login` | Sign in with seeded or new user. |
| 4 | `/dashboard` | Save health profile; run **Diet plan generator** (calls `/api/diet/generate`). |
| 5 | `/register` | Create a **Gym owner** account (or use seed `owner@fitsaas.local` / `Password123!`). |
| 6 | `/gym-dashboard` | Create a gym via form (POST `/api/gyms`). |
| 7 | `/admin` | As **admin** (`admin@fitsaas.local` / `Password123!`), approve pending gyms. |
| 8 | `/gyms` | See approved listings after step 7. |
| 9 | `/gyms-in-ahmedabad` (or city slug) | Locality SEO page + JSON-LD in page source. |
| 10 | `/best-diet-for-weight-loss` | Diet intent SEO + FAQ JSON-LD. |
| 11 | `/exercise/goblet-squat-foundation` | Exercise detail (after seed). |
| 12 | `/supplements` → article | Supplement guide if seeded. |
| 13 | Sign out | Header form posts to server action. |

**API checks (optional):**

- `GET /api/gyms` — list gyms.  
- `GET /api/gyms?city=Ahmedabad` — filter by city.  
- `POST /api/auth/register` — JSON body with `email`, `password`, `role`.

---

## 3. SEO testing (where & how)

| Goal | Tool | What to verify |
|------|------|------------------|
| Meta tags | Browser → View Page Source | `<title>`, `<meta name="description">`, `<link rel="canonical">` if present. |
| Structured data | [Google Rich Results Test](https://search.google.com/test/rich-results) | Paste your **public** URL; check FAQ / Article / breadcrumb where implemented. |
| Crawlability | [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) | Open `https://your-app.vercel.app/robots.txt` |
| Sitemap | `https://your-app.vercel.app/sitemap.xml` | Lists key routes. |
| Performance | Chrome Lighthouse (or [PageSpeed Insights](https://pagespeed.web.dev/)) | Performance, Accessibility, Best Practices, SEO. |

**Note:** Lighthouse covers **technical SEO** and **performance**, not full AEO/GEO coverage.

---

## 4. AEO (Answer Engine Optimization) — sample questions

Use these as **search queries** or **prompts** to AI tools; align your page **H1/H2** and **FAQ** wording with similar phrasing (no stuffing).

**English**

- What is the best diet for weight loss with Indian food habits?  
- How do I choose a gym in Ahmedabad — franchise vs independent?  
- What should a beginner squat warmup include before leg day?  
- Is protein powder necessary for vegetarians in India?  
- What does a gym SaaS platform offer for gym owners?

**Hinglish (natural voice search)**

- Indian diet me weight loss ke liye protein kaise poora karein vegetarian ho to?  
- Ahmedabad me best gym kaise choose karein?  
- Squat se pehle hip mobility warmup kyun zaroori hai?

**How to test**

1. Paste your **live page URL** into Rich Results Test for FAQ/Article eligibility.  
2. In ChatGPT / Gemini: *“Summarize the main points from this page: \<URL\>”* (if browsing works).  
3. If URL blocks: copy **H1 + first FAQ block** into the prompt and check if answers match your **structured Q&A**.

---

## 5. GEO (Generative Engine Optimization) — sample prompts

**Goal:** Clear **entities** (city, gym, diet goal, product name), **comparisons**, and **bullet “signals”** so AI summaries can cite your content.

**Prompts**

- Compare weight loss vs muscle gain for Indian office workers — time, protein, training focus.  
- List entities: what features does FitSaaS India (or your product name) offer for gyms and members?  
- Explain the trade-offs between franchise gyms and independent studios for city discovery pages.  
- In one short paragraph, what is a “diet plan generator” and how does diet preference (veg / non-veg / vegan) change the output?

**How to test**

1. Open `/guides/weight-loss-vs-muscle-gain` and `/best-diet-for-*` on production.  
2. Ask the model to **compare** or **list entities**; check if the **same structure** (headings, bullets, table) appears in your page.  
3. Iterate copy: clearer H2, definition-first paragraphs, internal links between related pages.

---

## 6. Vercel preview vs production URL

- **Production** (`*.vercel.app` main deployment): stable URL for bookmarks, Search Console, and repeatable tests.  
- **Preview** deployments: URL changes per branch/PR; fine for QA; **set the same env vars** for Preview if you test auth there.

Always set **`NEXT_PUBLIC_SITE_URL`** to the URL you actually use (including `https://`), so metadata and sitemap stay consistent.

---

## 7. Quick checklist before calling “done”

- [ ] `AUTH_SECRET` set on Vercel + redeployed  
- [ ] `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL` set  
- [ ] Seed run against production DB (or migrate + seed once)  
- [ ] Login, dashboard, gym create, admin approve, public gym pages  
- [ ] Rich Results Test on 2–3 key URLs  
- [ ] Lighthouse once on home + one programmatic page  
- [ ] AEO/GEO prompts tried with your live URLs or pasted content

---

## Related files in this repo

- Auth: `auth.ts`, `app/api/auth/[...nextauth]/route.ts`  
- Proxy (RBAC): `proxy.ts`  
- SEO JSON-LD: `lib/json-ld.ts`, `components/seo/json-ld.tsx`  
- Sitemap / robots: `app/sitemap.ts`, `app/robots.ts`  

For setup details, see **[README.md](../README.md)**.
