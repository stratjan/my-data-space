import { describe, expect, it } from "vitest";
import pages from "@/data/study-overview-links.json";

describe("uploaded study overview register links", () => {
  const registrations = [
    ["ARTEMIDE-Lung02", "NCT06692738"],
    ["ARTEMIDE-Lung03", "NCT06627647"],
    ["BI-1206 (18-BI-1206-03)", "NCT04219254"],
    ["CA052-1000", "NCT07680764"],
    ["KRASCENDO-2", "NCT06793215"],
    ["PACCELIO", "NCT06102057"],
    ["DuCoRa-SCLC", "NCT06223711"],
  ];
  for (const [name, nct] of registrations) {
    it(`retains ${name}'s original register destination on both slides`, () => {
      expect(pages).toHaveLength(2);
      for (const page of pages) {
        const matches = page.links.filter((link) => link.name === name);
        expect(matches).toHaveLength(1);
        expect(matches[0]?.url).toBe(`https://clinicaltrials.gov/study/${nct}`);
      }
    });
  }
  it("keeps every clickable region inside its slide", () => {
    for (const page of pages) for (const link of page.links) {
      expect(link.x).toBeGreaterThanOrEqual(0);
      expect(link.y).toBeGreaterThanOrEqual(0);
      expect(link.width).toBeGreaterThan(0);
      expect(link.height).toBeGreaterThan(0);
      expect(link.x + link.width).toBeLessThanOrEqual(100);
      expect(link.y + link.height).toBeLessThanOrEqual(100);
    }
  });
});