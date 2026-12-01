import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant = "primary-radial" | "secondary" | "ghost";

interface ButtonSharedProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

export type ButtonAsButtonProps = ButtonSharedProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonSharedProps> & {
    href?: undefined;
  };

export type ButtonAsAnchorProps = ButtonSharedProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof ButtonSharedProps | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

const BASE_CLASSES =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] px-4 py-2 font-sans text-sm font-medium leading-none transition-[transform,background-color,color,border-color] duration-150 ease-brand active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none motion-reduce:active:scale-100";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "primary-radial":
    "group relative isolate overflow-hidden border border-border-strong bg-accent-strong text-on-accent",
  secondary:
    "border border-border-default bg-surface-2 text-foreground hover:border-border-strong hover:bg-surface-3",
  ghost:
    "border border-transparent bg-transparent text-foreground-secondary hover:border-border-subtle hover:bg-accent-soft hover:text-foreground",
};

/**
 * Domain-agnostic interactive pill button and CTA primitive.
 * Reserves the Linktree-derived circular center-fill hover exclusively for `primary-radial`.
 */
export function Button(props: ButtonProps) {
  const { variant = "secondary", className = "", children } = props;
  const combinedClassName =
    `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  const innerContent =
    variant === "primary-radial" ? (
      <>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-accent-radial transition-transform duration-300 ease-brand group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
        />
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </>
    ) : (
      children
    );

  if (typeof props.href === "string") {
    const {
      href,
      variant: _variant,
      className: _className,
      children: _children,
      ...anchorProps
    } = props;
    void _variant;
    void _className;
    void _children;

    return (
      <a href={href} className={combinedClassName} {...anchorProps}>
        {innerContent}
      </a>
    );
  }

  const {
    type = "button",
    variant: _variant,
    className: _className,
    children: _children,
    ...buttonProps
  } = props;
  void _variant;
  void _className;
  void _children;

  return (
    <button type={type} className={combinedClassName} {...buttonProps}>
      {innerContent}
    </button>
  );
}
