# Influencer Search

A polished influencer discovery tool built as part of the Wobb.ai frontend internship assignment. Search, browse, and shortlist top creators across Instagram, YouTube, and TikTok.

> **Live demo:** _Add your deployment URL here_

---

## Problem Statement

Brand teams need to quickly identify and shortlist influencers across multiple platforms. The starter codebase provided a rough working prototype with intentional bugs, a bare-bones UI, and a stubbed-out "Add to List" feature. The task was to ship a production-quality product from that foundation.

---

## What Was Built

Starting from a broken scaffold, this submission delivers:

- **Full bug fixes** — all intentional defects in the starter were identified and resolved
- **Complete UI redesign** — the interface was rebuilt from scratch with a premium, modern aesthetic
- **Zustand state management** — the list feature uses Zustand with localStorage persistence
- **Accessible drawer** — the My List panel has a focus trap, ESC-to-close, and `inert` on close
- **Engagement analytics** — tier badges (high/mid/low), stat grids, audience demographics
- **Dark mode** — full support via CSS custom properties throughout

---

## Features

| Feature | Detail |
|---|---|
| Platform tabs | Switch between Instagram, YouTube, TikTok |
| Live search | Filter by username or full name |
| Results count | Shows filtered vs. total creators |
| Profile cards | Avatar, handle, follower count, engagement tier badge, platform badge |
| Verified badge | Blue checkmark for verified accounts |
| Profile detail | Stats grid, top posts grid, audience gender/age/country breakdown |
| Add to List | Toggle from card or profile page; persists across sessions |
| My List drawer | Slide-over panel with focus trap, ESC close, clear-all |
| Loading skeleton | Pulse animation while profile data loads |
| Not-found state | Graceful fallback for unavailable profiles |
| 404 page | Styled catch-all route |
| Dark mode | Automatic via `prefers-color-scheme` |
| Responsive | Fluid layout from 320 px upward |

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React 19 | Latest stable; concurrent features ready |
| Language | TypeScript ~6.0 strict | `noUnusedLocals`, `noUnusedParameters` enforced |
| Bundler | Vite 8 | Sub-second HMR; `import.meta.glob` for lazy JSON |
| Styling | Tailwind CSS v4 | Utility-first; v4 `@import` syntax (no config file needed) |
| Routing | React Router DOM v7 | File-style routes; `useSearchParams` for platform context |
| State | Zustand 5 + `persist` | Minimal boilerplate; localStorage sync built-in |

---

## Architecture

```
src/
├── App.tsx                   # BrowserRouter + route definitions
├── index.css                 # CSS custom properties + Tailwind import
├── main.tsx                  # React 19 createRoot entry
│
├── pages/
│   ├── SearchPage.tsx        # Platform filter + search + profile list
│   ├── ProfileDetailPage.tsx # Full profile view with audience insights
│   └── NotFoundPage.tsx      # 404 catch-all
│
├── components/
│   ├── Layout.tsx            # Sticky header + My List button + drawer mount
│   ├── PlatformFilter.tsx    # Platform tabs + search input
│   ├── ProfileCard.tsx       # Linked card with Add/Remove toggle
│   ├── ProfileList.tsx       # List render + empty state
│   ├── SelectedList.tsx      # Slide-over drawer (focus trap, inert, ESC)
│   ├── VerifiedBadge.tsx     # Blue checkmark
│   └── ui/
│       ├── Avatar.tsx        # Image with initials fallback
│       ├── PlatformBadge.tsx # Colored platform pill
│       └── StatCard.tsx      # Label + value display card
│
├── store/
│   └── listStore.ts          # Zustand store (add, remove, hasItem, clear)
│
├── utils/
│   ├── dataHelpers.ts        # extractProfiles, filterProfiles
│   ├── formatters.ts         # formatFollowers, formatEngagementRate, engagementTier
│   └── profileLoader.ts      # import.meta.glob lazy profile loader
│
├── types/
│   └── index.ts              # All shared TypeScript interfaces
│
└── assets/data/
    ├── search/               # instagram.json, youtube.json, tiktok.json
    └── profiles/             # Per-username detail JSONs (lazy-loaded)
```

**Data flow:** Search JSONs are imported statically at build time and filtered with `useMemo`. Profile detail JSONs are loaded lazily via `import.meta.glob` only when a user navigates to `/profile/:username` — this keeps the initial bundle lean while requiring no network requests at runtime.

---

## State Management

Zustand was chosen over React Context for three reasons:

1. **No provider wrapping** — the store is imported directly; `App.tsx` stays clean
2. **Selector subscriptions** — `useListStore((s) => s.items.length)` only re-renders `Layout` when the count changes, not on every item mutation
3. **Persistence is one line** — wrapping with `persist` middleware gives localStorage sync with no custom code

The store shape is intentionally minimal:

```ts
interface ListStore {
  items: ListItem[];
  addItem: (item: ListItem) => void;
  removeItem: (userId: string) => void;
  hasItem: (userId: string) => boolean;
  clearList: () => void;
}
```

Deduplication key is `user_id` (verified consistent across all search and profile JSONs).

---

## Key Technical Decisions

**1. Single state object in ProfileDetailPage to satisfy ESLint hooks rules**

The profile loader is async. Setting `setLoading(false)` and `setData(null)` synchronously at the top of `useEffect` triggers the `react-hooks/set-state-in-effect` lint rule. The fix: a single `fetchedState` object that is only ever written inside the async `.then()` callback. `isLoading` is then derived by comparing the fetched username against the current URL param — no extra state needed.

**2. All hooks before early returns**

`ProfileDetailPage` renders loading skeletons and not-found states via early returns. React's Rules of Hooks require every hook to run on every render. Moving all `useListStore`, `useMemo`, and `useEffect` calls above the early returns — using optional chaining for values that may not exist yet — satisfies the rule without restructuring the component.

**3. `inert` on the closed drawer panel**

`translate-x-full` hides the panel visually but leaves it in the tab order. Adding `inert={!isOpen}` to the panel removes the entire subtree from the accessibility tree and keyboard navigation when closed. This is simpler and more robust than sweeping `tabIndex=-1` across every focusable child, which would need to re-run whenever list items change.

**4. `profileId` fallback chain for YouTube profiles without usernames**

Three YouTube profiles in the dataset have no `username` field. The navigation key uses `username ?? handle ?? user_id`. These profiles navigate to a `ProfileNotFound` state (no detail JSON exists for them) rather than throwing a runtime error.

**5. CSS custom properties for theming**

Every surface uses `--bg`, `--text`, `--text-h`, `--border`, `--accent` variables. Dark mode is a single `@media (prefers-color-scheme: dark)` block in `index.css` that swaps all values — no Tailwind `dark:` class sweeps, no component-level branching.

---

## Bug Fixes from Starter

| Bug | Root Cause | Fix |
|---|---|---|
| Profiles would not render | `username` missing on 3 YouTube entries | Made `username` optional in type; added `handle ?? user_id` fallback |
| Engagement rate showed raw decimal | No formatting applied | `formatEngagementRate()` multiplies by 100, formats to 2 dp |
| Add to List was a no-op | Feature was stubbed | Full Zustand implementation with persistence |
| `npm install` peer conflict | `react-beautiful-dnd` required React 16–18 | Removed (was never imported); installed Zustand instead |
| Cards broke in dark mode | `bg-white` hardcoded throughout | Replaced with `bg-[var(--bg)]` everywhere |

---

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

**Requirements:** Node 18+. No environment variables needed — all data is bundled JSON.

---

## Screenshots

> _Add screenshots or a short GIF demo here._

Suggested captures:
- Search page with results (Instagram tab active)
- Profile detail page (stats grid + top posts + audience insights)
- My List drawer open with several influencers selected
- Dark mode

---

## Assumptions & Trade-offs

- **No network requests** — all influencer data is static JSON bundled with the app. This is appropriate for the assignment scope; a production version would call a real API.
- **No pagination** — all results are shown in a single scrollable list. The dataset (30 profiles across 3 platforms) is small enough that this is not a performance concern.
- **Profile detail available for 5 users only** — the dataset includes detail JSONs for 5 profiles. The remaining 25 show a styled "Profile not available" state rather than an error.
- **Responsive floor is 320 px** — the layout is fluid down to small phones.
