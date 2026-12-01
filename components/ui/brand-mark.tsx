import type { ComponentPropsWithoutRef } from "react";

export const BRAND_ICON_SIZE = { width: 32, height: 32 } as const;
export const BRAND_ICON_CONTENT_TYPE = "image/svg+xml" as const;

const MONOGRAM = {
  viewBox: "0 0 32 32",
  tileFill: "oklch(0.344 0.066 157.2)",
  frameStroke: "oklch(1 0 0 / 0.16)",
  vPath: "M7.5 11.25L12 21.25L16.5 11.25",
  vStroke: "oklch(0.975 0.008 157)",
  underscorePath: "M18.5 21.25H24.5",
  underscoreStroke: "oklch(0.76 0.13 157.1)",
  strokeWidth: 2.25,
} as const;

/**
 * Single seam for the interim `v_` browser monogram SVG.
 * Replace geometry here when the final personal developer SVG mark arrives.
 */
export function renderBrandIconSvg(): string {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${BRAND_ICON_SIZE.width}" height="${BRAND_ICON_SIZE.height}" viewBox="${MONOGRAM.viewBox}" fill="none">`,
    `  <rect width="32" height="32" rx="8" fill="${MONOGRAM.tileFill}" />`,
    `  <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" stroke="${MONOGRAM.frameStroke}" />`,
    `  <path d="${MONOGRAM.vPath}" stroke="${MONOGRAM.vStroke}" stroke-width="${MONOGRAM.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`,
    `  <path d="${MONOGRAM.underscorePath}" stroke="${MONOGRAM.underscoreStroke}" stroke-width="${MONOGRAM.strokeWidth}" stroke-linecap="round" />`,
    "</svg>",
  ].join("\n");
}

export interface BrandMarkProps extends ComponentPropsWithoutRef<"span"> {
  showMonogram?: boolean;
}

export function BrandMonogram({
  className = "size-8",
  ...props
}: ComponentPropsWithoutRef<"svg">) {
  return (
    <svg
      viewBox={MONOGRAM.viewBox}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
      {...props}
    >
      <rect
        width="32"
        height="32"
        rx="8"
        style={{ fill: MONOGRAM.tileFill }}
      />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7.5"
        style={{ stroke: MONOGRAM.frameStroke }}
      />
      <path
        d={MONOGRAM.vPath}
        style={{ stroke: MONOGRAM.vStroke }}
        strokeWidth={MONOGRAM.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={MONOGRAM.underscorePath}
        style={{ stroke: MONOGRAM.underscoreStroke }}
        strokeWidth={MONOGRAM.strokeWidth}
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
      className={`inline-flex items-center gap-2 font-sans font-semibold tracking-tight text-foreground ${className}`.trim()}
      {...props}
    >
      {showMonogram ? <BrandMonogram /> : null}
      <span>
        vukio<span className="font-mono font-medium text-accent">.dev</span>
      </span>
    </span>
  );
}
