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
  const separatorIndex = eyebrow?.indexOf(" · ") ?? -1;

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()} {...props}>
      {eyebrow ? (
        <span className="font-mono text-[length:var(--text-meta)] tabular-nums text-muted">
          {separatorIndex > 0 ? (
            <>
              <span className="text-accent">
                {eyebrow.slice(0, separatorIndex)}
              </span>
              <span>{eyebrow.slice(separatorIndex)}</span>
            </>
          ) : (
            <span className="text-accent">{eyebrow}</span>
          )}
        </span>
      ) : null}
      <h2
        id={headingId}
        className="font-sans font-medium tracking-[-0.02em] text-foreground"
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
