# Influencer Search

A polished influencer discovery tool built on the Wobb.ai frontend assignment. Search, filter, and shortlist top creators across Instagram, YouTube, and TikTok.

> **Live demo:** _Add Vercel/Netlify URL here after deployment_

---

## What I Changed

### 1. Bug Fixes

| Bug | Root Cause | Fix |
|---|---|---|
| 3 YouTube profiles crashed the list | `username` field missing on VladandNiki, KidsDianaShow, LikeNastyaofficial | Made `username` optional in `UserProfileSummary`; added `username ?? handle ?? user_id` fallback chain |
| Engagement rate showed `0.045` | No formatting applied to raw decimal | Added `formatEngagementRate()` — multiplies by 100, formats to 2 dp |
| `npm install` failed entirely | `react-beautiful-dnd` required React 16–18; project runs React 19 | Removed (was never imported anywhere) |
| Post images were blank | `post.image` is `undefined` for most profiles — data only has `thumbnail` | Changed to `post.image ?? post.thumbnail` fallback |
| "Add to List" was a no-op | Feature stubbed, no implementation | Built full Zustand-backed implementation |

### 2. Zustand State Management

Replaced React Context with **Zustand 5 + `persist` middleware**.

```ts
// src/store/listStore.ts
interface ListStore {
  items: ListItem[];
  addItem: (item: ListItem) => void;   // no-op if user_id already present
  removeItem: (userId: string) => void;
  hasItem: (userId: string) => boolean;
  clearList: () => void;
}
```

Why Zustand over Context:
- No provider wrapping — store imported directly anywhere
- Selector subscriptions prevent unnecessary re-renders (`Layout` only re-renders when count changes, `ProfileCard` only when its own membership changes)
- `persist` middleware gives localStorage sync in one line

### 3. Add to List Feature

- Toggle from any profile card or the profile detail page
- Deduplication enforced by `user_id`
- Slide-over drawer with: focus trap, `inert` on close, ESC to dismiss, physics-based animations
- Persists across page refresh via localStorage

### 4. UI/UX Redesign

Inspired by the **Ragged Edge** editorial design language.

**Typography:**
- **Unbounded** (900 weight) — ultra-wide expanded display sans for all headings
- **DM Sans** — geometric body/UI font for all copy and labels
- `clamp()` responsive sizing on every heading
- `0.9` line-height on display text, `-0.03em` tracking

**Color system:**
- `--text-h: #181f1f` Obsidian Ink (primary)
- `--bg: #f2f2f2` Warm gray canvas (cards lift off it as white)
- `--iris: #516fea` Iris Voltage — the **only** chromatic accent, used solely as an outlined border on secondary CTAs
- Solar Bloom gradient hero (dark navy → violet → teal → emerald)

**Components:**
- BorderGlow cards — proximity-aware conic-gradient border using CSS `@property`
- Aurora search bar — rotating gradient border on focus via `@property --search-angle`
- Galaxy star field — canvas particle system with mouse repulsion
- Consistent 40px radius on all cards, 64px on all pill buttons

### 5. Route Restructure

| Route | Page |
|---|---|
| `/` | Home — gradient hero + Galaxy + Explore CTA |
| `/about` | About — dark editorial section |
| `/explore` | Explore — search + filter + creator list |
| `/profile/:username` | Profile detail (unchanged route) |
| `*` | 404 page |

### 6. Animation System

- **Lenis** smooth inertia scroll, synced to GSAP ticker
- **GSAP ScrollTrigger** on every section — stagger reveals, fade + lift
- **GSAP SplitText** word-mask reveals on all headings
- **Magnetic buttons** — elastic spring return on all CTAs
- **Custom cursor** — dot + ring with `mix-blend-mode: difference` (adaptive on light/dark)
- Continuous idle gradient animation on hero (transform-only)
- All animations skip under `prefers-reduced-motion: reduce`

### 7. Accessibility (Bonus)

- `:focus-visible` iris-voltage ring on every interactive element
- Skip-to-content link (visible on first Tab)
- `aria-live="polite"` on results count — announces filter changes to screen readers
- `<fieldset>` + `<legend className="sr-only">` on platform filter group
- `aria-haspopup="dialog"` on My List button
- `<label htmlFor>` wired to search input `id`
- `aria-hidden` on decorative SVGs
- Semantic landmarks: `<header role="banner">`, `<main role="main" id="main-content">`
- `inert` attribute on closed drawer panel

### 8. Performance

- `useMemo` on profile extraction + filtering
- `import.meta.glob` for lazy profile JSON — each profile splits into its own async chunk; only loaded on demand
- Transform/opacity-only GSAP animations (no layout thrashing)
- Zustand selector subscriptions prevent cross-component re-renders

---

## Libraries Added

| Library | Version | Why |
|---|---|---|
| `zustand` | 5.0.14 | Replaces React Context; built-in persist middleware |
| `gsap` | 3.15.0 | ScrollTrigger, SplitText, InertiaPlugin (all free in 3.12+), magnetic buttons |
| `lenis` | 1.3.25 | Smooth inertia scrolling, synced with GSAP ticker |

Google Fonts loaded (no npm package):
- **Unbounded** 700/800/900 — display headings
- **DM Sans** 300/400/500 — body copy and UI

---

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run lint       # ESLint (0 errors)
```

Node 18+ required. No environment variables — all data is bundled JSON.

---

## Assumptions & Trade-offs

- **Static data only** — all influencer data is bundled JSON. A production version would call a real API with pagination and live search.
- **Profile detail for 5 profiles only** — the dataset includes detail JSONs for 5 usernames. The other 25 show a styled "profile not available" state.
- **No pagination** — 30 profiles across 3 platforms is small enough that a single scrollable list is appropriate.
- **Image proxy quality** — top post images are served by `imgp.sptds.icu` (a third-party proxy in the data). Image resolution is whatever the proxy cached; we cannot control it.
- **Font substitutes** — Ragged Edge's proprietary fonts (ABCDiatypeExpanded, Grit) are unavailable; Unbounded and DM Sans are the closest free equivalents with matching editorial character.

---

## Remaining Improvements

- **API integration** — replace static JSON with a real influencer search API; add debounced live search, pagination, and sort
- **Tests** — pure utility functions (`formatters.ts`, `dataHelpers.ts`) are ideal Vitest unit test targets; component tests via Testing Library
- **More profile data** — only 5 of 30 profiles have detail JSONs; the rest hit the "not available" fallback
- **Route-level page transitions** — current setup has reveal-on-mount; true crossfade between routes needs exit animation coordination (React Router v7 doesn't provide this natively)

---

## Build

```
npm run build → 144 kB gzipped (main chunk)
npm run lint  → 0 errors
tsc --strict  → 0 errors
```
