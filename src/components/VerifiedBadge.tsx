interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;
  return <span className="text-[var(--text-h)] text-xs ml-1">✓</span>;
}
