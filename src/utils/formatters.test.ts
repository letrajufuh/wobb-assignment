import { describe, it, expect } from "vitest";
import { formatFollowers, formatEngagementRate, engagementTier } from "./formatters";

describe("formatFollowers", () => {
  it("formats millions to one decimal place", () => {
    expect(formatFollowers(1_000_000)).toBe("1.0M");
    expect(formatFollowers(678_500_000)).toBe("678.5M");
    expect(formatFollowers(1_234_567)).toBe("1.2M");
  });

  it("formats thousands with no decimal", () => {
    expect(formatFollowers(1_000)).toBe("1K");
    expect(formatFollowers(45_300)).toBe("45K");
    expect(formatFollowers(999_999)).toBe("1000K");
  });

  it("returns raw string for counts under 1000", () => {
    expect(formatFollowers(0)).toBe("0");
    expect(formatFollowers(500)).toBe("500");
    expect(formatFollowers(999)).toBe("999");
  });
});

describe("formatEngagementRate", () => {
  it("converts decimal to percentage string with 2 dp", () => {
    expect(formatEngagementRate(0.0452)).toBe("4.52%");
    expect(formatEngagementRate(0.01)).toBe("1.00%");
    expect(formatEngagementRate(0)).toBe("0.00%");
  });

  it("returns N/A for undefined", () => {
    expect(formatEngagementRate(undefined)).toBe("N/A");
  });
});

describe("engagementTier", () => {
  it("returns high for rate >= 3%", () => {
    expect(engagementTier(0.03)).toBe("high");
    expect(engagementTier(0.10)).toBe("high");
  });

  it("returns mid for 1% <= rate < 3%", () => {
    expect(engagementTier(0.01)).toBe("mid");
    expect(engagementTier(0.0299)).toBe("mid");
  });

  it("returns low for rate < 1%", () => {
    expect(engagementTier(0.009)).toBe("low");
    expect(engagementTier(0)).toBe("low");
  });

  it("returns low for undefined", () => {
    expect(engagementTier(undefined)).toBe("low");
  });
});
