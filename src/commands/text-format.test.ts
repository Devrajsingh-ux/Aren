import { describe, expect, it } from "vitest";
import { shortenText } from "./text-format.js";

describe("shortenText", () => {
  it("returns original text when it fits", () => {
    expect(shortenText("aren", 16)).toBe("aren");
  });

  it("truncates and appends ellipsis when over limit", () => {
    expect(shortenText("aren-status-output", 10)).toBe("aren-…");
  });

  it("counts multi-byte characters correctly", () => {
    expect(shortenText("hello🙂world", 7)).toBe("hello🙂…");
  });
});
