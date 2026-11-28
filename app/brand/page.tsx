import type { Metadata } from "next";
import { BrandMark, BrandMonogram } from "@/components/ui/brand-mark";
import { Button } from "@/components/ui/button";
import { HeroAtmosphere } from "@/components/ui/hero-atmosphere";
import { Navbar } from "@/components/ui/navbar";
import { Surface, SurfaceInset } from "@/components/ui/surface";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export const metadata: Metadata = {
  title: "Espécimen de Marca",
  description:
    "Sistema de diseño botánico dual en OKLCH, tipografía fluida y geometría concéntrica de Darío Martínez Kostyuk (vukio.dev).",
  alternates: {
    canonical: "/brand",
  },
};

const BRAND_RAMP = [
  { step: "50", token: "--brand-50", value: "oklch(0.98 0.01 157)" },
  { step: "100", token: "--brand-100", value: "oklch(0.95 0.022 157)" },
  { step: "200", token: "--brand-200", value: "oklch(0.9 0.042 157)" },
  { step: "300", token: "--brand-300", value: "oklch(0.82 0.078 157.1)" },
  { step: "400", token: "--brand-400", value: "oklch(0.72 0.12 157.1)" },
  { step: "500", token: "--brand-500", value: "oklch(0.556 0.109 157.1)" },
  { step: "600", token: "--brand-600", value: "oklch(0.45 0.092 157.1)" },
  { step: "700", token: "--brand-700", value: "oklch(0.344 0.066 157.2)" },
  { step: "800", token: "--brand-800", value: "oklch(0.26 0.052 157)" },
  { step: "900", token: "--brand-900", value: "oklch(0.2 0.032 157)" },
  { step: "950", token: "--brand-950", value: "oklch(0.145 0.016 157)" },
] as const;

const SURFACE_ELEVATIONS = [
  {
    elevation: 1 as const,
    name: "Superficie 1",
    token: "--bg-surface-1",
    note: "Elevación base para tarjetas y bloques técnicos sobre el lienzo.",
  },
  {
    elevation: 2 as const,
    name: "Superficie 2",
    token: "--bg-surface-2",
    note: "Contenedores anidados, cabeceras de bloque y marcos interactivos.",
  },
  {
    elevation: 3 as const,
    name: "Superficie 3",
    token: "--bg-surface-3",
    note: "Cota superior de elevación progresiva en modo oscuro sin sombras.",
  },
] as const;

const STATUS_SWATCHES = [
  {
    label: "Activo",
    detail: "production · self-hosted · open-source",
    className:
      "border-status-live-border bg-status-live-bg text-status-live-fg",
  },
  {
    label: "En progreso",
    detail: "wip",
    className: "border-status-wip-border bg-status-wip-bg text-status-wip-fg",
  },
  {
    label: "Archivado",
    detail: "archived",
    className:
      "border-status-archived-border bg-status-archived-bg text-status-archived-fg",
  },
] as const;

const NESTED_GEOMETRY_EXAMPLES = [
  {
    title: "Tarjeta técnica estándar",
    formula: "28px − 20px = 8px",
    radius: 28,
    padding: 20,
    elevation: 1 as const,
    insetNote:
      "Bloque interior con radio concéntrico de 8px derivado automáticamente de --surface-inner-radius.",
  },
  {
    title: "Panel destacado de arquitectura",
    formula: "32px − 16px = 16px",
    radius: 32,
    padding: 16,
    elevation: 2 as const,
    insetNote:
      "Marco amplio con relleno compacto de 16px y esquinas interiores concéntricas de 16px.",
  },
] as const;

const TYPOGRAPHY_SCALE = [
  {
    role: "Titular de portada",
    family: "Red Hat Display · 700",
    spec: "clamp(2.25rem, 1.65rem + 2.6vw, 3.75rem)",
    sizeVar: "--text-display",
    lineHeight: 1.08,
    sample: "Ingeniería de sistemas resilientes sobre Linux y Kubernetes",
    mono: false,
    weightClass: "font-bold tracking-tight text-foreground",
  },
  {
    role: "Encabezado de sección",
    family: "Red Hat Display · 700",
    spec: "clamp(1.45rem, 1.2rem + 1.05vw, 2.05rem)",
    sizeVar: "--text-h2",
    lineHeight: 1.2,
    sample: "Arquitectura declarativa y servicios autoalojados",
    mono: false,
    weightClass: "font-bold tracking-tight text-foreground",
  },
  {
    role: "Cuerpo técnico",
    family: "Red Hat Display · 400",
    spec: "clamp(0.96875rem, 0.94rem + 0.14vw, 1.0625rem)",
    sizeVar: "--text-body",
    lineHeight: 1.65,
    sample:
      "Lectura serena y accesible tanto en lienzo blanco luminoso como en pino obsidiana, sin depender de capturas comerciales.",
    mono: false,
    weightClass: "font-normal text-foreground-secondary",
  },
  {
    role: "Metadatos monoespaciados",
    family: "Red Hat Mono · 500",
    spec: "clamp(0.78rem, 0.75rem + 0.12vw, 0.85rem)",
    sizeVar: "--text-meta",
    lineHeight: 1.5,
    sample: "rust · kubernetes · talos-linux · 2024—presente · self-hosted",
    mono: true,
    weightClass: "font-medium text-accent",
  },
] as const;

const SPECIMEN_NAV_ITEMS = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Trayectoria", href: "#trayectoria" },
  { label: "Especialidades", href: "#especialidades" },
] as const;

export default function BrandSpecimenPage() {
  return (
    <div className="min-h-dvh bg-canvas text-foreground">
      <div className="sticky top-0 z-40 mx-auto w-full max-w-5xl px-6 pt-4 sm:px-10 sm:pt-6">
        <Navbar
          items={SPECIMEN_NAV_ITEMS}
          cta={{
            label: "Redes y contacto ↗",
            href: "https://linktree.vukio.dev",
            external: true,
          }}
        />
      </div>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-12 sm:px-10 sm:py-16">
        <header
          aria-labelledby="brand-identity-heading"
          className="relative isolate flex flex-col gap-8 overflow-hidden rounded-[36px] border border-border-subtle bg-surface-1 p-5"
        >
          <HeroAtmosphere />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <BrandMark showMonogram className="text-xl" />
            <span className="rounded-full border border-border-default bg-accent-soft px-3.5 py-1 font-mono text-[length:var(--text-meta)] font-medium text-accent">
              00 · Espécimen de marca · es
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            <h1
              id="brand-identity-heading"
              className="font-sans font-bold tracking-tight text-foreground"
              style={{ fontSize: "var(--text-display)", lineHeight: 1.08 }}
            >
              Darío Martínez Kostyuk
            </h1>
            <p
              className="max-w-3xl text-foreground-secondary"
              style={{ fontSize: "var(--text-body-lg)", lineHeight: 1.6 }}
            >
              Identidad profesional principal respaldada por el alias técnico{" "}
              <strong className="font-semibold text-foreground">Vukio</strong>{" "}
              (<span className="font-mono text-accent">vukio.dev</span>) para
              ingeniería de sistemas, Rust, Kubernetes, Linux e infraestructura
              autoalojada.
            </p>
          </div>

          <Surface
            elevation={2}
            radius={16}
            padding={12}
            className="relative z-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <BrandMonogram className="size-10" />
                <div>
                  <p className="font-sans text-sm font-semibold text-foreground">
                    Monograma de navegador{" "}
                    <code className="font-mono text-accent">v_</code> y firma{" "}
                    <code className="font-mono text-accent">vukio.dev</code>
                  </p>
                  <p className="text-xs text-muted">
                    Aislados en un único módulo de marca sin símbolos heredados
                    de Linktree.
                  </p>
                </div>
              </div>
              <SurfaceInset className="border border-border-subtle bg-surface-2 px-3 py-1.5 font-mono text-xs text-foreground-secondary">
                https://vukio.dev · lang=&quot;es&quot;
              </SurfaceInset>
            </div>
          </Surface>
        </header>

        <section
          aria-labelledby="palette-surfaces-heading"
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[length:var(--text-meta)] text-accent">
              01 · Color perceptual · hue ≈ 157°
            </span>
            <h2
              id="palette-surfaces-heading"
              className="font-sans font-bold tracking-tight text-foreground"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.2 }}
            >
              Paleta botánica y superficies
            </h2>
            <p className="max-w-3xl text-sm text-foreground-secondary">
              Escala monocroma en <code className="font-mono">oklch()</code>{" "}
              derivada de Linktree con lienzo blanco luminoso en modo claro y
              pino obsidiana en modo oscuro mediante superficies progresivamente
              más claras y bordes con canal alfa.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {BRAND_RAMP.map((swatch) => (
              <Surface
                key={swatch.step}
                elevation={1}
                radius={20}
                padding={12}
                className="flex flex-col gap-2.5"
              >
                <SurfaceInset
                  className="h-12 w-full border border-border-subtle"
                  style={{ backgroundColor: `var(${swatch.token})` }}
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-xs font-semibold text-foreground">
                    brand-{swatch.step}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {swatch.value}
                  </span>
                </div>
              </Surface>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SURFACE_ELEVATIONS.map((item) => (
              <Surface
                key={item.elevation}
                elevation={item.elevation}
                radius={28}
                padding={20}
                className="flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-sans text-base font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {item.token}
                  </span>
                </div>
                <p className="text-sm text-foreground-secondary">{item.note}</p>
              </Surface>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Surface
              elevation={1}
              radius={28}
              padding={20}
              className="flex flex-col gap-3"
            >
              <h3 className="font-sans text-sm font-semibold text-foreground">
                Estados operativos semánticos
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {STATUS_SWATCHES.map((status) => (
                  <span
                    key={status.label}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium ${status.className}`}
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                    <span>{status.label}</span>
                    <span className="opacity-75">({status.detail})</span>
                  </span>
                ))}
              </div>
            </Surface>

            <Surface
              elevation={1}
              radius={28}
              padding={20}
              className="flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-sans text-sm font-semibold text-foreground">
                  Gradiente interpolado en OKLCH
                </h3>
                <code className="font-mono text-xs text-muted">
                  linear-gradient(135deg in oklch, …)
                </code>
              </div>
              <SurfaceInset
                className="h-12 w-full border border-border-subtle"
                style={{ backgroundImage: "var(--gradient-brand)" }}
              />
            </Surface>
          </div>
        </section>

        <section
          aria-labelledby="nested-geometry-heading"
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[length:var(--text-meta)] text-accent">
              02 · Radios anidados · r_inner = r_outer - padding
            </span>
            <h2
              id="nested-geometry-heading"
              className="font-sans font-bold tracking-tight text-foreground"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.2 }}
            >
              Geometría concéntrica de superficies
            </h2>
            <p className="max-w-3xl text-sm text-foreground-secondary">
              Cada contenedor <code className="font-mono">Surface</code> calcula
              su radio interior exacto restando el relleno al radio exterior
              para mantener curvaturas paralelas sin pellizcos ópticos.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {NESTED_GEOMETRY_EXAMPLES.map((example) => (
              <Surface
                key={example.formula}
                elevation={example.elevation}
                radius={example.radius}
                padding={example.padding}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-sans text-base font-semibold text-foreground">
                    {example.title}
                  </h3>
                  <code className="rounded-full border border-border-default bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
                    {example.formula}
                  </code>
                </div>
                <SurfaceInset className="border border-border-default bg-surface-3 p-4 text-sm text-foreground-secondary">
                  {example.insetNote}
                </SurfaceInset>
              </Surface>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="typography-scale-heading"
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[length:var(--text-meta)] text-accent">
              03 · Tipografía fluida · Red Hat Display + Red Hat Mono
            </span>
            <h2
              id="typography-scale-heading"
              className="font-sans font-bold tracking-tight text-foreground"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.2 }}
            >
              Escala tipográfica fluida
            </h2>
            <p className="max-w-3xl text-sm text-foreground-secondary">
              Continuidad editorial con Linktree mediante{" "}
              <strong className="font-semibold text-foreground">
                Red Hat Display
              </strong>{" "}
              combinada con{" "}
              <strong className="font-semibold text-foreground">
                Red Hat Mono
              </strong>{" "}
              para metadatos técnicos, intervalos temporales y estados
              operativos.
            </p>
          </div>

          <Surface
            elevation={1}
            radius={28}
            padding={20}
            className="flex flex-col divide-y divide-border-subtle"
          >
            {TYPOGRAPHY_SCALE.map((item) => (
              <div
                key={item.role}
                className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                  <span className="font-semibold text-foreground-secondary">
                    {item.role} · {item.family}
                  </span>
                  <code>{item.spec}</code>
                </div>
                <p
                  className={`${item.mono ? "font-mono" : "font-sans"} ${item.weightClass}`}
                  style={{
                    fontSize: `var(${item.sizeVar})`,
                    lineHeight: item.lineHeight,
                  }}
                >
                  {item.sample}
                </p>
              </div>
            ))}
          </Surface>
        </section>

        <section
          aria-labelledby="interactive-controls-heading"
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[length:var(--text-meta)] text-accent">
              04 · Interacción · cubic-bezier(0.23, 1, 0.32, 1)
            </span>
            <h2
              id="interactive-controls-heading"
              className="font-sans font-bold tracking-tight text-foreground"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.2 }}
            >
              Botones y movimiento táctil
            </h2>
            <p className="max-w-3xl text-sm text-foreground-secondary">
              Píldoras monocromas con respuesta activa{" "}
              <code className="font-mono">scale(0.97)</code>, relleno circular
              radial reservado exclusivamente al CTA principal hacia Linktree y
              grosor de iconos calibrado según el peso tipográfico adyacente.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Surface
              elevation={1}
              radius={28}
              padding={20}
              className="flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="font-sans text-base font-semibold text-foreground">
                  Variantes de botón
                </h3>
                <p className="text-sm text-foreground-secondary">
                  Tres jerarquías sobre tokens botánicos sin colores de marcas
                  externas ni sombras proyectadas.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary-radial">
                  <span>Primario radial</span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    stroke="currentColor"
                    strokeWidth={1.85}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3.5"
                  >
                    <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" />
                  </svg>
                </Button>
                <Button variant="secondary">Acción secundaria</Button>
                <Button variant="ghost">Acción fantasma</Button>
              </div>
              <SurfaceInset className="flex items-center justify-between gap-3 border border-border-subtle bg-surface-2 px-3.5 py-2.5">
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-xs font-semibold text-foreground">
                    Conmutador de tema persistente
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    prefers-color-scheme · filter: blur(4px)
                  </span>
                </div>
                <ThemeToggle />
              </SurfaceInset>
            </Surface>

            <Surface
              elevation={1}
              radius={28}
              padding={20}
              className="flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="font-sans text-base font-semibold text-foreground">
                  Calibración óptica de trazos SVG
                </h3>
                <p className="text-sm text-foreground-secondary">
                  Cada icono iguala su <code className="font-mono">stroke-width</code>{" "}
                  al peso del texto contiguo.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <SurfaceInset className="flex items-center justify-between border border-border-subtle bg-surface-2 px-3.5 py-2">
                  <span className="inline-flex items-center gap-2 font-sans text-sm font-normal text-foreground-secondary">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4 text-accent"
                    >
                      <circle cx="8" cy="8" r="5.5" />
                    </svg>
                    Cuerpo regular (400)
                  </span>
                  <code className="font-mono text-xs text-muted">1.5px</code>
                </SurfaceInset>
                <SurfaceInset className="flex items-center justify-between border border-border-subtle bg-surface-2 px-3.5 py-2">
                  <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      stroke="currentColor"
                      strokeWidth={1.85}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4 text-accent"
                    >
                      <rect x="3" y="3" width="10" height="10" rx="3" />
                    </svg>
                    Control seminegrita (600)
                  </span>
                  <code className="font-mono text-xs text-muted">1.85px</code>
                </SurfaceInset>
                <SurfaceInset className="flex items-center justify-between border border-border-subtle bg-surface-2 px-3.5 py-2">
                  <span className="inline-flex items-center gap-2 font-sans text-sm font-bold text-foreground">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      stroke="currentColor"
                      strokeWidth={2.25}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4 text-accent"
                    >
                      <path d="M3.5 8H12.5M8 3.5V12.5" />
                    </svg>
                    Titular negrita (700)
                  </span>
                  <code className="font-mono text-xs text-muted">2.25px</code>
                </SurfaceInset>
              </div>
            </Surface>
          </div>
        </section>
      </main>
    </div>
  );
}
