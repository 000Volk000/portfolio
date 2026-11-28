import type { ComponentPropsWithoutRef } from "react";

export type OperationalStatus =
  | "self-hosted"
  | "open-source"
  | "production"
  | "wip"
  | "archived";

export type BadgeTone = "neutral" | "accent" | "live" | "wip" | "archived";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  /** Semantic operational status indicator; maps to status tokens with a leading dot. */
  status?: OperationalStatus;
  /** Monochrome hue ≈ 157° or semantic status tone for monospaced pills. */
  tone?: BadgeTone;
}

const STATUS_TO_TONE: Record<OperationalStatus, BadgeTone> = {
  "self-hosted": "live",
  "open-source": "live",
  production: "live",
  wip: "wip",
  archived: "archived",
};

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "border-border-default bg-surface-2 text-foreground-secondary",
  accent: "border-border-default bg-accent-soft text-accent",
  live: "border-status-live-border bg-status-live-bg text-status-live-fg",
  wip: "border-status-wip-border bg-status-wip-bg text-status-wip-fg",
  archived:
    "border-status-archived-border bg-status-archived-bg text-status-archived-fg",
};

/**
 * Domain-agnostic pill badge for operational statuses and monospaced labels.
 * Strictly monochrome within the hue ≈ 157° ramp plus semantic status tokens.
 */
export function Badge({
  status,
  tone,
  className = "",
  children,
  ...props
}: BadgeProps) {
  const resolvedTone: BadgeTone = tone ?? (status ? STATUS_TO_TONE[status] : "neutral");
  const showDot =
    status !== undefined ||
    resolvedTone === "live" ||
    resolvedTone === "wip" ||
    resolvedTone === "archived";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${TONE_CLASSES[resolvedTone]} ${className}`.trim()}
      {...props}
    >
      {showDot ? (
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      ) : null}
      <span>{children}</span>
    </span>
  );
}
