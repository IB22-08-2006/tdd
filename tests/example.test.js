import { describe, it, expect } from "vitest";
import { longestString, isPrime } from "../src/examples.js";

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

describe("isPrime", () => {
  it.each([
    [0, false],
    [1, false],
    [2, true],
    [3, true],
    [4, false],
    [5, true],
    [10, false],
    [49, false],
    [121, false],
    [2.5, false],
  ])("isPrime(%s) returns %s", (number, expected) => {
    expect(isPrime(number)).toBe(expected);
  });

  it("throws an error for non-number inputs", () => {
    expect(() => isPrime("Pikachu")).toThrow();
  });
});