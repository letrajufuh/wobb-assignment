import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Avatar } from "@/components/ui/Avatar";
import { StatCard } from "@/components/ui/StatCard";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useListStore } from "@/store/listStore";
import { useReveal } from "@/hooks/useReveal";
import { useStaggerReveal } from "@/hooks/useStaggerReveal";
import type {
  AudienceAge,
  AudienceCountry,
  AudienceGender,
  FullUserProfile,
  ListItem,
  Platform,
  ProfileDetailResponse,
  TopPost,
} from "@/types";
import { toast } from "sonner";
import { formatEngagementRate, formatFollowers } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";
import { extractProfiles } from "@/utils/dataHelpers";

// ─── Formatters ──────────────────────────────────────────────────────────────

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

function pct(w: number) {
  return (w * 100).toFixed(1) + "%";
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function PostThumbnail({ post }: { post: TopPost }) {
  const [imgErr, setImgErr] = useState(false);
  const src = post.image ?? post.thumbnail;
  return (
    <div className="relative aspect-square overflow-hidden bg-[var(--border)] group" data-cursor-hover>
      {!imgErr && src ? (
        <img
          src={src}
          alt={post.text?.slice(0, 60) ?? "Post"}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setImgErr(true)}
          decoding="async"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-[var(--text)] opacity-30 text-xl">
          ◻
        </div>
      )}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1">
        <span className="text-white text-xs font-medium">♥ {fmt(post.stat.likes)}</span>
        <span className="text-white/70 text-[10px]">💬 {fmt(post.stat.comments)}</span>
      </div>
    </div>
  );
}

function GenderBar({ genders }: { genders: AudienceGender[] }) {
  const male = genders.find((g) => g.code === "MALE")?.weight ?? 0;
  const female = 1 - male;
  return (
    <div>
      <div className="flex justify-between text-[10px] text-[var(--text)] mb-1">
        <span>♂ Male {pct(male)}</span>
        <span>Female {pct(female)} ♀</span>
      </div>
      <div className="flex rounded-full overflow-hidden h-2">
        <div className="bg-[var(--text-h)] transition-all duration-500" style={{ width: pct(male) }} />
        <div className="bg-[var(--border)] transition-all duration-500" style={{ width: pct(female) }} />
      </div>
    </div>
  );
}

function AgeChart({ ages }: { ages: AudienceAge[] }) {
  const max = Math.max(...ages.map((a) => a.weight));
  return (
    <div className="flex flex-col gap-1.5">
      {ages.map((a) => (
        <div key={a.code} className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--text)] w-12 shrink-0">{a.code}</span>
          <div className="flex-1 h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
              style={{ width: `${(a.weight / max) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-[var(--text)] w-8 text-right">{pct(a.weight)}</span>
        </div>
      ))}
    </div>
  );
}

function CountryList({ countries }: { countries: AudienceCountry[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      {countries.slice(0, 5).map((c, i) => (
        <div key={c.code} className="flex items-center gap-2">
          <span className="text-[10px] text-[var(--text)] opacity-50 w-4">{i + 1}</span>
          <span className="text-xs text-[var(--text-h)] flex-1">{c.name}</span>
          <span className="text-[10px] font-medium text-[var(--text-h)]">{pct(c.weight)}</span>
        </div>
      ))}
    </div>
  );
}

function LoadingSkeleton({ username }: { username: string }) {
  return (
    <Layout>
      <Link to="/explore" className="inline-flex items-center gap-1.5 text-xs text-[var(--text)] hover:text-[var(--text-h)] transition-colors mb-6 no-underline">
        ← Back to search
      </Link>
      <p className="text-sm font-medium text-[var(--text)] mb-6">Loading @{username}…</p>
      <div className="flex gap-6 animate-pulse">
        <div className="w-24 h-24 rounded-full bg-[var(--border)] shrink-0" />
        <div className="flex-1 flex flex-col gap-3 pt-2">
          <div className="h-5 w-48 bg-[var(--border)]" />
          <div className="h-3 w-32 bg-[var(--border)]" />
          <div className="h-3 w-24 bg-[var(--border)]" />
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-16 bg-[var(--border)] animate-pulse" />
        ))}
      </div>
    </Layout>
  );
}

function ProfileNotFound({ username, platform }: { username: string; platform: Platform }) {
  // Pull what we know from the search data so the page isn't a dead end
  const partial = extractProfiles(platform).find(
    (p) => (p.username ?? p.handle ?? p.user_id) === username
  );

  return (
    <Layout>
      <div className="max-w-3xl mx-auto w-full">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs text-[var(--text)] hover:text-[var(--text-h)] transition-colors mb-8 no-underline"
        >
          ← Back to search
        </Link>

        {partial ? (
          <>
            {/* Show what we have from the search list */}
            <div className="flex flex-col sm:flex-row gap-8 items-start mb-8">
              <Avatar
                src={partial.picture}
                alt={`${partial.fullname} profile picture`}
                name={partial.fullname}
                size="xl"
              />
              <div className="flex-1 min-w-0">
                <h2
                  className="text-[var(--text-h)] leading-none mb-1"
                  style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: "0.9" }}
                >
                  @{username}
                </h2>
                <p className="text-[var(--text)] mb-4">{partial.fullname}</p>
                <div className="flex gap-6 flex-wrap">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[var(--text)] mb-1">Followers</p>
                    <p className="text-lg font-medium text-[var(--text-h)]">{formatFollowers(partial.followers)}</p>
                  </div>
                  {partial.engagement_rate !== undefined && (
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[var(--text)] mb-1">Engagement</p>
                      <p className="text-lg font-medium text-[var(--text-h)]">{formatEngagementRate(partial.engagement_rate)}</p>
                    </div>
                  )}
                  {partial.avg_views !== undefined && partial.avg_views > 0 && (
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[var(--text)] mb-1">Avg Views</p>
                      <p className="text-lg font-medium text-[var(--text-h)]">{formatFollowers(partial.avg_views)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Notice */}
            <div
              className="border border-dashed border-[var(--border)] p-6 text-center"
              style={{ borderRadius: "40px" }}
            >
              <p className="text-sm text-[var(--text-h)] font-medium mb-1">Full analytics not available</p>
              <p className="text-xs text-[var(--text)]">
                Detailed stats for @{username} haven&apos;t been loaded into the dataset yet.
              </p>
            </div>
          </>
        ) : (
          <div className="py-12 text-center">
            <p className="text-sm text-[var(--text-h)] font-medium mb-1">Profile not found</p>
            <p className="text-xs text-[var(--text)] mb-8">We couldn&apos;t find @{username}.</p>
            <Link
              to="/explore"
              style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
              className="inline-flex px-8 py-3 uppercase bg-[var(--accent)] text-white no-underline hover:bg-black transition-colors"
            >
              Back to search
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}

// Bio truncation threshold — bios longer than this get a Show more toggle
const BIO_LIMIT = 140;

function BioText({ description }: { description?: string }) {
  const [expanded, setExpanded] = useState(false);

  if (!description) {
    return (
      <p className="text-sm text-[var(--text)] mt-3 opacity-40 italic">
        No bio available.
      </p>
    );
  }

  const isLong = description.length > BIO_LIMIT;
  const visible = isLong && !expanded ? description.slice(0, BIO_LIMIT).trimEnd() + "…" : description;

  return (
    <div className="mt-3 max-w-lg">
      <p className="text-sm text-[var(--text)] leading-relaxed">{visible}</p>
      {isLong && (
        <button
          onClick={() => setExpanded((e) => !e)}
          className="mt-1 text-xs text-[var(--text-h)] underline hover:opacity-70 transition-opacity"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = (searchParams.get("platform") ?? "instagram") as Platform;

  // Single state object avoids synchronous setState calls inside the effect body.
  // isLoading is derived: true whenever the fetched username doesn't match the URL param.
  const [fetchedState, setFetchedState] = useState<{
    username: string | null;
    data: ProfileDetailResponse | null;
  }>({ username: null, data: null });

  const isLoading = fetchedState.username !== (username ?? null);
  const profileData = isLoading ? null : fetchedState.data;
  const user: FullUserProfile | undefined = profileData?.data.user_profile;
  const audience = profileData?.data.audience_followers?.data;

  // All hooks must run before early returns.
  const inList = useListStore((s) => s.hasItem(user?.user_id ?? ""));
  const addItem = useListStore((s) => s.addItem);
  const removeItem = useListStore((s) => s.removeItem);

  const headerRef = useReveal<HTMLDivElement>({ y: 24, duration: 0.8 });
  const statsRef = useStaggerReveal<HTMLDivElement>(
    { selector: ":scope > *", y: 24, stagger: 0.06, scroll: true },
    [user?.user_id]
  );
  const postsRef = useStaggerReveal<HTMLDivElement>(
    { selector: ":scope > *", y: 24, stagger: 0.04, scroll: true },
    [user?.user_id]
  );
  const audienceRef = useStaggerReveal<HTMLDivElement>(
    { selector: ":scope > *", y: 24, stagger: 0.08, scroll: true },
    [user?.user_id]
  );

  const stats = useMemo(() => {
    if (!user) return [];
    const list: { label: string; value: string; accent?: boolean }[] = [
      { label: "Followers", value: formatFollowers(user.followers) },
      {
        label: "Engagement Rate",
        value: formatEngagementRate(user.engagement_rate),
        accent: (user.engagement_rate ?? 0) * 100 >= 1,
      },
    ];
    if (user.engagements !== undefined)
      list.push({ label: "Engagements", value: fmt(user.engagements) });
    if (user.posts_count !== undefined)
      list.push({ label: "Posts / Videos", value: user.posts_count.toLocaleString() });
    if (user.avg_likes !== undefined)
      list.push({ label: "Avg Likes", value: fmt(user.avg_likes) });
    if (user.avg_comments !== undefined)
      list.push({ label: "Avg Comments", value: fmt(user.avg_comments) });
    if (user.avg_views !== undefined && user.avg_views > 0)
      list.push({ label: "Avg Views", value: fmt(user.avg_views) });
    if (user.avg_reels_plays !== undefined && user.avg_reels_plays > 0)
      list.push({ label: "Avg Reels Plays", value: fmt(user.avg_reels_plays) });
    return list;
  }, [user]);

  useEffect(() => {
    if (!username) return;
    let cancelled = false;
    loadProfileByUsername(username).then((data) => {
      // Guard against stale responses from a previous navigation landing
      // after the component has moved on to a different username.
      if (!cancelled) setFetchedState({ username, data });
    });
    return () => { cancelled = true; };
  }, [username]);

  useEffect(() => {
    const title = user
      ? `@${user.username ?? username} — Influencer Search`
      : `@${username ?? ""} — Influencer Search`;
    document.title = title;
    return () => {
      document.title = "Influencer Search";
    };
  }, [user, username]);

  // ─── Early returns (after all hooks) ───────────────────────────────────────

  if (!username) {
    return (
      <Layout>
        <p className="text-[var(--text)]">Invalid profile URL.</p>
        <Link to="/explore" className="text-[var(--accent)] text-sm no-underline mt-2 inline-block">
          ← Back to search
        </Link>
      </Layout>
    );
  }

  if (isLoading) return <LoadingSkeleton username={username} />;
  if (!profileData || !user) return <ProfileNotFound username={username} platform={platform} />;

  const displayId = user.username ?? user.handle ?? username;

  const handleListToggle = () => {
    if (inList) {
      removeItem(user.user_id);
      toast(`Removed ${user.fullname} from list`);
    } else {
      const item: ListItem = {
        user_id: user.user_id,
        username: displayId,
        fullname: user.fullname,
        picture: user.picture,
        followers: user.followers,
        platform,
        is_verified: user.is_verified,
      };
      addItem(item);
      toast.success(`Added ${user.fullname} to list`);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto w-full">
      {/* Back nav */}
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-xs text-[var(--text)] hover:text-[var(--text-h)] transition-colors mb-8 no-underline"
      >
        ← Back to search
      </Link>

      {/* Profile header */}
      <div ref={headerRef} className="flex flex-col sm:flex-row gap-8 items-start mb-12">
        <Avatar
          src={user.picture}
          alt={`${user.fullname} profile picture`}
          name={user.fullname}
          size="xl"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  className="text-[var(--text-h)] leading-none"
                  style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: "0.9" }}
                >
                  @{displayId}
                </h2>
                <VerifiedBadge verified={user.is_verified} />
              </div>
              <p className="text-[var(--text)] mt-1">{user.fullname}</p>
            </div>

            <MagneticButton className="shrink-0">
              <button
                onClick={handleListToggle}
                aria-label={
                  inList
                    ? `Remove ${user.fullname} from list`
                    : `Add ${user.fullname} to list`
                }
                aria-pressed={inList}
                style={{ borderRadius: "64px", fontFamily: "var(--font-disp)", fontSize: "11px", letterSpacing: "-0.02em" }}
                className={`px-6 py-3 uppercase border transition-colors duration-150 ${
                  inList
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "bg-transparent text-[var(--iris)] border-[var(--iris)] hover:bg-[#e8ecf8]"
                }`}
              >
                {inList ? "✓ In My List" : "+ Add to List"}
              </button>
            </MagneticButton>
          </div>

          <BioText description={user.description} />

          <div className="flex items-center gap-3 mt-4 flex-wrap">
            {user.url && (
              <a
                href={user.url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-xs text-[var(--text-h)] font-medium underline"
              >
                View on platform ↗
              </a>
            )}
            {user.gender && (
              <span className="text-[10px] px-2 py-1 rounded-full bg-[var(--border)] text-[var(--text)]">
                {user.gender.charAt(0) + user.gender.slice(1).toLowerCase()}
              </span>
            )}
            {user.age_group && (
              <span className="text-[10px] px-2 py-1 rounded-full bg-[var(--border)] text-[var(--text)]">
                {user.age_group}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <section className="mb-12">
        <p className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)] mb-4">
          Performance Stats
        </p>
        <div ref={statsRef} className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} accent={s.accent} />
          ))}
        </div>
      </section>

      {/* Top Posts */}
      {user.top_posts && user.top_posts.length > 0 && (
        <section className="mb-12">
          <p className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)] mb-4">
            Top Posts
          </p>
          <div ref={postsRef} className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {user.top_posts.slice(0, 9).map((post) => (
              <PostThumbnail key={post.post_id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Audience Insights */}
      {audience && (
        <section className="mb-12">
          <p className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)] mb-4">
            Audience Insights
          </p>
          <div ref={audienceRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {audience.audience_genders && audience.audience_genders.length > 0 && (
              <div className="border border-[var(--border)] bg-[var(--card-bg)] p-6" style={{ borderRadius: "40px" }}>
                <p className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)] mb-4">
                  Gender Split
                </p>
                <GenderBar genders={audience.audience_genders} />
              </div>
            )}
            {audience.audience_ages && audience.audience_ages.length > 0 && (
              <div className="border border-[var(--border)] bg-[var(--card-bg)] p-6" style={{ borderRadius: "40px" }}>
                <p className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)] mb-4">
                  Age Distribution
                </p>
                <AgeChart ages={audience.audience_ages} />
              </div>
            )}
            {audience.audience_geo?.countries && audience.audience_geo.countries.length > 0 && (
              <div className="border border-[var(--border)] bg-[var(--card-bg)] p-6" style={{ borderRadius: "40px" }}>
                <p className="text-[10px] font-medium uppercase tracking-widest text-[var(--text)] mb-4">
                  Top Countries
                </p>
                <CountryList countries={audience.audience_geo.countries} />
              </div>
            )}
          </div>

          {audience.audience_credibility !== undefined && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-[var(--text)]">
                Audience Credibility
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-[var(--text-h)] text-[var(--text-h)]">
                {pct(audience.audience_credibility)} real
              </span>
            </div>
          )}
        </section>
      )}
      </div>
    </Layout>
  );
}
