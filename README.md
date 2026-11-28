# Abida Afrin — Portfolio Website (upgraded)

Next.js 15 · React 19 · TypeScript. No database, no paid API, no environment variables required.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build && npm run start
```
Requires Node.js 20.9+ (22 recommended).

## Edit your content (one file)
All text lives in **`app/data.ts`**: name, email, tagline, projects, research, skills, experience, education.
Colors / spacing: `app/globals.css` (top `:root` tokens). Replace `public/profile.png` and `public/Abida_Afrin_CV.pdf` keeping the same filenames.

## Deploy
Push to GitHub → import at https://vercel.com/new. On Vercel the canonical URL is picked up automatically;
elsewhere set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (used for Open Graph, sitemap and robots).

## What was upgraded
**Structure** — content separated into `app/data.ts` (typed); the page is a server component with small client islands only where needed
(`Nav`, `Projects` filter, `Reveal`, `CopyEmail`, `Year`). Smaller JS, faster first paint.
**Performance** — profile photo served through `next/image` (AVIF/WebP, responsive sizes, priority); fonts preconnected with `display=swap` and system fallbacks (still works offline).
**SEO / sharing** — title template, description, canonical, Open Graph + Twitter cards, auto-generated social image (`opengraph-image.tsx`),
`robots.txt`, `sitemap.xml`, favicon (`icon.svg`), JSON-LD `Person` schema, theme-color.
**Accessibility** — skip link, visible focus rings, `aria-current` scroll-spy, `aria-expanded` mobile menu (closes on Esc), `aria-pressed` filters,
semantic lists, decorative elements hidden from screen readers, "opens in new tab" hints, `prefers-reduced-motion` support.
**UX / design** — theme follows OS preference, is remembered, and does not flash on load; glass sticky nav with scroll-spy; scroll-reveal animations (content stays visible without JS);
project filter counts; colour-coded research status plus summary counts; "Copy email" button; print stylesheet; custom 404 page;
readable, commented CSS (was minified).
**Security** — `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` headers; `poweredByHeader` off; `rel="noopener"` on external links.

## Animations (all pure CSS + tiny client components, no extra libraries)
Hero staggered entrance · animated gradient on your name · rotating typewriter "Focused on …" line (edit `focusPhrases` in `app/data.ts`) ·
mouse-parallax portrait with orbiting dots (desktop only) · drifting background glow · infinite tech marquee (pauses on hover) ·
count-up stats · scroll-reveal with staggered cards/chips/research rows · drawing timeline line · animated section underlines ·
3D tilt + cursor spotlight on project cards · sliding nav underline · button shine · scroll-progress bar · floating back-to-top button.
Everything is switched off automatically for visitors with "reduce motion" enabled, and content stays visible without JavaScript.

## v2 upgrade (synced with Abida_Afrin_Professional_CV.pdf)
**Content** — 7 projects (added Laravel frontends, plant-watering system; chatbot now has a real description), 11 papers with
DOI / Scholar / ResearchGate links, publisher and "First author" badges; 6 skill groups from the CV; full education timeline
(B.Sc. + thesis, HSC, SSC); new Highlights (award, 3 certifications, ESAB leadership, volunteering); LinkedIn + Google Scholar links;
stats now computed from the data (papers, projects).
**New animations** — neural-network canvas behind the hero (reacts to the cursor, pauses off-screen) · word-by-word masked
section titles · sliding nav pill · circular "ink" theme switch (View Transitions API) · animated hamburger + staggered mobile menu ·
magnetic buttons · chips popping in sequence · research filter with rows sliding in + "Show all" · hover sweep lines on research rows,
skill cards and highlight cards · drawing education timeline with pulsing current step · project tile sheen · scroll cue.
All respect "reduce motion".
**Fix** — the count-up stats were rendering at 13px because the unit style also matched the number.

## Things only you can finish
- Three papers in `app/data.ts` (Human Ancestry, Banglish, few-shot) were on the old site but are not in the CV — they are marked ⚠. Keep or delete.
- CRM / newspaper / Laravel work has no public repos (shown as client work).
