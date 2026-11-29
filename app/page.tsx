import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroAtmosphere } from "@/components/ui/hero-atmosphere";
import { Navbar } from "@/components/ui/navbar";
import { Surface, SurfaceInset } from "@/components/ui/surface";
import { loadPortfolio } from "./portfolio-data";

const PORTFOLIO_NAV_ITEMS = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Actividades", href: "#actividades" },
  { label: "Trayectoria", href: "#trayectoria" },
] as const;

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 shrink-0"
    >
      <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" />
    </svg>
  );
}

export default function Home() {
  const portfolio = loadPortfolio();
  const { vukio, technologies } = portfolio;

  return (
    <div className="min-h-dvh text-foreground">
      <div className="sticky top-0 z-40 mx-auto w-full max-w-5xl px-6 pt-4 sm:px-10 sm:pt-6">
        <Navbar
          items={PORTFOLIO_NAV_ITEMS}
          cta={{
            label: "Redes y contacto ↗",
            href: "https://linktree.vukio.dev",
            external: true,
          }}
        />
      </div>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-12 sm:px-10 sm:py-16">
        <header
          aria-labelledby="vukio-hero-heading"
          className="relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-[36px] border border-border-subtle bg-surface-1 p-6 sm:p-8"
        >
          <HeroAtmosphere />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <Badge tone="emerald">
              {vukio.alias} · {vukio.domain}
            </Badge>
            <Badge tone="mono">{vukio.location}</Badge>
          </div>

          <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <Surface
              elevation={2}
              radius={32}
              padding={8}
              className="shrink-0 border-2 border-border-strong"
            >
              <SurfaceInset className="overflow-hidden border border-border-strong">
                <Image
                  src={vukio.portraitSrc}
                  alt={vukio.portraitAlt}
                  width={192}
                  height={192}
                  preload
                  unoptimized={!vukio.portraitSrc.startsWith("/")}
                  sizes="(max-width: 640px) 144px, 176px"
                  className="block size-36 object-cover sm:size-44"
                />
              </SurfaceInset>
            </Surface>

            <div className="flex flex-1 flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <h1
                  id="vukio-hero-heading"
                  className="font-sans font-bold tracking-tight text-foreground"
                  style={{ fontSize: "var(--text-display)", lineHeight: 1.08 }}
                >
                  {vukio.fullName}
                </h1>
                <p className="font-mono text-sm font-medium text-accent">
                  {vukio.headline}
                </p>
              </div>

              <p
                className="max-w-3xl text-foreground-secondary"
                style={{ fontSize: "var(--text-body-lg)", lineHeight: 1.6 }}
              >
                {vukio.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  variant="secondary"
                  href={vukio.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Ver CV (PDF · EN)</span>
                  <ArrowUpRightIcon />
                </Button>
              </div>
            </div>
          </div>

          <Surface
            elevation={2}
            radius={16}
            padding={12}
            className="relative z-10 flex flex-col gap-2.5 bg-surface-2/80 backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="font-mono text-xs font-medium text-accent">
                Tecnologías
              </span>
              <span className="font-mono text-xs text-muted">
                Sistemas · Cloud-native · Software libre
              </span>
            </div>

            <div className="carousel-fade overflow-hidden py-1">
              <div className="carousel-track flex w-max items-center">
                <div className="flex shrink-0 items-center gap-2.5 pr-2.5">
                  <ul
                    aria-label="Tecnologías"
                    className="flex shrink-0 items-center gap-2.5"
                  >
                    {technologies.map((tech) => (
                      <li key={tech.id} className="shrink-0">
                        <Badge>{tech.name}</Badge>
                      </li>
                    ))}
                  </ul>
                  {technologies.map((tech) => (
                    <Badge
                      key={`${tech.id}-repeat`}
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      {tech.name}
                    </Badge>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-2.5 pr-2.5"
                >
                  {technologies.map((tech) => (
                    <Badge key={`${tech.id}-clone-a`} className="shrink-0">
                      {tech.name}
                    </Badge>
                  ))}
                  {technologies.map((tech) => (
                    <Badge key={`${tech.id}-clone-b`} className="shrink-0">
                      {tech.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Surface>
        </header>
      </main>
    </div>
  );
}
