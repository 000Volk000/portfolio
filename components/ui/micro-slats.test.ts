import { describe, expect, test } from "vitest";
import { parseMicroSlatsColor } from "./micro-slats";

describe("parseMicroSlatsColor", () => {
  test("converts Linktree emerald oklch(0.556 0.109 157.1 / 0.42) to sRGB rgba and preserves transparent", () => {
    const [r, g, b, a] = parseMicroSlatsColor(
      "oklch(0.556 0.109 157.1 / 0.42)",
      [0, 0, 0, 1],
    );

    expect(r).toBeCloseTo(47 / 255, 2);
    expect(g).toBeCloseTo(134 / 255, 2);
    expect(b).toBeCloseTo(89 / 255, 2);
    expect(a).toBeCloseTo(0.42, 3);

    expect(parseMicroSlatsColor("transparent", [1, 1, 1, 1])).toEqual([
      0, 0, 0, 0,
    ]);
  });
});
