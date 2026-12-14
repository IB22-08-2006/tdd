import { describe, it, expect } from "vitest";
import { longestString, isPrime } from "../src/examples.js";
// LONGEST STRING TESTS
describe("longestString", () => {
// Normal case: one string is clearly longer than the other.
// Charizard has more characters than Pikachu, so we expect it.
  it("returns the longer string", () => {
    expect(longestString("Charizard", "Pikachu")).toBe("Charizard");
  });
// Edge case! What happens when both strings have exactly
// the same number of characters?
// Our implementation uses >=, so the first string wins.
  it("returns the first string when lengths are equal", () => {
    expect(longestString("Mario", "Luigi")).toBe("Mario");
  });
// Spaces should not influence the comparison.
// "  Cat  " looks longer if we count spaces, but after trimming
// it is obviously shorter than Elephant.
  it("ignores surrounding whitespace when comparing lengths", () => {
    expect(longestString("  Cat  ", "Elephant")).toBe("Elephant");
  });
});


// IS PRIME TESTS
describe("isPrime", () => {
// Instead of writing ten separate tests with almost identical
// structures, we use it.each().
// Each array contains:
// [input number, expected result]
// Vitest runs the same test for every pair. Much cleaner.

    it.each([
        [0, false],              // 0 is not prime
        [1, false],             // 1 is not prime either
        [2, true],             // 2 is the first prime number
        [3, true],            // 3 is prime
        [4, false],          // 4 is divisible by 2
        [5, true],          // 5 is prime
        [10, false],       // 10 is divisible by 2 and 5
        [49, false],      // 49 = 7 * 7
        [121, false],    // 121 = 11 * 11
        [2.5, false],   // Decimals are not considered prime
    ])("isPrime(%s) returns %s", (number, expected) => {

    // We compare the actual result with the expected boolean.
    // toBe checks that the values are exactly equal.
        expect(isPrime(number)).toBe(expected);
  });

// Instead of checking what the function returns, we check
// whether it throws an error when given something invalid.
// The callback is important: it lets Vitest catch the error
// when the function is actually executed.
it("throws an error for non-number inputs", () => {
  // @ts-expect-error intentionally testing invalid input
  expect(() => isPrime("Pikachu")).toThrow("input must be a number");
});
});