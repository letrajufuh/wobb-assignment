export function formatFollowers(count: number): string {
  if (count >= 1_000_000) return (count / 1_000_000).toFixed(1) + "M";
  if (count >= 1_000) return (count / 1_000).toFixed(0) + "K";
  return count.toString();
}

export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}

export function engagementTier(rate: number | undefined): "high" | "mid" | "low" {
  if (rate === undefined) return "low";
  const pct = rate * 100;
  if (pct >= 3) return "high";
  if (pct >= 1) return "mid";
  return "low";
}
