import type { ComponentPropsWithoutRef } from "react";

export type BadgeTone = "mono" | "emerald" | "live" | "wip" | "archived";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  /** Monochrome hue ≈ 157° or semantic operational tone (`live`, `wip`, `archived`). */
  tone?: BadgeTone;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  mono: "border-border-default bg-surface-2 text-foreground-secondary",
  emerald: "border-border-default bg-accent-soft text-accent",
  live: "border-status-live-border bg-status-live-bg text-status-live-fg",
  wip: "border-status-wip-border bg-status-wip-bg text-status-wip-fg",
  archived:
    "border-status-archived-border bg-status-archived-bg text-status-archived-fg",
};

const DOT_TONES = new Set<BadgeTone>(["live", "wip", "archived"]);

/**
 * Domain-agnostic monospaced pill primitive for visual and operational tones.
 * Strictly monochrome within the hue ≈ 157° ramp plus semantic status tokens.
 */
export function Badge({
  tone = "mono",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${TONE_CLASSES[tone]} ${className}`.trim()}
      {...props}
    >
      {DOT_TONES.has(tone) ? (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}
