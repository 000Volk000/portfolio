"use client";

import { type ComponentPropsWithoutRef } from "react";
import { useReducedMotion } from "./ambient-backdrop";

interface HeroCubeSpec {
  readonly left: string;
  readonly size: number;
  readonly duration: string;
  readonly delay: string;
}

/**
 * Staggered falling cube specifications adapted from `000Volk000/linktree` (`.circles li`),
 * using negative delays so cubes are already mid-fall across the hero card on initial paint.
 */
const HERO_CUBES: readonly HeroCubeSpec[] = [
  { left: "6%", size: 76, duration: "15s", delay: "-9s" },
  { left: "14%", size: 22, duration: "12s", delay: "-3s" },
  { left: "22%", size: 54, duration: "19s", delay: "-14s" },
  { left: "31%", size: 18, duration: "24s", delay: "-6s" },
  { left: "38%", size: 112, duration: "21s", delay: "-16s" },
  { left: "46%", size: 36, duration: "17s", delay: "-4s" },
  { left: "54%", size: 28, duration: "22s", delay: "-11s" },
  { left: "63%", size: 64, duration: "16s", delay: "-1s" },
  { left: "71%", size: 20, duration: "14s", delay: "-8s" },
  { left: "78%", size: 96, duration: "20s", delay: "-13s" },
  { left: "86%", size: 44, duration: "18s", delay: "-5s" },
  { left: "92%", size: 26, duration: "25s", delay: "-19s" },
];

/**
 * Decorative Linktree-derived falling botanical cubes scoped strictly inside the hero identity card.
 * Uses dual-mode `oklch()` alpha tokens and disables completely under `prefers-reduced-motion: reduce`.
 */
export function HeroAtmosphere({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`hero-atmosphere pointer-events-none absolute inset-0 select-none overflow-hidden motion-reduce:hidden ${className}`.trim()}
      {...props}
    >
      <ul aria-hidden="true" className="relative h-full w-full">
        {HERO_CUBES.map((cube) => (
          <li
            key={`${cube.left}-${cube.size}`}
            className="hero-cube"
            style={{
              left: cube.left,
              width: `${cube.size}px`,
              height: `${cube.size}px`,
              animationDuration: cube.duration,
              animationDelay: cube.delay,
            }}
          />
        ))}
      </ul>
    </div>
  );
}
