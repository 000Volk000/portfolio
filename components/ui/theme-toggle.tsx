"use client";

import {
  type ComponentPropsWithoutRef,
  useEffect,
  useSyncExternalStore,
} from "react";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "theme";
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredTheme(): ThemeMode | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getThemeSnapshot(): ThemeMode {
  if (typeof window === "undefined") return "light";

  const stored = readStoredTheme();
  if (stored) return stored;

  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;

  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);

  if (typeof window === "undefined") {
    return () => {
      listeners.delete(callback);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);

  const mediaQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

  const handleMediaChange = () => {
    if (!readStoredTheme()) {
      callback();
    }
  };

  if (mediaQuery && typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handleMediaChange);
  }

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
    if (mediaQuery && typeof mediaQuery.removeEventListener === "function") {
      mediaQuery.removeEventListener("change", handleMediaChange);
    }
  };
}

export interface ThemeToggleProps
  extends Omit<ComponentPropsWithoutRef<"button">, "onClick" | "children"> {
  label?: string;
}

/**
 * Accessible dual-mode theme switcher defaulting to system `prefers-color-scheme`,
 * persisting manual overrides, and blurring outgoing sun/moon icons (`blur(4px)`).
 */
export function ThemeToggle({
  label = "Alternar modo oscuro",
  className = "",
  ...props
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const isDark = theme === "dark";

  useEffect(() => {
    const stored = readStoredTheme();
    if (stored && document.documentElement.dataset.theme !== stored) {
      document.documentElement.dataset.theme = stored;
    }
  }, [theme]);

  function handleToggle() {
    const nextTheme: ThemeMode = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Root attribute still updates live when browser storage is unavailable.
    }
    notifyListeners();
  }

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isDark}
      suppressHydrationWarning
      onClick={handleToggle}
      className={`inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-default bg-surface-2 text-foreground transition-[transform,background-color,color,border-color] duration-300 ease-brand hover:border-border-strong hover:bg-surface-3 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring-focus motion-reduce:transition-none motion-reduce:active:scale-100 ${className}`.trim()}
      {...props}
    >
      <span className="relative inline-flex size-4 items-center justify-center">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            opacity: isDark ? 0 : 1,
            filter: isDark ? "blur(4px)" : "blur(0px)",
            transform: isDark
              ? "scale(0.75) rotate(-30deg)"
              : "scale(1) rotate(0deg)",
          }}
          className="absolute inset-0 size-4 transition-[opacity,filter,transform] duration-300 ease-brand motion-reduce:transition-none"
        >
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.75V3M8 13V14.25M1.75 8H3M13 8H14.25M3.58 3.58L4.46 4.46M11.54 11.54L12.42 12.42M12.42 3.58L11.54 4.46M4.46 11.54L3.58 12.42" />
        </svg>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth={1.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            opacity: isDark ? 1 : 0,
            filter: isDark ? "blur(0px)" : "blur(4px)",
            transform: isDark
              ? "scale(1) rotate(0deg)"
              : "scale(0.75) rotate(30deg)",
          }}
          className="absolute inset-0 size-4 transition-[opacity,filter,transform] duration-300 ease-brand motion-reduce:transition-none"
        >
          <path d="M13.25 9.85A5.5 5.5 0 0 1 6.15 2.75a5.5 5.5 0 1 0 7.1 7.1Z" />
        </svg>
      </span>
    </button>
  );
}
