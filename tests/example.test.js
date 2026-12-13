import { describe, it, expect } from "vitest";
import { longestString } from "../src/examples.js";

describe("longestString", () => {
  it("returns the longer string", () => {
    expect(longestString("Charizard", "Pikachu")).toBe("Charizard");
  });

  it("returns the first string when lengths are equal", () => {
    expect(longestString("Mario", "Luigi")).toBe("Mario");
  });

  it("ignores surrounding whitespace when comparing lengths", () => {
    expect(longestString("  Cat  ", "Elephant")).toBe("Elephant");
  });
});