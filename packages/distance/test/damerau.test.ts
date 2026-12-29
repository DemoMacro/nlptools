import { describe, expect, it } from "vite-plus/test";

import { damerauLevenshtein, damerauLevenshteinNormalized } from "../src/edit/damerau";

describe("Damerau-Levenshtein distance", () => {
  it.each([
    ["ab", "ba"],
    ["éa", "aé"],
    ["éü", "üé"],
    ["你好", "好你"],
    ["🦀a", "a🦀"],
  ])("counts a single transposition in both directions for %s and %s", (a, b) => {
    expect(damerauLevenshtein(a, b)).toBe(1);
    expect(damerauLevenshtein(b, a)).toBe(1);
    expect(damerauLevenshteinNormalized(a, b)).toBe(0.5);
    expect(damerauLevenshteinNormalized(b, a)).toBe(0.5);
  });

  it("allows a transposition followed by an insertion", () => {
    expect(damerauLevenshtein("éa", "abé")).toBe(2);
  });
});
