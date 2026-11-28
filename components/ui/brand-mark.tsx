import type { ComponentPropsWithoutRef } from "react";

export const BRAND_ICON_SIZE = { width: 32, height: 32 } as const;
export const BRAND_ICON_CONTENT_TYPE = "image/svg+xml" as const;

/**
 * Single seam for the interim `v_` browser monogram SVG.
 * Replace geometry here when the final personal developer SVG mark arrives.
 */
export function renderBrandIconSvg(): string {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">',
    "  <style>",
    "    .tile { fill: #133d2b; fill: oklch(0.344 0.066 157.2); }",
    "    .frame { stroke: rgb(255 255 255 / 0.16); }",
    "    .glyph-v { stroke: #f4faf7; stroke: oklch(0.975 0.008 157); }",
    "    .glyph-underscore { stroke: #52d195; stroke: oklch(0.76 0.13 157.1); }",
    "  </style>",
    '  <rect class="tile" width="32" height="32" rx="8" />',
    '  <rect class="frame" x="0.5" y="0.5" width="31" height="31" rx="7.5" />',
    '  <path class="glyph-v" d="M7.5 11.25L12 21.25L16.5 11.25" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />',
    '  <path class="glyph-underscore" d="M18.5 21.25H24.5" stroke-width="2.5" stroke-linecap="round" />',
    "</svg>",
  ].join("\n");
}

export interface BrandMarkProps extends ComponentPropsWithoutRef<"span"> {
  showMonogram?: boolean;
}

export function BrandMonogram({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`size-8 shrink-0 ${className}`.trim()}
      {...props}
    >
      <rect
        width="32"
        height="32"
        rx="8"
        style={{ fill: "oklch(0.344 0.066 157.2)" }}
      />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7.5"
        style={{ stroke: "oklch(1 0 0 / 0.16)" }}
      />
      <path
        d="M7.5 11.25L12 21.25L16.5 11.25"
        style={{ stroke: "oklch(0.975 0.008 157)" }}
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 21.25H24.5"
        style={{ stroke: "oklch(0.76 0.13 157.1)" }}
        strokeWidth={2.25}
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Single seam for the interim `vukio.dev` wordmark (zero Linktree V-tree graphics).
 */
export function BrandMark({
  showMonogram = false,
  className = "",
  ...props
}: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-sans font-bold tracking-tight text-foreground ${className}`.trim()}
      {...props}
    >
      {showMonogram ? <BrandMonogram /> : null}
      <span>
        vukio<span className="font-mono font-semibold text-accent">.dev</span>
      </span>
    </span>
  );
}
