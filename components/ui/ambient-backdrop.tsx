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

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

/**
 * Fixed viewport-wide `<MicroSlats />` botanical wave & fluid backdrop behind the entire app.
 * Adapts dual-mode `oklch()` (`hue ≈ 157°`) pill slats to light and dark canvases and unmounts under `prefers-reduced-motion: reduce`.
 */
export function AmbientBackdrop({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const prefersReducedMotion = useReducedMotion();
  const theme = useResolvedTheme();

  if (prefersReducedMotion) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className={`ambient-backdrop pointer-events-none fixed inset-0 z-0 select-none overflow-hidden motion-reduce:hidden ${className}`.trim()}
      {...props}
    >
      <MicroSlats
        preset="swell"
        color={
          isDark
            ? "oklch(0.4 0.082 157.2 / 0.48)"
            : "oklch(0.74 0.088 157.1 / 0.36)"
        }
        glintColor={
          isDark
            ? "oklch(0.8 0.115 157.1 / 0.72)"
            : "oklch(0.45 0.098 157.1 / 0.58)"
        }
        backgroundColor="transparent"
        slatWidth={10}
        slatHeight={25}
        gap={4}
        roundness={0.85}
        interactive
        cursorStrength={1.1}
        cursorSize={46}
        swirl={0.35}
        trail={1.4}
        lean={0.2}
        intro
      />
    </div>
  );
}
