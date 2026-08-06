import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "   ",
    expected: [],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    // 1. Call cleanInput with the input
    const actual = cleanInput(input);

    // 2. Check that the returned array length matches
    expect(actual).toHaveLength(expected.length);

    // 3. Loop over each item and assert equality
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});