import { describe, it, expect } from "vitest";
import { filterProfiles } from "./dataHelpers";
import type { UserProfileSummary } from "@/types";

const PROFILES: UserProfileSummary[] = [
  { user_id: "1", username: "cristiano", fullname: "Cristiano Ronaldo", url: "", picture: "", is_verified: true, followers: 641_000_000 },
  { user_id: "2", username: "leomessi", fullname: "Leo Messi", url: "", picture: "", is_verified: true, followers: 504_000_000 },
  { user_id: "3", fullname: "T-Series", url: "", picture: "", is_verified: true, followers: 260_000_000 }, // no username
];

describe("filterProfiles", () => {
  it("returns all profiles when query is empty", () => {
    expect(filterProfiles(PROFILES, "")).toHaveLength(3);
  });

  it("filters by username (case-insensitive)", () => {
    expect(filterProfiles(PROFILES, "cristiano")).toHaveLength(1);
    expect(filterProfiles(PROFILES, "CRISTIANO")).toHaveLength(1);
  });

  it("filters by fullname", () => {
    expect(filterProfiles(PROFILES, "messi")).toHaveLength(1);
    expect(filterProfiles(PROFILES, "series")).toHaveLength(1);
  });

  it("returns empty array when nothing matches", () => {
    expect(filterProfiles(PROFILES, "zzznomatch")).toHaveLength(0);
  });

  it("handles profiles without username gracefully (no crash)", () => {
    expect(() => filterProfiles(PROFILES, "t-series")).not.toThrow();
    expect(filterProfiles(PROFILES, "t-series")).toHaveLength(1);
  });

  it("matches partial strings", () => {
    const results = filterProfiles(PROFILES, "ron");
    expect(results[0].fullname).toBe("Cristiano Ronaldo");
  });
});
