"use client";

import { type ComponentPropsWithoutRef, useSyncExternalStore } from "react";
import { MicroSlats } from "./micro-slats";
import { useResolvedTheme } from "./theme-toggle";

function subscribeReducedMotion(callback: () => void): () => void {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
  }
  return () => {};
}

function getReducedMotionSnapshot(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

/**
 * Interactive botanical `<MicroSlats />` wave & fluid background scoped strictly to the hero region.
 * Adapts dual-mode `oklch()` (`hue ≈ 157°`) pill slats to light and dark surfaces and disables under `prefers-reduced-motion: reduce`.
 */
export function HeroAtmosphere({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const theme = useResolvedTheme();

  if (prefersReducedMotion) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className={`hero-atmosphere pointer-events-none absolute inset-0 select-none overflow-hidden motion-reduce:hidden ${className}`.trim()}
      {...props}
    >
      <MicroSlats
        preset="swell"
        color={
          isDark
            ? "oklch(0.42 0.088 157.2 / 0.56)"
            : "oklch(0.72 0.095 157.1 / 0.42)"
        }
        glintColor={
          isDark
            ? "oklch(0.82 0.115 157.1 / 0.78)"
            : "oklch(0.42 0.098 157.1 / 0.68)"
        }
        backgroundColor="transparent"
        slatWidth={9}
        slatHeight={24}
        gap={4}
        roundness={0.85}
        interactive
        cursorStrength={1.15}
        cursorSize={46}
        swirl={0.35}
        trail={1.4}
        lean={0.22}
        intro
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-[at_32%_50%]/oklch from-surface-1/78 via-surface-1/35 to-transparent"
      />
    </div>
  );
}
