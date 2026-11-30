"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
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

const linkClassName =
  "inline-flex items-center whitespace-nowrap rounded-full font-sans text-sm font-medium text-foreground-secondary transition-[background-color,color,transform] duration-300 ease-brand hover:bg-accent-soft hover:text-foreground active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none motion-reduce:active:scale-100";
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
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const brandLinkClassName =
    "inline-flex shrink-0 items-center rounded-full px-2 py-1.5 transition-opacity duration-300 ease-brand hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none md:px-3 max-md:[&>*>*:not(:first-child)]:hidden";

  return (
    <nav
      ref={navRef}
      aria-label={navAriaLabel}
      className={`relative flex flex-nowrap items-center justify-between gap-1.5 rounded-full border border-border-default bg-glass p-1.5 backdrop-blur-md sm:gap-3 sm:p-2 ${className}`.trim()}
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

      <ul className="hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} className={`${linkClassName} px-3.5 py-2`}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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

        {items.length > 0 ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-[background-color,transform] duration-300 ease-brand hover:bg-accent-soft active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none motion-reduce:active:scale-100 md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        ) : null}
      </div>

      {open ? (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-50 mt-2 rounded-[26px] border border-border-default bg-glass p-2 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`${linkClassName} w-full px-4 py-3 text-base`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
