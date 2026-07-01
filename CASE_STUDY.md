# Case Study — Influencer Search

**Role:** Frontend Engineering (solo)
**Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, React Router v7
**Timeline:** Wobb.ai internship assignment, deadline 2 July 2026

---

## What Is Influencer Search?

A web application that lets brand teams discover and shortlist influencers across Instagram, YouTube, and TikTok. Users can search by name, filter by platform, view detailed audience analytics on individual profiles, and assemble a curated list that persists across sessions.

---

## The Problem

The Wobb assignment delivered a starter codebase described as "intentionally left in a rough-but-working state." In practice this meant:

- **Broken rendering** — three YouTube profiles crashed the list because their `username` field was absent from the data
- **Incorrect data display** — engagement rates were displayed as raw decimals (0.045) instead of percentages (4.50%)
- **Dead feature** — the "Add to List" button existed in the UI but had no implementation behind it
- **Dependency conflict** — `react-beautiful-dnd` required React 16–18; the project ran React 19, so `npm install` could not complete
- **No real UI** — the layout was a bare unstyled list with no visual hierarchy, no dark mode, and no empty or error states

The task was to fix all of this and ship something portfolio-ready.

---

## User Flow

```
Landing → Search Page
  ↓
  Filter by platform (Instagram / YouTube / TikTok)
  ↓
  Type to search by name or handle
  ↓
  Click "+ Add" on a card to shortlist an influencer
  ↓
  Click any card to open the Profile Detail page
    → View follower count, engagement rate, avg likes, avg comments
    → Browse top posts grid
    → See audience gender split, age distribution, top countries
    → Add to / remove from list directly from the profile page
  ↓
  Click "My List" in the header to open the drawer
    → Review selected influencers
    → Remove individuals or clear all
    → List persists on page refresh (localStorage)
```

---

## Design Decisions

### Visual Language

The design uses a single accent color (`#aa3bff` / purple in light mode, `#c084fc` in dark) against a near-white background with subtle borders. The goal was a clean SaaS aesthetic — similar to what a brand team would expect from a real influencer marketing tool — without importing a UI kit.

Key choices:
- **Cards as rows, not grids** — influencer cards are horizontal list items. Brand teams scan for specific names; rows are faster to scan vertically than a fixed-column grid.
- **Engagement tier badges** — color-coded chips (emerald/amber/gray) give instant signal on an influencer's performance without needing to read numbers.
- **Platform-branded pills** — each platform has its canonical brand color (`#C13584` Instagram, `#FF0000` YouTube, `#010101` TikTok) so the platform context is immediately recognizable.
- **Sticky header with count badge** — the "My List" button in the header turns accent-colored and shows a count badge once any influencer is added, creating ambient feedback without interrupting the browsing flow.

### Dark Mode

Dark mode is implemented via a single `@media (prefers-color-scheme: dark)` block in `index.css` that redefines all CSS custom properties. Every component uses `var(--bg)`, `var(--text)`, `var(--border)`, etc. — there is no Tailwind `dark:` class duplication and no JavaScript detection. The result: zero additional component code for dark mode support.

### Accessibility

The My List drawer is the most interactive surface in the app. Three things were required to make it keyboard-safe:

1. **Focus moves to the close button on open** — so keyboard users land inside the dialog immediately
2. **Focus trap on Tab/Shift+Tab** — Tab wraps from the last focusable element back to the first; Shift+Tab wraps the reverse
3. **`inert` on the panel when closed** — the panel uses CSS transforms for the slide animation, which means it is in the DOM while off-screen. Without `inert`, keyboard users can tab into it. `inert={!isOpen}` removes the entire subtree from both the tab order and the accessibility tree.

---

## Technical Implementation

### Data Loading Strategy

The app has two tiers of data:

- **Search data** (3 JSON files, ~30 profiles each) is statically imported at build time. Vite tree-shakes and bundles them. Filtering is pure JavaScript with `useMemo` — no async needed.
- **Profile detail data** (6 JSON files, one per detailed profile) is lazily loaded via `import.meta.glob`. Vite splits each file into its own async chunk. When a user navigates to `/profile/:username`, only that profile's JSON is fetched. Profiles without a detail file return `null` and render a "not available" state gracefully.

This means the app has no network dependency at runtime. Everything is bundled, works offline after first load, and has instant search response.

### State Architecture

```
useListStore (Zustand)
  ├── items: ListItem[]          persisted to localStorage
  ├── addItem(item)              no-op if user_id already present
  ├── removeItem(userId)
  ├── hasItem(userId) → boolean  used for Add/Remove toggle in cards
  └── clearList()
```

Each component subscribes to exactly the slice it needs:
- `Layout` subscribes to `items.length` (re-renders only when count changes)
- `ProfileCard` subscribes to `hasItem(profile.user_id)` (re-renders only for this profile's state)
- `SelectedList` subscribes to the full `items` array (needs everything for render)

### TypeScript Strictness

The project runs TypeScript with `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch` enabled. The most significant constraint this imposed was on `ProfileDetailPage`: all hooks (`useListStore`, `useMemo`, `useEffect`) must run before any early return. The pattern used:

```ts
// Derive loading state from the fetched username matching the URL param
const isLoading = fetchedState.username !== (username ?? null);
const user = isLoading ? null : fetchedState.data?.data.user_profile;

// All hooks run here — before any early return
const inList = useListStore((s) => s.hasItem(user?.user_id ?? ""));
const stats  = useMemo(() => user ? buildStats(user) : [], [user]);

// Early returns only after all hooks
if (!username) return <ErrorState />;
if (isLoading) return <LoadingSkeleton />;
if (!user)     return <ProfileNotFound />;
```

---

## Challenges Faced

### 1. YouTube profiles without usernames

Three YouTube profiles (`VladandNiki`, `KidsDianaShow`, `LikeNastyaofficial`) had no `username` field in the search JSON — they only had `handle` or neither. The original code assumed `username` was always present. Navigation used `username` directly as the URL param, which produced routes like `/profile/undefined`.

### 2. ESLint `react-hooks/set-state-in-effect` violation

The profile detail page needed to reset its state when the URL param changed (navigating from one profile to another). The naive approach — calling `setLoading(true)` and `setData(null)` at the top of the effect body — is a synchronous setState inside an effect, which triggers the lint rule and can cause double renders.

### 3. React 19 peer dependency conflict

The starter `package.json` included `react-beautiful-dnd@13.1.1`, which requires React 16, 17, or 18. `npm install` refused to complete. The package was never imported anywhere in the codebase.

### 4. Focus trap without a library

Modal focus trapping is commonly solved by libraries like `focus-trap-react`. Using a dependency just for this would be overengineering. A native implementation fits in ~15 lines.

---

## Solutions Implemented

| Challenge | Solution |
|---|---|
| Missing username on YouTube profiles | Made `username` optional in `UserProfileSummary`; used `username ?? handle ?? user_id` as the navigation key |
| sync setState in effect | Single `fetchedState` object written only in the async `.then()` callback; loading derived from state comparison |
| `react-beautiful-dnd` conflict | Removed the package entirely (it was dead code); `npm install zustand` succeeded |
| Focus trap | 15-line keydown handler tracking first/last focusable elements; `inert` attribute handles off-screen case |

---

## Final Outcome

### Build Stats
```
dist/assets/index.js    276 kB │ gzip: 87 kB
npm run lint            0 errors
tsc --strict            0 errors
```

### Assignment Requirements

| Requirement | Status |
|---|---|
| Fix all bugs and quality issues | Done |
| Completely redesign the UI/UX | Done |
| Replace React Context with Zustand | Done (Zustand + persist) |
| Implement Add to List feature | Done (full CRUD, localStorage) |
| Improve code quality and project structure | Done |
| Optimize performance | Done (useMemo, lazy profile loading) |

### What Works Well

- **The search + filter UX is fast** — `useMemo` with static data means there is no debounce needed; the list updates instantly on every keystroke
- **The profile detail page feels complete** — stats, posts, and audience demographics all in one scrollable view
- **Dark mode is seamless** — automatic, zero extra code in components
- **The drawer is keyboard-accessible** — focus trap, `inert`, ESC, focus-on-open
- **TypeScript is airtight** — strict mode, zero suppressed errors

### What Could Be Better

- **More profile data** — only 5 of 30 profiles have detail JSONs. In a real product this would be a data pipeline problem, not a frontend problem.
- **No tests** — unit tests for `formatters.ts` and `dataHelpers.ts` would be straightforward additions; component tests would need a React testing library setup.
- **No pagination or virtualization** — acceptable at 30 items; would need `react-virtual` at scale.
- **Static data** — a real API integration would replace the bundled JSONs and unlock live search, filters, and sorting.

---

## Interview Talking Points

**"Walk me through the state management decision."**
Zustand was chosen because it requires no provider, offers selector-based subscriptions that prevent unnecessary re-renders, and the `persist` middleware handles localStorage in one line. The store shape was kept minimal — only what the feature actually needed.

**"How did you handle the accessibility requirements?"**
The drawer was the main concern. I implemented a focus trap using a keydown listener that queries all focusable elements within the panel on each Tab press. The `inert` attribute handles the "closed but in the DOM" case, which CSS transforms alone can't address. Focus is moved to the close button on open.

**"What was the hardest bug to fix?"**
The ESLint `react-hooks/set-state-in-effect` rule on `ProfileDetailPage`. The fix required redesigning how loading state was represented — from two separate state variables set synchronously, to a single object set only asynchronously, with `isLoading` derived by comparing fetched vs. requested usernames. Once I understood the rule's intent (preventing synchronous render cascades inside effects), the solution was clean.

**"Why Tailwind CSS v4 and not v3?"**
The assignment starter already had v4 installed. V4 removes the `tailwind.config.js` file entirely and uses `@import "tailwindcss"` in CSS. I kept it because it was already working and removing a build-time config file is strictly simpler.
