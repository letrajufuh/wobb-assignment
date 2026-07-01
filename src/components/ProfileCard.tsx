import { Link } from "react-router-dom";
import { toast } from "sonner";
import type { Platform, UserProfileSummary, ListItem } from "@/types";
import { useListStore } from "@/store/listStore";
import { Avatar } from "@/components/ui/Avatar";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { formatFollowers, formatEngagementRate } from "@/utils/formatters";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

export function ProfileCard({ profile, platform }: ProfileCardProps) {
  const profileId = profile.username ?? profile.handle ?? profile.user_id;
  const inList = useListStore((s) => s.hasItem(profile.user_id));
  const addItem = useListStore((s) => s.addItem);
  const removeItem = useListStore((s) => s.removeItem);

  const handleListToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inList) {
      removeItem(profile.user_id);
      toast(`Removed ${profile.fullname} from list`);
    } else {
      const item: ListItem = {
        user_id: profile.user_id,
        username: profileId,
        fullname: profile.fullname,
        picture: profile.picture,
        followers: profile.followers,
        platform,
        is_verified: profile.is_verified,
      };
      addItem(item);
      toast.success(`Added ${profile.fullname} to list`);
    }
  };

  return (
    <Link
      to={`/profile/${profileId}?platform=${platform}`}
      style={{ borderRadius: "40px" }}
      className="profile-card flex items-center gap-4 p-6 border border-[var(--border)] bg-[var(--card-bg)] no-underline group w-full hover:border-[var(--text-h)] transition-colors duration-150"
      data-cursor-hover
    >
      <Avatar
        src={profile.picture}
        alt={`${profile.fullname} profile picture`}
        name={profile.fullname}
        size="md"
      />

      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-sm text-[var(--text-h)] truncate">
            @{profileId}
          </span>
          <VerifiedBadge verified={profile.is_verified} />
        </div>
        <p className="text-xs text-[var(--text)] truncate mt-0.5">{profile.fullname}</p>
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className="text-xs text-[var(--text)]">
            {formatFollowers(profile.followers)} followers
          </span>
          <PlatformBadge platform={platform} />
          {profile.engagement_rate !== undefined && (
            <span className="text-[10px] text-[var(--text)]">
              {formatEngagementRate(profile.engagement_rate)} eng
            </span>
          )}
        </div>
      </div>

      <MagneticButton strength={0.3} className="shrink-0">
        <button
          onClick={handleListToggle}
          aria-label={inList ? `Remove ${profile.fullname} from list` : `Add ${profile.fullname} to list`}
          aria-pressed={inList}
          style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
          className={`px-4 py-2 uppercase border transition-colors duration-150 ${
            inList
              ? "bg-[var(--accent)] text-white border-[var(--accent)]"
              : "bg-transparent text-[var(--iris)] border-[var(--iris)] hover:bg-[#eef1fd]"
          }`}
        >
          {inList ? "✓ Added" : "+ Add"}
        </button>
      </MagneticButton>
    </Link>
  );
}
