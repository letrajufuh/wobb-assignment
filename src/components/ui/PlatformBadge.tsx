import type { Platform } from "@/types";

const LABEL: Record<Platform, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

interface PlatformBadgeProps {
  platform: Platform | string;
  size?: "xs" | "sm";
}

export function PlatformBadge({ platform, size = "xs" }: PlatformBadgeProps) {
  const label = LABEL[platform as Platform];
  if (!label) return null;
  const textSize = size === "xs" ? "text-[10px]" : "text-xs";

  return (
    <span className={`${textSize} font-medium uppercase tracking-wide text-[var(--text)]`}>
      {label}
    </span>
  );
}
