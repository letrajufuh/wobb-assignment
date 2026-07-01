import type { Platform } from "@/types";
import { PLATFORMS } from "@/utils/dataHelpers";
import { useStaggerReveal } from "@/hooks/useStaggerReveal";

const LABEL: Record<Platform, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function PlatformFilter({
  selected,
  onChange,
  searchQuery,
  onSearchChange,
}: PlatformFilterProps) {
  const pillsRef = useStaggerReveal<HTMLDivElement>(
    { selector: "button", y: 14, stagger: 0.05, duration: 0.45 },
    []
  );

  return (
    <div className="mb-8">
      {/* Platform tabs — fieldset communicates grouping to screen readers */}
      <fieldset className="border-none p-0 m-0">
        <legend className="sr-only">Filter by platform</legend>
        <div ref={pillsRef} className="flex gap-3 mb-6 flex-wrap">
          {PLATFORMS.map((p) => {
            const isSelected = selected === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => onChange(p)}
                aria-pressed={isSelected}
                aria-label={`Filter by ${LABEL[p]}${isSelected ? " (selected)" : ""}`}
                style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
                className={`px-6 py-2.5 uppercase border transition-colors duration-150 ${
                  isSelected
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "bg-transparent text-[var(--text-h)] border-[var(--text-h)] hover:bg-[var(--accent-bg)]"
                }`}
              >
                {LABEL[p]}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Search */}
      <div className="search-wrapper">
        <label htmlFor="creator-search" className="sr-only">
          Search creators by username or name
        </label>
        <svg
          aria-hidden="true"
          className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text)] pointer-events-none z-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          id="creator-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by username or name…"
          autoComplete="off"
          style={{ borderRadius: "54px" }}
          className="w-full pl-12 pr-12 py-4 text-sm bg-[var(--card-bg)] text-[var(--text-h)] placeholder:text-[var(--text)] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            style={{ borderRadius: "54px" }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-[var(--border)] text-[var(--text-h)] hover:bg-[var(--accent)] hover:text-white transition-colors duration-150 flex items-center justify-center text-xs z-10"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
