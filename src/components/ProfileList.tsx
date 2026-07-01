import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "./ProfileCard";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { useStaggerReveal } from "@/hooks/useStaggerReveal";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
}

export function ProfileList({ profiles, platform }: ProfileListProps) {
  const listRef = useStaggerReveal<HTMLDivElement>(
    { selector: ".glow-card", y: 28, stagger: 0.05, duration: 0.55 },
    [platform, profiles.length]
  );

  if (profiles.length === 0) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-[var(--border)]"
        style={{ borderRadius: "40px" }}
      >
        <p className="text-[var(--text-h)] text-sm font-medium mb-1">No creators found</p>
        <p className="text-xs text-[var(--text)]">Try a different name or switch platforms</p>
      </div>
    );
  }

  return (
    <div ref={listRef} className="flex flex-col gap-3">
      {profiles.map((profile) => (
        <BorderGlow
          key={profile.user_id}
          className="glow-card"
          backgroundColor="#ffffff"
          borderRadius={40}
          glowColor="228 76 62"
          colors={["#516fea", "#818cf8", "#a78bfa"]}
          glowRadius={24}
          glowIntensity={0.9}
          edgeSensitivity={15}
          coneSpread={22}
        >
          <ProfileCard profile={profile} platform={platform} />
        </BorderGlow>
      ))}
    </div>
  );
}
