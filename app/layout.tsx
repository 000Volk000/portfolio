import type { Metadata } from "next";
import { Red_Hat_Display, Red_Hat_Mono } from "next/font/google";
import { AmbientBackdrop } from "@/components/ui/ambient-backdrop";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(_){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://vukio.dev"),
  title: {
    default: "Darío Martínez Kostyuk (Vukio) — Ingeniería de Sistemas y Software",
    template: "%s | Darío Martínez Kostyuk (vukio.dev)",
  },
  description:
    "Portfolio de ingeniería de Darío Martínez Kostyuk (Vukio) en vukio.dev: Rust, Kubernetes, Linux e infraestructura autoalojada.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Darío Martínez Kostyuk", url: "https://vukio.dev" }],
  creator: "Darío Martínez Kostyuk (Vukio)",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://vukio.dev",
    siteName: "Darío Martínez Kostyuk · vukio.dev",
    title: "Darío Martínez Kostyuk (Vukio) — Ingeniería de Sistemas y Software",
    description:
      "Portfolio de ingeniería de Darío Martínez Kostyuk (Vukio) en vukio.dev: Rust, Kubernetes, Linux e infraestructura autoalojada.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${redHatDisplay.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="relative min-h-dvh flex flex-col bg-canvas text-foreground font-sans">
        <AmbientBackdrop />
        <div className="relative z-10 flex min-h-dvh flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
