import type { Platform } from "@/types";
import { PLATFORM_LABELS } from "@/utils/dataHelpers";

interface PlatformBadgeProps {
  platform: Platform | string;
  size?: "xs" | "sm";
}

export function PlatformBadge({ platform, size = "xs" }: PlatformBadgeProps) {
  const label = PLATFORM_LABELS[platform as Platform];
  if (!label) return null;
  const textSize = size === "xs" ? "text-[10px]" : "text-xs";

  return (
    <span className={`${textSize} font-medium uppercase tracking-wide text-[var(--text)]`}>
      {label}
    </span>
  );
}
