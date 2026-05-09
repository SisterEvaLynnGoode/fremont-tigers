# Fremont High School — Community Showcase Site

A production-ready Next.js 16 recruitment and showcase site for Fremont High School in East Oakland, California. Built to attract prospective families and convert them into enrollment inquiries at [ousd.org/enroll](https://www.ousd.org/enroll).

> **This is a community showcase site, not the official school website.**
> Official site: [fremont.ousd.org](https://fremont.ousd.org)

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **First-time setup:** Before the site looks right, copy the 7 campus photos into `/public/campus/` — see "Campus images" below.

---

## Stack

| Layer | Package | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.x |
| UI | React | 19.x |
| Styling | Tailwind CSS | v4 |
| Smooth scroll | Lenis | 1.x |
| Animations | GSAP + ScrollTrigger | 3.x |
| Fonts | next/font (Fraunces, Inter, JetBrains Mono) | — |
| Deploy target | Vercel | — |

---

## Campus images — copy before running

All 7 images live in `/public/campus/`. Save each file from the project conversation with the exact filename shown:

| File | What it shows | Used in section |
|---|---|---|
| `fremont-entrance.jpg` | Elevated view of FREMONT HIGH SCHOOL entrance + Spanish-revival building + Tiger Stadium + basketball court | Hero background (fallback) |
| `tiger-gym-mural.jpg` | Massive tiger mural on gymnasium wall | The Fremont Way section |
| `hallway-murals.jpg` | Students in Fremont corridor, large student portrait art murals | Voices section |
| `modern-campus-exterior.jpg` | Modern wing courtyard exterior (buildings 1000/4000) | Welcome section |
| `modern-classroom.jpg` | Collaborative classroom with rolling desks and large windows | Welcome section |
| `modern-hallway-skylight.jpg` | Modern interior corridor with skylight and mural at end | Welcome section |
| `football-field.jpg` | Fremont Tiger Stadium athletic field during a game | Visit & Apply section |

> **Media releases:** Confirm OUSD media releases are on file for any image that contains identifiable students before publishing.

---

## Hero video (optional — adds scroll-scrub mechanic)

The site ships in fallback mode (static `fremont-entrance.jpg` as hero background). To enable the scroll-scrubbed video:

1. Generate scrub video clips with Higgsfield or equivalent (campus b-roll, ~10–15 seconds, optimized for scrubbing)
2. Export as:
   - `/public/hero/fremont_scrub.webm` (prefer VP9, ~8–12 MB)
   - `/public/hero/fremont_scrub.mp4` (H.264 fallback)
   - `/public/hero/fremont_poster.jpg` (first frame, used as placeholder)
3. In `content/copy.ts`, set `HERO_VIDEO_AVAILABLE = true`

The scrub mechanic pins the hero for 400vh of scroll and maps scroll progress → `video.currentTime` via a 0.1-lerp RAF loop. Users with `prefers-reduced-motion` get an autoplaying loop instead.

---

## Wiring up the inquiry form (Resend)

The form currently logs submissions to the console in development and returns `200 OK`. To deliver real emails:

1. `npm install resend`
2. Create `.env.local`:
   ```
   RESEND_API_KEY=re_...
   ```
3. Edit `app/api/inquire/route.ts` — replace the `console.log` stub with:
   ```ts
   import { Resend } from 'resend'
   const resend = new Resend(process.env.RESEND_API_KEY)
   await resend.emails.send({
     from: 'noreply@choosefremonttigers.org', // verify your domain in Resend
     to: 'admissions@fremont.ousd.org',       // confirm destination with Principal Baez / OUSD comms
     subject: `New inquiry from ${body.name}`,
     text: `Name: ${body.name}\nEmail: ${body.email}\nPhone: ${body.phone}\nRelationship: ${body.relationship}\nLanguage: ${body.language}\n\n${body.message}`,
   })
   ```
4. See https://resend.com/docs/send-with-nextjs for full setup.

---

## Deployment (Vercel)

```bash
npm run build    # verify clean build locally first
```

Then push to GitHub and connect the repo in [vercel.com/new](https://vercel.com/new).

Set these environment variables in Vercel dashboard:
- `NEXT_PUBLIC_SITE_URL` — your production domain (e.g. `https://choosefremonttigers.org`)
- `RESEND_API_KEY` — after completing Resend wiring above

---

## All content is in `/content/`

| File | What it contains |
|---|---|
| `copy.ts` | All English UI copy, URLs, site config |
| `academies.ts` | Academy card data (7 cards, sourced from WASC + official site) |
| `stats.ts` | Graduation, A–G, and trajectory stats with source citations |
| `testimonials.ts` | 4 placeholder testimonials (see NEEDS below) |
| `faqs.ts` | 8 FAQ answers for the families section |

To add a language in v2: duplicate `copy.ts`, translate values, and wire into Next.js i18n routing.

---

## Complete `{{ NEEDS }}` list

All placeholder items are marked in component code with `{{ NEEDS }}` tags. In development mode, they also appear in visible amber banners.

### N-01 — Hero video files
**Section:** Hero
Drop `fremont_scrub.mp4`, `fremont_scrub.webm`, `fremont_poster.jpg` into `/public/hero/`, then set `HERO_VIDEO_AVAILABLE = true` in `content/copy.ts`.

### N-02 — Founding year
**Section:** Hero eyebrow, wordmark lockup, stat tile
Currently shows **1914** (confirmed). Verify against OUSD archives or the school's formal records if any doubt.

### N-03 — Media releases for campus photos
**Section:** All image uses
Confirm OUSD media releases are on file for any image showing identifiable students (particularly `hallway-murals.jpg` and `football-field.jpg`).

### N-04 — Testimonials (4 real quotes needed)
**Section:** Voices of Fremont (`content/testimonials.ts`)
The four placeholder quotes are realistic example copy. Replace each with a real quote + signed media/quote release:
- **Slot 1:** Student, Class of 2023–24, Architecture Academy or similar pathway
- **Slot 2:** Parent/guardian — Spanish-speaking NEST family preferred
- **Slot 3:** Teacher or staff — veteran who stayed through the transition
- **Slot 4:** LGBTQ+ student or alum — coordinate with Queer Advisory or GSA coordinator. Context: Fremont has a dedicated Queer Advisory class and an active GSA (confirmed in WASC). This testimonial acknowledges Fremont as a safe and affirming school.

### N-05 — Coffee with the Principal dates
**Section:** Visit & Apply
Add upcoming Café con la Dirección dates and open-house events to `fremont.ousd.org/calendar` or pass to the site maintainer to update `content/copy.ts`.

### N-06 — Program page links (2 programs)
**Section:** Academy grid (`content/academies.ts`)
Two programs were held because official page links couldn't be confirmed:
- Latino Men & Boys / Latina Mentorship
- OPIN — Oakland Pacific Islander Network
Find the correct routes on `fremont.ousd.org` and add the cards back to `content/academies.ts`.

### N-07 — Bell schedule URL
**Section:** FAQ → "What's the bell schedule?"
Add the direct URL to the bell schedule page on `fremont.ousd.org` to `content/faqs.ts`.

### N-08 — Family Handbook URL
**Section:** FAQ → "Where can I find the Family Handbook?"
Add the direct URL to the Family Handbook PDF on `fremont.ousd.org` to `content/faqs.ts`.

### N-09 — Front-office languages
**Section:** FAQ → "What languages does Fremont staff speak?"
Confirm the complete list of languages available at the front office and update `content/faqs.ts`. The WASC doc confirms Spanish and Mam translation for key materials.

### N-10 — WASC self-study public URL
**Section:** Trajectory → source caption
If the 2024 WASC self-study is publicly hosted, link to it from `content/copy.ts → trajectory.sourceNote`.

### N-11 — Production domain
**Section:** metadata, Vercel env
Suggested domains: `choosefremonttigers.org` or `fremontoakland.org`. Set `NEXT_PUBLIC_SITE_URL` in Vercel once decided.

### N-12 — Resend destination email
**Section:** `app/api/inquire/route.ts`
Confirm with Principal Baez / OUSD comms which email address should receive inquiry form submissions.

---

## Before launching — pre-launch checklist

- [ ] Talk to Principal Baez and OUSD Communications before publishing publicly
- [ ] Confirm OUSD has reviewed and approved all content (especially the "What we're working on" section and test score data)
- [ ] Confirm media releases on file for all photos containing identifiable students (N-03)
- [ ] Replace all 4 placeholder testimonials with real quotes and signed releases (N-04)
- [ ] Wire up Resend and confirm destination email (N-12)
- [ ] Decide on and register a production domain (N-11)
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel with the production domain
- [ ] Translate priority sections to Spanish — the largest non-English community at Fremont per WASC. Prioritize: hero, welcome, FAQ, visit & apply sections
- [ ] Add `fremont_scrub.mp4`, `.webm`, and poster to `/public/hero/` and enable video hero (N-01)
- [ ] Fill in NEEDS N-05 through N-10 (dates, links, languages)
- [ ] Test on mobile Safari (iOS) — particularly the hero image and sticky enroll bar
- [ ] Run Lighthouse on mobile and confirm 90+ across all four scores
- [ ] Verify all external links are live (ousd.org/enroll, Classy donation, all fremont.ousd.org program pages)

---

## Content sources

All factual claims on this site are sourced from:
1. **2024 WASC self-study** — primary source for all statistics, demographics, and program descriptions
2. **fremont.ousd.org** — current program pages, contact info, community partners

Do not update statistics without also updating the source citation in `content/stats.ts`.

