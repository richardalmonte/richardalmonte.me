# Stitch prompts — richardalmonte.me

Use in Google Stitch, web/desktop mode first, then ask for the mobile variant. Generate screen 1, then screen 2 in the same project so the style carries over. Full spec: `DESIGN_GUIDELINES.md`.

---

## Screen 1 — Home (desktop, 1440px)

```
Design a one-page personal portfolio website for "Richard Almonte", a software engineer and founder based in Italy who builds privacy-first SaaS, e-commerce and 3D product experiences in Europe. Goal: a potential client lands and thinks "this person is excellent — if he built these, he can build what I need". Premium, calm, confident, engineering-grade craft. Not a generic template.

STYLE
- Dark only. Page background #050814; hero background is a soft radial glow from #1e1b4b at top center fading to #090d1e and #050814.
- Cards: translucent slate rgba(15,23,42,0.72) with 1px indigo border rgba(99,102,241,0.28), 16px radius, subtle backdrop blur, no heavy shadows.
- Text #f8fafc, secondary text #94a3b8. Accent indigo #6366f1, bright accent #818cf8 for highlights and hover.
- Font: Geist for everything (headline weight 600, tight letter spacing), Geist Mono for small labels, tags and meta.
- Section labels in small uppercase mono, letter-spaced, color #818cf8 (e.g. "SELECTED WORK").
- Pill-shaped buttons: primary solid indigo with white text; secondary outlined.
- Generous whitespace, 1120px content width, 8px grid. No stock photos, no emoji, no illustrations of people, no fake client logos.

SECTIONS (top to bottom)
1. Sticky translucent nav: wordmark "Richard Almonte" left; links Work, Services, About, Contact right.
2. Hero: large headline "I build software products end to end — from first idea to production." Subheadline: "Software engineer & founder based in Italy. Privacy-first SaaS, e-commerce and 3D product experiences — designed, built and hosted in Europe." Buttons "See my work" (primary) and "Get in touch" (secondary). Round portrait photo on the right. Below, a thin proof strip with three small items separated by dots: "5 products built" · "EU-hosted, GDPR by design" · "10+ years in software".
3. "SELECTED WORK": 
   - One full-width featured card for "trckl.eu" — "EU-sovereign, cookieless link analytics and bio pages." with a dashboard screenshot in a minimal browser frame, a green "Live" status dot, mono stack chips (Bun, Hono, PostgreSQL, Redis), and a highlighted line in bright indigo: "→ I can build and run your SaaS — billing, analytics, APIs, GDPR, CI/CD."
   - A visually connected pair of cards with a small caption "The brand and the 3D engine behind it": "Almonte Originals — Premium baseball gloves, configured online." (screenshot of a leather glove product page) and "Rendrixa — The real-time 3D engine behind the glove configurator." (screenshot of a 3D glove configurator). Each with its own "→ …" highlight line.
   - Two cards side by side: "Dugout — Attendance and roster app for sports teams" (mobile app screenshot, amber "Beta" dot) and "Diamond Scribe — Offline-first digital baseball scorekeeping" (tablet scoring screenshot, grey "In development" dot).
   - A small single-line row "COLLABORATIONS" with "LEAM Systems ↗".
   Every card has a small "Visit ↗" link.
4. "WHAT I CAN BUILD FOR YOU": three equal blocks — "SaaS & web apps", "E-commerce & 3D configurators", "Custom management tools" — each with one-sentence description and a small "Proof: trckl.eu →" style link to the related project.
5. "HOW I WORK": three short principles in a row — "Privacy-first", "Shipped, not slides", "End to end" — each with a thin line icon and one sentence.
6. "ABOUT": two short paragraphs on the left; on the right a compact grouped stack list (Backend / Frontend / Infra) in mono chips.
7. "CONTACT": large headline "Have something in mind? Let's talk.", a very large email link, and LinkedIn and GitHub links.
8. Minimal footer: "© 2026 Richard Almonte · Built with Astro · Hosted without trackers".
```

## Screen 2 — Case study (desktop)

```
Using the same design system as the home screen, design a project case study page for "trckl.eu".
Top: "← All work" back link, title "trckl.eu", tagline "EU-sovereign, cookieless link analytics and bio pages.", green "Live" badge, primary pill button "Visit live ↗".
Then a large dashboard screenshot in a minimal browser frame.
Then a two-column text area with three short headed blocks: "The problem", "What I built" (4 bullets), "What this means for you" (highlighted in bright indigo #818cf8).
Then a row of three stat tiles: "100% EU-hosted", "0 cookies", "Free · Pro · Agency plans".
Then stack chips in mono (Bun, Hono, PostgreSQL, Redis, Polar), a 2x2 screenshot gallery, a "Next project: Almonte Originals →" card, and the same contact block and footer as home.
Keep the text column max 65 characters wide; calm, editorial, lots of whitespace.
```

## Screen 3 — Mobile

```
Create the mobile version (390px wide) of the home screen: nav collapses to wordmark + menu button, portrait moves above the headline, cards stack in one column, the Almonte Originals + Rendrixa pair stays visually connected, proof strip wraps onto two lines. Same colors, fonts and spacing rhythm.
```

---

Notes
- Stitch may invent extra text or logos: remove them, the copy above is the only approved copy.
- The numbers in the proof strip ("10+ years") are placeholders until Richard confirms them.
- Mockup screenshots inside cards are illustrative; the real site uses real screenshots.
