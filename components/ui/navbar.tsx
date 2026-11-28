import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarCta {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavbarProps extends ComponentPropsWithoutRef<"nav"> {
  brandHref?: string;
  navAriaLabel?: string;
  items: readonly NavItem[];
  cta?: NavbarCta;
}

/**
 * Domain-agnostic frosted translucent navigation bar with concentric pill controls,
 * theme switcher, and primary radial CTA slot.
 */
export function Navbar({
  brandHref = "/",
  navAriaLabel = "Navegación principal",
  items,
  cta,
  className = "",
  ...props
}: NavbarProps) {
  const brandLinkClassName =
    "inline-flex items-center rounded-full px-3 py-1.5 transition-opacity duration-300 ease-brand hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none";

  return (
    <nav
      aria-label={navAriaLabel}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-[26px] border border-border-default bg-glass p-2 backdrop-blur-md sm:rounded-full ${className}`.trim()}
      {...props}
    >
      {brandHref.startsWith("/") ? (
        <Link href={brandHref} className={brandLinkClassName}>
          <BrandMark showMonogram className="text-base" />
        </Link>
      ) : (
        <a href={brandHref} className={brandLinkClassName}>
          <BrandMark showMonogram className="text-base" />
        </a>
      )}

      <ul className="flex flex-wrap items-center gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="inline-flex items-center rounded-full px-3.5 py-2 font-sans text-sm font-medium text-foreground-secondary transition-[background-color,color,transform] duration-300 ease-brand hover:bg-accent-soft hover:text-foreground active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        {cta ? (
          <Button
            variant="primary-radial"
            href={cta.href}
            {...(cta.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {cta.label}
          </Button>
        ) : null}
      </div>
    </nav>
  );
}
