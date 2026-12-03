import { describe, it, expect } from "vitest";
import { filterMenuByCategory } from "../features.js";

describe("filterMenuByCategory", () => {
  const items = [
    { id: "1", category: "Rice" },
    { id: "2", category: "Drinks" },
  ];

  it("returns items in the selected category", () => {
    expect(filterMenuByCategory(items, "Rice")).toEqual([items[0]]);
  });

  it('returns all items for "All"', () => {
    expect(filterMenuByCategory(items, "All")).toEqual(items);
  });

  it("returns an empty list for an unknown category", () => {
    expect(filterMenuByCategory(items, "Unknown")).toEqual([]);
  });
});
