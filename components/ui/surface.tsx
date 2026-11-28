import type { CSSProperties, ComponentPropsWithoutRef } from "react";

export type SurfaceElevation = 1 | 2 | 3;
export type SurfaceElement = "div" | "section" | "article" | "aside";

export interface SurfaceProps extends ComponentPropsWithoutRef<"div"> {
  as?: SurfaceElement;
  elevation?: SurfaceElevation;
  /** Outer border radius in px; nested children receive r_inner = r_outer - padding. */
  radius?: number;
  /** Uniform padding in px subtracted from radius to compute --surface-inner-radius. */
  padding?: number;
}

const ELEVATION_CLASSES: Record<SurfaceElevation, string> = {
  1: "bg-surface-1 border-border-subtle",
  2: "bg-surface-2 border-border-default",
  3: "bg-surface-3 border-border-default",
};

/**
 * Elevated botanical container enforcing concentric nested corners (r_inner = r_outer - padding)
 * and progressive surface lightness without drop shadows.
 */
export function Surface({
  as: Component = "div",
  elevation = 1,
  radius = 28,
  padding = 20,
  className = "",
  style,
  children,
  ...props
}: SurfaceProps) {
  const innerRadius = Math.max(0, radius - padding);
  const geometryStyle = {
    "--surface-radius": `${radius}px`,
    "--surface-padding": `${padding}px`,
    "--surface-inner-radius": `${innerRadius}px`,
    borderRadius: "var(--surface-radius)",
    padding: "var(--surface-padding)",
    ...style,
  } as CSSProperties;

  return (
    <Component
      className={`border ${ELEVATION_CLASSES[elevation]} ${className}`.trim()}
      style={geometryStyle}
      {...props}
    >
      {children}
    </Component>
  );
}

export function SurfaceInset({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return <div className={`surface-inner ${className}`.trim()} {...props} />;
}
