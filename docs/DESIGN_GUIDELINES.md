# richardalmonte.me — Design Guidelines (v1 redesign)

Source of truth for the builder agent (OpenCode / Hermes). Read it fully before writing code.
Decisions marked **[Architect's call]** may be revisited with Richard; everything else is decided.
Anything marked **TODO(Richard)** is content only Richard can provide: use the placeholder shown and list it in the PR.

---

## 1. Intent

The site has been the default Astro portfolio template for years (fake projects "Duvet Genius", "Bloom Box",
fake press "Mentions", "Designed & Developed in Portland", © 2023). It now receives traffic from Richard's
link-in-bio page (`trckl.eu/page/richardalmonte`, theme *Midnight Indigo*) and must match it.

**The one feeling we want:** a visitor lands and thinks *"wow, this person is good — if they built this,
they can build what I need."* Every section exists to turn a shipped project into that conclusion.

### Audience (in priority order)
1. **Potential clients and curious visitors** (from Instagram, LinkedIn, word of mouth): founders, small
   businesses, people who met Richard in person. They need to understand in ~5 seconds what he builds and
   in ~30 seconds believe he can build it for them.
2. **Recruiters** (secondary, not the target): must still conclude "this is a strong senior engineer" —
   served by the About/Experience section, never by the hero.

### Goals
- Show real, live products as proof, with an explicit "what this means for you" line on each.
- Make contacting Richard one click from anywhere.
- The site itself is proof of craft: instant load, flawless details, no tracking.

### Non-goals (v1)
- No blog, no CMS, no newsletter, no i18n (English only), no light theme, no contact form backend.
- No services price list.

### Anti-goals (failure even if it "works")
- Template feel: generic gradients, stock photos, emoji bullets, lorem ipsum, fake logos or fake testimonials.
- Any invented fact. If a number or claim isn't in this doc, use a `TODO(Richard)` placeholder.
- Third-party requests (Google Fonts, analytics, CDNs, embeds). The positioning is *privacy-first, built in Europe*;
  the site must practise it.
- Presenting LEAM Systems as Richard's company. It is a collaboration.

---

## 2. Positioning & copy

Use this copy verbatim unless it breaks layout; tone is confident, concrete, short sentences, no buzzwords.

- **Name:** Richard Almonte
- **Headline (H1):** `I build software products end to end — from first idea to production.`
- **Subheadline:** `Software engineer & founder based in Italy. Privacy-first SaaS, e-commerce and 3D product experiences — designed, built and hosted in Europe.`
- **Primary CTA:** `See my work` (scrolls to #work) · **Secondary CTA:** `Get in touch` (scrolls to #contact)
- **Proof strip under hero** (3 items, small): `5 products built` · `EU-hosted, GDPR by design` · `TODO(Richard): years of experience, e.g. "10+ years in software"`
  — numbers must be confirmed by Richard; keep the strip if unconfirmed but render the TODO text in the PR checklist.

Bio-page bio (for consistency, do not put on site verbatim): `Software engineer & founder. Building privacy-first SaaS & tech in Europe.`

---

## 3. Information architecture

```
/                     Home (single long page, sections below)
/work/<slug>/         One case study per own project (5 pages; LEAM links out)
/404                  Custom 404 in the same style
```
Remove: current `/about`, `/work` index (replaced by #work section; keep `/work/` as a redirect to `/#work`),
`src.BCK/`, all template projects, "Mentions", Twitter and Twitch links, the Portland footer line.

### Home sections (in order)
1. **Nav** — wordmark "Richard Almonte" left; right: `Work` `Services` `About` `Contact` anchors. Sticky, translucent, compact.
2. **Hero** — copy from §2, portrait photo (TODO(Richard): new photo, square, ≥ 800px; temporarily use initials avatar "RA" as in the bio page), two CTAs, proof strip.
3. **Selected work** (`#work`) — project cards (see §4). Layout: trckl.eu as a full-width **featured** card; then
   Almonte Originals + Rendrixa as a **linked pair** (visually connected, caption "The brand and the 3D engine behind it");
   then Dugout and Diamond Scribe as two cards; then a small "Collaborations" row with LEAM Systems.
4. **What I can build for you** (`#services`) — 3 capability blocks, each derived from proof and linking to it:
   - `SaaS & web apps` — "Subscriptions, dashboards, analytics, APIs — production-ready and EU-hosted." → proof: trckl.eu
   - `E-commerce & 3D configurators` — "Premium storefronts and real-time 3D product configurators." → proof: Almonte Originals, Rendrixa
   - `Custom management tools` — "Apps tailored to how your team or club actually works — roles, offline use, mobile-first." → proof: Dugout, Diamond Scribe
5. **How I work** — 3 short principles in a row: `Privacy-first` (EU hosting, no cookies unless needed, GDPR by design) ·
   `Shipped, not slides` (live products, CI/CD, staging before production) · `End to end` (product, design, code, infrastructure).
6. **About** (`#about`) — 2 short paragraphs (TODO(Richard): career summary — draft placeholder: "Senior software engineer with a background in .NET and cloud-native systems. Alongside my day job I design and ship my own products."), compact stack list grouped as Backend (.NET, C#, Node/Bun, Hono, PostgreSQL, Redis) / Frontend (TypeScript, React, Astro, Next.js, Three.js) / Infra (Docker, Kubernetes, CI/CD, Cloudflare, Oracle Cloud). Optional `Download CV` link only if Richard provides a PDF.
7. **Contact** (`#contact`) — headline `Have something in mind? Let's talk.`, big email link (TODO(Richard): address; must be a `mailto:`, not Cloudflare-obfuscated JS), LinkedIn (TODO(Richard): URL), GitHub (`https://github.com/richardalmonte`). No form.
8. **Footer** — `© <current year> Richard Almonte · Built with Astro · Hosted without trackers`, plus the same three links.

---

## 4. Projects (content model)

Store projects as an Astro **content collection** (`src/content/projects/*.md`) with this frontmatter schema (zod):

```ts
{
  title: string;            // "trckl.eu"
  slug: string;
  tagline: string;          // one line, what it is
  proves: string;           // one line, "what this means for you"
  ownership: "own" | "collaboration";
  status: "live" | "beta" | "in-development";
  url?: string;             // live link
  stack: string[];
  order: number;
  featured?: boolean;
  pairWith?: string;        // slug of linked project
  accent?: string;          // project brand color, used only for small details on its card/case study
  cover: string;            // screenshot path in src/assets/projects/
}
```

Initial content (facts below are confirmed; anything else is TODO(Richard)):

| Slug | Title | Tagline | Proves | Ownership | Status |
|---|---|---|---|---|---|
| trckl | trckl.eu | EU-sovereign, cookieless link analytics and bio pages. | I can build and run your SaaS — billing, analytics, APIs, GDPR, CI/CD. | own | live |
| almonte-originals | Almonte Originals | Premium baseball gloves, configured online. (TODO(Richard): confirm wording) | I can build your premium storefront and product configurator. | own | live (TODO(Richard): confirm) |
| rendrixa | Rendrixa | The real-time 3D engine behind the Almonte Originals glove configurator. | I can give your products an interactive 3D configurator. | own | live (TODO(Richard): confirm) |
| dugout | Dugout | Attendance and roster app for sports teams and their staff. | I can build the management tool your team or club actually needs. | own | beta (TODO(Richard): confirm) |
| diamond-scribe | Diamond Scribe | Offline-first digital baseball scorekeeping following official FIBS rules. | I can turn complex domain rules into reliable software. | own | in-development |
| leam-systems | LEAM Systems | TODO(Richard): one line on what LEAM does and Richard's role. | — (collaboration, no "proves" line) | collaboration | live |

Known facts usable in case studies (do not add others):
- **trckl.eu:** Bun + Hono + PostgreSQL + Redis; plans Free / Pro / Agency via Polar; EU-hosted; cookieless; staging → E2E gate → production pipeline; bio pages with QR codes; landing in EN and DE.
- **Almonte Originals + Rendrixa:** custom 3D configurator for gloves; configuration produces a request/quote handled through an Odoo backend; Rendrixa is Richard's own engine (formerly named visi3d).
- **Dugout:** .NET 10 Minimal API + React/TypeScript PWA; roles owner/admin/coach with granular permissions; Docker deploy behind Cloudflare Tunnel; EU services (Brevo, Sentry EU).
- **Diamond Scribe:** event-sourced scoring engine in TypeScript with an extensive test suite; local-first (IndexedDB) with sync; Next.js API + Drizzle + PostgreSQL; generates official PDF scoresheets.

Outbound links to projects carry `?utm_source=richardalmonte.me&utm_medium=referral&utm_campaign=portfolio`.

### Project card
Cover screenshot (16:10, rounded, subtle border), title, tagline, the `proves` line styled as the highlight
(accent color, preceded by "→"), status badge (`Live` green dot / `Beta` amber / `In development` slate),
ownership badge only for collaborations, stack as small mono chips (max 4 on cards), whole card clickable to the case study,
separate small "Visit ↗" link to the live site.

### Case study page template (`/work/<slug>/`)
1. Back link · title · tagline · badges · `Visit live ↗` button
2. Large cover
3. **The problem** (2–3 sentences) · **What I built** (3–5 bullets) · **What this means for you** (the `proves` line, expanded to 2 sentences)
4. Highlights: 3 stat/feature tiles (only confirmed facts)
5. Stack chips · gallery (2–4 screenshots, TODO(Richard))
6. "Next project →" link and the Contact block from home

Case study body text is written by the builder from the facts above, then reviewed by Richard. Keep each page under ~300 words.

---

## 5. Visual design system

Derived from the bio page theme *Midnight Indigo* so both feel like one identity. **Dark-only for v1 [Architect's call].**

### Color tokens (CSS custom properties on `:root`)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#050814` | page background |
| `--bg-glow` | `radial-gradient(circle at 50% 0%, #1e1b4b 0%, #090d1e 55%, #050814 100%)` | hero background only |
| `--surface` | `rgba(15, 23, 42, 0.72)` | cards |
| `--surface-hover` | `rgba(30, 41, 59, 0.85)` | card hover |
| `--border` | `rgba(99, 102, 241, 0.28)` | card borders, dividers |
| `--text` | `#f8fafc` | primary text |
| `--muted` | `#94a3b8` | secondary text |
| `--accent` | `#6366f1` | buttons, links, highlights |
| `--accent-bright` | `#818cf8` | hover, `proves` line, focus ring |
| `--live` `--beta` `--dev` | `#34d399` `#fbbf24` `#64748b` | status dots |

All text must pass WCAG AA on its background (check `--muted` on `--surface`).

### Typography
- **Geist** (variable, OFL) for everything, **Geist Mono** for chips, labels, small meta. Self-host the woff2 files in `public/fonts/` with `font-display: swap` and preload the main weight. No Google Fonts.
- Scale (fluid with `clamp()`): H1 2.5→4.5rem, weight 600, tracking -0.03em, line-height 1.05; H2 1.75→2.5rem; body 1.0625rem / 1.65; small 0.875rem.
- Max text width 65ch.

### Layout & spacing
- Container max 1120px, side gutter 24px (16px on phones). Section vertical spacing 96–128px desktop, 64px mobile.
- 8px spacing grid. Radius: 16px cards, 9999px buttons/badges, 12px images.
- Mobile-first; must look intentional at 360px width with no horizontal scroll.

### Components
- **Buttons:** primary = solid `--accent`, white text, pill; secondary = transparent with `--border`, pill. Visible focus ring (2px `--accent-bright`, offset 2px).
- **Cards:** `--surface` + 1px `--border` + subtle backdrop blur; hover lifts 2px and border brightens. No heavy shadows.
- **Chips:** mono, 12px, `--border` outline.
- **Section labels:** mono, uppercase, letter-spaced, `--accent-bright`, e.g. `SELECTED WORK`.

### Motion
- Subtle only: fade/translate-in on scroll (CSS scroll-driven animations or IntersectionObserver ≤ 1KB), card hover transitions 150–200ms, View Transitions between home and case studies.
- Everything disabled under `prefers-reduced-motion: reduce`.

### Imagery
- Real product screenshots only, framed in a minimal browser/device frame. Same aspect ratio per context.
- Optimize with Astro `<Image>` (AVIF/WebP, explicit width/height).

---

## 6. Technical constraints

- **Stack:** keep the existing repo and Astro, upgrade to the current stable Astro major and Tailwind (or plain CSS with the tokens above — builder's choice, but tokens must live in one place). Zero client-side framework; ship near-zero JS.
- **Dependencies:** before adding any new package, state name, version and reason in the PR. Never re-enable install scripts (`ignore-scripts=true` stays); do not regenerate the lockfile beyond what the Astro upgrade requires; never read or commit `.npmrc`.
- **Branching:** work on a `staging` branch → verify the preview build → merge to `master` (deploys via the existing GitHub Pages workflow `.github/workflows/astro.yml`; `CNAME` must be preserved). Never create a `main` branch.
- **Code comments:** JSDoc/TSDoc for types and functions; inline comments only for non-obvious "why".
- **Frontend guidance:** before writing HTML/CSS/client JS, consult `npx -y modern-web-guidance@latest search "<query>"` for current best practices (scroll animations, view transitions, image optimization, accessibility).
- **SEO/meta:** unique `<title>` and description per page; Open Graph + Twitter card images (1200×630, one per page, can be generated at build time); JSON-LD `Person` on home with `sameAs` (GitHub, LinkedIn, trckl bio page); sitemap; `robots.txt`; canonical URLs; `lang="en"`.
- **Analytics:** none in v1 [Architect's call].

---

## 7. Acceptance criteria

- Lighthouse mobile: Performance ≥ 98, Accessibility 100, Best Practices 100, SEO 100 on `/` and one case study.
- LCP < 1.5s on simulated 4G, CLS = 0, total JS < 15KB gzipped.
- Zero third-party network requests (verify in DevTools network tab).
- Keyboard navigation through every interactive element with visible focus; skip-to-content link.
- No template remnants: grep the build output for `Duvet`, `Bloom Box`, `Portland`, `TechCrunch`, `twitch`, `twitter.com` → no matches.
- Renders correctly at 360px, 768px, 1280px, 1920px.
- Every `TODO(Richard)` is listed in the PR description as a checklist.

## 8. Clarifications [Architect's calls]

- **Covers/screenshots:** `cover` is optional in the schema. Richard supplies real screenshots (TODO(Richard)); until then a card shows a designed typographic tile (project title in Geist on a `--surface` tile with a soft glow in the project accent). Never a stock image. The build must not fail on a missing cover.
- **Redirects:** GitHub Pages has no server redirects; use Astro `redirects` (meta-refresh) for `/work/` → `/#work` and `/about/` → `/#about`. Acceptable for SEO at this scale. No host change.
- **Staging verification:** no preview deployment. "Verify" means on the `staging` branch: `astro build` + `astro preview` locally, Lighthouse and the §7 checks pass, then merge to `master`. Canonical/OG/sitemap always use `https://richardalmonte.me`.
- **LEAM Systems:** no case study page; the Collaborations row links out only. So there are **5** case studies, and the "Next project" chain loops trckl → Almonte Originals → Rendrixa → Dugout → Diamond Scribe → trckl.
- **Case study prose:** domain-level problem statements are fine (e.g. "Most link analytics tools are US-hosted and rely on cookies"), as long as no number, client, or claim beyond §4 facts is invented. Richard reviews the prose in the PR.
- **Stat tiles:** non-numeric feature tiles are fine (e.g. "EN + DE", "Cookieless", "Offline-first"). Use numbers only if they are in §4.
- **Project accents:** if `accent` is missing, use `--accent-bright`. Builder may propose accents from each live site's brand, listed in the PR.
- **Package manager:** Bun (the repo has `bun.lockb`). Keep `trustedDependencies` limited to `sharp`; do not add others.

## 9. Left to the builder
Exact component breakdown, file structure, CSS approach (Tailwind vs vanilla), animation implementation, OG image generation method,
case-study prose (within the facts above), and minor spacing/visual refinements consistent with §5.
