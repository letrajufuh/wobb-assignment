import { useMemo, useState } from "react";
import type { Platform, UserProfileSummary } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useReveal } from "@/hooks/useReveal";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";

type SortOption = "default" | "followers_desc" | "engagement_desc" | "engagement_asc";
type EngagementFilter = "all" | "1" | "3";

const SORT_LABEL: Record<SortOption, string> = {
  default: "Default",
  followers_desc: "Most Followers",
  engagement_desc: "Highest Engagement",
  engagement_asc: "Lowest Engagement",
};

const ENG_LABEL: Record<EngagementFilter, string> = {
  all: "All",
  "1": "> 1%",
  "3": "> 3%",
};

function sortProfiles(profiles: UserProfileSummary[], sort: SortOption) {
  if (sort === "default") return profiles;
  return [...profiles].sort((a, b) => {
    if (sort === "followers_desc") return b.followers - a.followers;
    if (sort === "engagement_desc") return (b.engagement_rate ?? 0) - (a.engagement_rate ?? 0);
    if (sort === "engagement_asc") return (a.engagement_rate ?? 0) - (b.engagement_rate ?? 0);
    return 0;
  });
}

function applyEngFilter(profiles: UserProfileSummary[], filter: EngagementFilter) {
  if (filter === "all") return profiles;
  const threshold = Number(filter) / 100;
  return profiles.filter((p) => (p.engagement_rate ?? 0) >= threshold);
}

const PILL = { borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" } as const;

export function ExplorePage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("default");
  const [engFilter, setEngFilter] = useState<EngagementFilter>("all");
  const subRef = useReveal<HTMLParagraphElement>({ delay: 0.2, y: 16, start: "top 95%" });

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);

  const results = useMemo(() => {
    const searched = filterProfiles(allProfiles, searchQuery);
    const engFiltered = applyEngFilter(searched, engFilter);
    return sortProfiles(engFiltered, sort);
  }, [allProfiles, searchQuery, sort, engFilter]);

  const resetFilters = () => {
    setSort("default");
    setEngFilter("all");
    setSearchQuery("");
  };

  const hasActiveFilters = sort !== "default" || engFilter !== "all" || searchQuery;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-12 pt-8">
          <SplitHeading
            as="h2"
            text="Explore creators"
            className="text-[var(--text-h)] whitespace-nowrap mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 48px)", lineHeight: "1" }}
          />
          <p ref={subRef} className="text-[var(--text)]" style={{ fontSize: "15px", lineHeight: "1.6" }}>
            Browse top creators across Instagram, YouTube, and TikTok.
          </p>
        </div>

        {/* Platform + search */}
        <PlatformFilter
          selected={platform}
          onChange={(p) => {
            setPlatform(p);
            setSearchQuery("");
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Sort + Engagement filter row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {/* Sort */}
          <div className="flex gap-2 flex-wrap">
            {(Object.keys(SORT_LABEL) as SortOption[]).map((s) => (
              <button
                key={s}
                onClick={() => setSort(s)}
                style={PILL}
                className={`px-4 py-1.5 uppercase border text-[10px] transition-colors duration-150 ${
                  sort === s
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "border-[var(--border)] text-[var(--text)] hover:border-[var(--text-h)] hover:text-[var(--text-h)]"
                }`}
              >
                {SORT_LABEL[s]}
              </button>
            ))}
          </div>

          <div className="w-px h-4 bg-[var(--border)] mx-1 hidden sm:block" />

          {/* Engagement filter */}
          <div className="flex gap-2">
            {(Object.keys(ENG_LABEL) as EngagementFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setEngFilter(f)}
                style={PILL}
                className={`px-4 py-1.5 border text-[10px] transition-colors duration-150 ${
                  engFilter === f
                    ? "bg-[var(--iris)] text-white border-[var(--iris)]"
                    : "border-[var(--border)] text-[var(--text)] hover:border-[var(--iris)] hover:text-[var(--iris)]"
                }`}
              >
                {ENG_LABEL[f]}
              </button>
            ))}
          </div>

          {/* Reset */}
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              style={PILL}
              className="px-4 py-1.5 text-[10px] border border-[var(--border)] text-[var(--text)] hover:border-red-400 hover:text-red-400 transition-colors duration-150"
            >
              Reset
            </button>
          )}
        </div>

        {/* Count */}
        <p aria-live="polite" aria-atomic="true" className="text-xs text-[var(--text)] mb-4">
          {results.length} of {allProfiles.length} creators
          {searchQuery && ` matching "${searchQuery}"`}
          {engFilter !== "all" && ` · engagement >${engFilter}%`}
        </p>

        {/* Results */}
        <ProfileList profiles={results} platform={platform} />
      </div>
    </Layout>
  );
}
