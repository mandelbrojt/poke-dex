import { cleanInput } from "../utils/clean-input.js";
import { describe, expect, test } from "vitest";


describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "this was   NOT   my task!",
    expected: ["this", "was", "not", "my", "task!"],
  },
  {
    input: "",
    expected: [""],
  }
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toEqual(expected);
  });
});
