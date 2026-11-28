import { render } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { AmbientBackdrop } from "./ambient-backdrop";
import { parseMicroSlatsColor } from "./micro-slats";

describe("MicroSlats & AmbientBackdrop", () => {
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

  test("renders fixed app-wide MicroSlats backdrop and disables it under prefers-reduced-motion", () => {
    const originalMatchMedia = window.matchMedia;
    try {
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const normal = render(<AmbientBackdrop />);
      expect(normal.container.querySelectorAll(".micro-slats")).toHaveLength(1);
      normal.unmount();

      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const reduced = render(<AmbientBackdrop />);
      expect(reduced.container.querySelectorAll(".micro-slats")).toHaveLength(
        0,
      );
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
