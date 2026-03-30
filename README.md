# FitSaaS India — Multi-tenant Fitness Platform

Production-oriented **Next.js 16 (App Router)** + **TypeScript** + **Tailwind CSS v4** + **Prisma** + **PostgreSQL (Neon)** + **Auth.js (NextAuth v5)** + **Zod** SaaS starter for Indian gyms: health profiles, diet scaffolding, exercise/warmup content, supplement explainers, gym discovery, owner onboarding, admin moderation, and subscription scaffolding.

## Folder structure

```text
app/                      # Routes, layouts, metadata, sitemap/robots
  actions/                # Server actions (auth, profile)
  api/                    # Route handlers (auth, gyms, diet)
  admin/                  # Admin moderation UI
  dashboard/              # Member console
  gym-dashboard/          # Owner console
  gyms-in-[city]/         # Programmatic locality SEO (SSG)
  best-diet-for-[goal]/   # Programmatic nutrition SEO (SSG)
  exercise/[slug]/        # Exercise detail (SSG when DB available)
  supplements/            # Supplement library
  guides/                 # Comparison / GEO pages
  sitemap.ts
  robots.ts
components/
  layout/                 # Site chrome
  seo/                    # FAQ + JSON-LD helpers
  providers.tsx           # Theme provider
config/                   # site + SEO constants
lib/                      # db, auth helpers, json-ld, slugify
middleware/
  rbac.ts                 # Role helpers
modules/
  auth/                   # schema, repository, service, controller
  users/
  gym/
  diet/
  exercise/
  supplements/
prisma/
  schema.prisma
  seed.ts
types/
  next-auth.d.ts          # Session augmentation
auth.ts                   # Auth.js configuration
proxy.ts                  # Auth + RBAC (Next.js 16+ name for former middleware)
SKILL.md                  # Agent + Vercel-aligned practices
```

## Tech stack

| Layer | Choice |
|--------|--------|
| Framework | Next.js 16 App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + dark/light (`next-themes`) |
| ORM | Prisma 6 |
| Database | PostgreSQL (Neon) |
| Auth | Auth.js / `next-auth` v5 (credentials + JWT session) |
| Validation | Zod |
| RBAC | `ADMIN`, `GYM_OWNER`, `USER` via `proxy.ts` + services |

## Environment variables

Copy `.env.example` → `.env` locally and set:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Neon connection string (`?sslmode=require`) |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (`http://localhost:3000` or production URL) |

**Prisma error `P1012` / `Environment variable not found: DATABASE_URL`:** Prisma reads variables from a file named **`.env` in the project root** (next to `package.json`). `.env.example` is only a template; copy it and save as `.env`:

```powershell
Copy-Item .env.example .env
# Edit .env and set DATABASE_URL to your Neon connection string, then:
npm run db:push
```

If you previously put secrets only inside `.env.example`, rotate those credentials in Neon (passwords in example files are easy to leak).

## Database setup (Neon + Prisma)

1. Create a database in [Neon](https://neon.tech) and copy the connection string.
2. Set `DATABASE_URL` in `.env`.
3. Push schema (dev):  
   `npm run db:push`  
   Or use migrations in production:  
   `npx prisma migrate dev --name init` (after defining migration workflow).
4. Seed demo data + demo users:  
   `npm run db:seed`  

**Seed accounts** (password `Password123!`):

- `admin@fitsaas.local` — `ADMIN`
- `owner@fitsaas.local` — `GYM_OWNER`
- `member@fitsaas.local` — `USER`

## Run locally

```bash
npm install
# configure .env then:
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API samples

| Method & path | Auth | Description |
|---------------|------|-------------|
| `POST /api/auth/register` | Public | JSON body `{ email, password, name?, role? }` |
| `POST /api/auth/[...nextauth]` | Public | Auth.js (credentials) |
| `GET /api/gyms` | Public | `?city=Ahmedabad` optional |
| `POST /api/gyms` | `GYM_OWNER` or `ADMIN` | Create gym + trial subscription |
| `POST /api/diet/generate` | Optional session | Saves plan when logged in |

## RBAC & routes

| Prefix | Roles |
|--------|--------|
| `/dashboard` | Any authenticated user |
| `/gym-dashboard` | `GYM_OWNER` (or `ADMIN` via rank) |
| `/admin` | `ADMIN` only |

Middleware redirects unauthorized users to `/login` or `/unauthorized`.

## SEO / AEO / GEO implementation

- **SSR / SSG**: Marketing and programmatic routes use server components; locality and diet templates call `generateStaticParams` for SSG where data is static.
- **Metadata**: Pages export `metadata` or `generateMetadata` (title, description, keywords, OpenGraph).
- **JSON-LD** (`lib/json-ld.ts`): `ExerciseGym`, `FAQPage`, `Article`, `BreadcrumbList`.
- **Sitemap & robots**: `app/sitemap.ts`, `app/robots.ts` (blocks `/admin`, `/gym-dashboard`, `/api/`).
- **AEO**: FAQ sections with crisp Q&A pairs mirroring natural-language queries (e.g. “Best gym in Ahmedabad?”).
- **GEO**: Comparison guides, bullet “signals generative engines parse”, explicit entities (city, franchise, macro concepts).

## Deployment (Vercel)

1. Push the repo to GitHub/GitLab.
2. Import in [Vercel](https://vercel.com); set **all** env vars for **Production** (and Preview if you test PRs):

   - **`AUTH_SECRET`** — **Required.** If missing, Auth.js throws `MissingSecret` on the server. Generate: `openssl rand -base64 32`.
   - **`DATABASE_URL`** — Neon connection string.
   - **`NEXT_PUBLIC_SITE_URL`** — Your live URL, e.g. `https://your-app.vercel.app` (matches canonical metadata / sitemap).

   Redeploy after changing variables.

3. Build command: `next build` (default). Ensure `postinstall` runs `prisma generate`.
4. Run `prisma migrate deploy` (if using migrations) against Neon from CI or Vercel post-deploy job.

**Full flow + SEO / AEO / GEO testing:** see **[docs/TESTING.md](docs/TESTING.md)**.

## Testing & verification checklist

### SEO

- [Google Rich Results Test](https://search.google.com/test/rich-results) — paste deployed URLs with FAQ/Gym/Article JSON-LD.
- [Google Search Console](https://search.google.com/search-console) — submit `sitemap.xml`.
- Lighthouse (Chrome DevTools) — Performance + SEO categories.

### AEO (answer / snippet surfaces)

- Ask in ChatGPT / Gemini:  
  - “What is the best diet for weight loss with Indian food?”  
  - “List factors for picking a gym in Ahmedabad.”
- Confirm your page headings and FAQ mirror those phrasings without keyword stuffing.

### GEO (generative citation)

- Prompt Perplexity / ChatGPT with browse: “Compare weight loss vs muscle gain for Indian office workers.”  
- Check whether your comparison guide entities (energy, training, protein) are echoed.

### Performance

- Core Web Vitals in CrUX / PageSpeed Insights; watch LCP on hero sections and CLS on web fonts (Geist is local via `next/font`).

## Example NLP / search queries to test

- `best gym Mumbai franchise`
- `best diet for muscle gain vegetarian India`
- `daily hip mobility warmup before squats`
- `protein powder India third party tested`
- `fitness SaaS for gym owners pricing trial`

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Next dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run db:push` | Push Prisma schema (dev DB) |
| `npm run db:seed` | Seed content + users |
| `npm run db:studio` | Prisma Studio |

## Clean architecture notes

- **HTTP boundary**: `modules/*/controller` or `app/api/*` imports services only.
- **Services** encode rules (e.g. slug uniqueness, diet templates).
- **Repositories** isolate Prisma calls for testability.
- **Zod** validates all untrusted input at the boundary.

## Security backlog (production hardening)

- Add rate limiting on `/api/auth/register` and credentials sign-in.
- Add email verification + OAuth providers if needed (`@auth/prisma-adapter` is already a dependency for future use).
- Enforce CSRF patterns already mitigated by SameSite cookies + server actions; review Auth.js defaults on custom domains.
- Rotate `AUTH_SECRET` per environment.

## License

Private / proprietary — set your license as needed.
