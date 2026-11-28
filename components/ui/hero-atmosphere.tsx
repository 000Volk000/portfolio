"use client";

import { type ComponentPropsWithoutRef, useSyncExternalStore } from "react";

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
 * Decorative botanical geometric atmosphere scoped strictly to the hero container.
 * Stays at opacity <= 0.08 and disables completely under `prefers-reduced-motion: reduce`.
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

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`hero-atmosphere pointer-events-none absolute inset-0 select-none overflow-hidden motion-reduce:hidden ${className}`.trim()}
      {...props}
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        opacity={0.07}
        className="hero-shape-float absolute -right-12 -top-12 size-64 text-accent sm:size-80"
      >
        <rect
          x="28"
          y="28"
          width="184"
          height="184"
          rx="64"
          stroke="currentColor"
          strokeWidth={1.5}
        />
        <rect
          x="58"
          y="58"
          width="124"
          height="124"
          rx="42"
          stroke="currentColor"
          strokeWidth={1.5}
        />
        <circle
          cx="120"
          cy="120"
          r="30"
          stroke="currentColor"
          strokeWidth={1.5}
        />
      </svg>

      <svg
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
        opacity={0.06}
        className="hero-shape-orbit absolute -bottom-14 left-6 size-52 text-accent sm:size-64"
      >
        <path
          d="M100 18C145 18 182 55 182 100C182 145 145 182 100 182C55 182 18 145 18 100C18 55 55 18 100 18Z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeDasharray="8 10"
        />
        <rect
          x="52"
          y="52"
          width="96"
          height="96"
          rx="32"
          transform="rotate(22 100 100)"
          stroke="currentColor"
          strokeWidth={1.5}
        />
      </svg>
    </div>
  );
}
