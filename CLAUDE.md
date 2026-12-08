# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page Next.js wedding invitation site (Dhiraj & Rutuja, Jan 2 2027) built as a scroll-driven,
Framer-Motion-animated digital *patrika*. It recreates the animations of a reference reel (see
`ANIMATIONS.md` for the shot-by-shot breakdown and which component rebuilds each effect).

## Commands

```bash
npm install
npm run dev      # http://localhost:3000, with HMR
npm run build    # production build (also used to typecheck via `next build`)
npm run start    # serve the production build
```

There is no lint script, no test runner, and no CI config in this repo — don't invent commands for
them. Verify changes by running `npm run dev` and checking the page in a browser.

## Architecture

**All content is centralized data, not JSX.** `lib/invite.ts` exports a single `invite` object (names,
dates, venue, photo captions, schedule, closing lines) that every component reads from. When asked to
change wording, dates, venue, or photos, edit `lib/invite.ts` first — only check component files if the
text isn't found there (some short labels are still hardcoded inline in components; `CONTENT-MAP.md` /
`CONTENT-MAP-marathi.md` enumerate every piece of visible text and say exactly where it lives, English
vs. Marathi).

**Page = ordered stack of full-viewport sections**, composed in `app/page.tsx`:
`Loader → Hero → Welcome → Moments → Venue → Celebrations → Footer`. Each section is its own
client component under `components/`, generally full-bleed over a background image in `public/asset/`.
`Celebrations.tsx` itself composes `Schedule.tsx` + `Countdown.tsx`.

**Animation conventions, shared via `lib/motion.ts`:**
- `stagger(gap, delay)` — parent variant that reveals children one after another via `staggerChildren`.
- `blurUp` — the standard reveal used for almost every text line (`opacity`/`y`/`blur` → settled), paired
  with `stagger` on a parent `motion.div`.
- `inViewOnce` — shared `whileInView` viewport options (`once: true, amount: 0.35`) for sections that
  animate in as the user scrolls to them, as opposed to Hero's load-time stagger.
- Scroll-linked (parallax / pinned) effects use `useScroll` + `useTransform` directly rather than
  variants — see `Moments.tsx` for the sticky-stage polaroid stack (a `position: sticky` stage inside a
  tall section, where each photo's `y`/`rotate`/`scale` is mapped from a slice of `scrollYProgress`).
  `Schedule.tsx`'s drawing timeline line and `Venue.tsx`/`Countdown.tsx` background parallax follow the
  same pattern.
- `MotionProvider.tsx` wraps the app in `MotionConfig reducedMotion="user"` — every animation already
  respects the OS-level "reduce motion" setting; don't add manual `prefers-reduced-motion` checks.
- Decorative SVG pieces (garlands, torana, pillar, lamp, banana leaves, landscape) live in
  `components/decor/` and are composed into the sections above rather than inlined.

**Styling** is global CSS in `app/globals.css` using CSS custom properties defined on `:root` (`--cream`,
`--paper`, `--gold`, `--ink`, etc.) — no CSS modules, no Tailwind. `.page` is the centered 720px-max
"paper" column every section sits inside. Fonts are loaded via `next/font/google` in `app/layout.tsx`
(Cinzel/Cormorant Garamond/Great Vibes/Pinyon Script, exposed as `--font-caps`/`--font-body`/
`--font-script`/`--font-monogram`) and are **Latin-only** — see the font note below before adding
Marathi/Devanagari text anywhere.

## Content language / localization note

The site is currently English; a Marathi translation is staged in `CONTENT-MAP-marathi.md` (mapping of
every string to its Marathi equivalent and source location) but not yet applied. Before wiring in any
Devanagari text, a Devanagari-capable font (e.g. Tiro Devanagari Marathi, Noto Serif Devanagari) must be
added via `next/font/google` in `app/layout.tsx` — the existing fonts will silently fall back to a system
font for non-Latin glyphs.
