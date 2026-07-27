# HackBoard 2026

A registration website for **HackBoard**, a hybrid 48-hour student hackathon (Sept 12–13, 2026). Built as a real, deployable multi-page site — not a template.

**Live demo:** _add your deployed URL here after deploying_
**Repo:** _add your GitHub URL here_

---

## Design concept

Every hackathon has the same object at its center: the corkboard where half-formed
ideas get pinned up while a clock runs down. The whole site is built around that
tension — a warm, physical corkboard next to a cold, mono-spaced countdown clock.

- **Palette** — Midnight Lab `#1B1B2F` (base), Corkboard Tan `#C89F73`, Sticky
  Yellow `#F4D35E`, Terminal Green `#6BCB77`, Marker Coral `#FF6B6B`, Chalk White `#F5F3EE`.
- **Type** — Space Grotesk (display), Inter (body), JetBrains Mono (countdown,
  timestamps, prize amounts, form hints).
- **Signature element** — a hero corkboard with real, draggable sticky notes
  (physics-based drag with inertia and pin snap-back) — a physical stand-in for
  what a hackathon actually looks like at hour zero.

## Pages

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero + draggable corkboard, stats marquee, highlight cards, CTA banner |
| `/about` | About | What/why/who, tracks, judging-criteria bars, organizer strip |
| `/schedule` | Schedule | Two-day, scroll-linked timeline |
| `/prizes` | Prizes | Podium (1st/2nd/3rd) + per-track prize list |
| `/sponsors` | Sponsors | Tiered sponsor grid (Title/Gold/Silver/Community) |
| `/register` | Register | 3-step form with live validation and a confirmation state |

## Implemented features (bonus requirements)

1. **Live countdown timer** — mono-font countdown in the header (and hero eyebrow)
   ticking down to kickoff, `useCountdown` custom hook, updates every second.
2. **Interactive drag element** — the hero corkboard's sticky notes are fully
   draggable (Framer Motion `drag`), with inertia, elastic boundaries, and a
   pin-snap visual. This is a direct, physically-behaving interaction, not a
   hover effect.
3. **Magnetic buttons** — primary CTAs and the sponsor CTA continuously track
   cursor position within a radius and spring toward it (`Magnetic.jsx`),
   rather than using a canned CSS `:hover` transition.
4. **Tilt cards** — highlight cards, track cards, prize cards, and sponsor
   logos tilt continuously toward the cursor in 3D space (`TiltCard.jsx`).
5. **Scroll-linked timeline** — on `/schedule`, a progress rail fills in sync
   with scroll position (`useScroll` + `useTransform`), used only there
   because it's the one section with genuine sequence.
6. **Multi-step form with live validation** — `/register` is a 3-step form
   (Team → You → Review) with per-field inline validation, a visible progress
   indicator, and a styled confirmation screen — no page reload.
7. **Full `prefers-reduced-motion` support** — sticky notes stay draggable but
   lose inertia/rotation, magnetic buttons go static, the schedule's scroll
   rail is removed in favor of a plain list, and the marquee stops animating.
   Every reduced-motion path is fully usable, not just calmer.
8. **Accessible by default** — visible 3px focus ring on every interactive
   element (never suppressed), semantic form labels/`aria-invalid`/
   `aria-describedby` on all inputs, and a responsive layout tested down to
   360px width.

## Tech stack

- React 19 + Vite
- React Router (true multi-page routing, not a single-page fake)
- Framer Motion (drag physics, spring-based magnetic/tilt interactions, scroll-linked motion)
- Plain CSS with a design-token system (`src/index.css`) — no UI framework

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Building

```bash
npm run build      # outputs to /dist
npm run preview    # serve the production build locally
```

## Deploying

### Netlify
1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
   (Already configured in `netlify.toml`, including the SPA redirect rule
   React Router needs.)
4. Deploy.

### Vercel
1. Push this repo to GitHub.
2. In Vercel: **Add New → Project** → import the repo.
3. Framework preset: Vite. Build command / output directory are auto-detected.
   (`vercel.json` includes the SPA rewrite rule for React Router.)
4. Deploy.

## Project structure

```
src/
  components/       Header, Footer, Countdown hook, Magnetic, TiltCard, CorkboardHero, StatsMarquee
  pages/             Home, About, Schedule, Prizes, Sponsors, Register
  App.jsx            Router + layout
  App.css            All component/page styles
  index.css          Design tokens (palette, type, spacing, focus styles)
```

## Notes

This is a frontend-only build, as specified — the registration form validates
and shows a confirmation state in-browser but does not persist data or send
email. Wiring it to a backend (e.g. a serverless function + database, or a
form service like Netlify Forms) would be the next step for a production
deployment.
