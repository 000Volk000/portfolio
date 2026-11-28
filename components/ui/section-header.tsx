import type { ComponentPropsWithoutRef, ReactNode } from "react";

export interface SectionHeaderProps extends ComponentPropsWithoutRef<"div"> {
  /** Monospaced section index or contextual eyebrow. */
  eyebrow?: string;
  /** Primary section heading. */
  title: string;
  /** Optional id bound to the heading for parent <section aria-labelledby>. */
  headingId?: string;
  /** Optional introductory copy rendered below the heading. */
  description?: ReactNode;
}

/**
 * Domain-agnostic section heading pairing a Red Hat Mono index with a fluid Red Hat Display h2.
 */
export function SectionHeader({
  eyebrow,
  title,
  headingId,
  description,
  className = "",
  ...props
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()} {...props}>
      {eyebrow ? (
        <span className="font-mono text-[length:var(--text-meta)] text-accent">
          {eyebrow}
        </span>
      ) : null}
      <h2
        id={headingId}
        className="font-sans font-bold tracking-tight text-foreground"
        style={{ fontSize: "var(--text-h2)", lineHeight: 1.2 }}
      >
        {title}
      </h2>
      {description ? (
        <p
          className="max-w-3xl text-sm text-foreground-secondary"
          style={{ lineHeight: 1.6 }}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
