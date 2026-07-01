import { useMemo, useState } from "react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useReveal } from "@/hooks/useReveal";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";

export function ExplorePage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");
  const subRef = useReveal<HTMLParagraphElement>({ delay: 0.2, y: 16, start: "top 95%" });

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filtered = useMemo(
    () => filterProfiles(allProfiles, searchQuery),
    [allProfiles, searchQuery]
  );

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
          <p
            ref={subRef}
            className="text-[var(--text)]"
            style={{ fontSize: "15px", lineHeight: "1.6" }}
          >
            Browse top creators across Instagram, YouTube, and TikTok.
          </p>
        </div>

        {/* Filters */}
        <PlatformFilter
          selected={platform}
          onChange={(p) => {
            setPlatform(p);
            setSearchQuery("");
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Count */}
        <p aria-live="polite" aria-atomic="true" className="text-xs text-[var(--text)] mb-4">
          {filtered.length} of {allProfiles.length} creators
          {searchQuery && ` matching "${searchQuery}"`}
        </p>

        {/* Results */}
        <ProfileList profiles={filtered} platform={platform} />
      </div>
    </Layout>
  );
}
