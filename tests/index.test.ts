
import { describe, expect, it } from "vitest";
import { greet } from "../src/index";

describe("greet function", () => {
  it("should return Hello, World!", () => {
    expect(greet()).toBe("Hello, World!");
  });

  it("should greet a custom name", () => {
    expect(greet("Andriy")).toBe("Hello, Andriy!");
  });
});
