import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import nextConfig from "../../next.config";
import BrandSpecimenPage from "./page";

describe("/brand living specimen (Seam 1)", () => {
  test("presents Darío Martínez Kostyuk, his portrait photo, and the vukio.dev signature in Spanish without Linktree V-tree graphics", () => {
    const { container } = render(<BrandSpecimenPage />);

    const heading = screen.getByRole("heading", {
      level: 1,
      name: /Darío Martínez Kostyuk/i,
    });
    expect(heading).toBeDefined();

    const heroHeader = heading.closest("header");
    expect(heroHeader).not.toBeNull();
    const portrait = within(heroHeader!).getByRole("img", {
      name: /Retrato de Darío Martínez Kostyuk/i,
    });
    expect(portrait.getAttribute("src")).toContain("dario-asl.jpg");

    const main = screen.getByRole("main");
    expect(main.textContent).toContain("vukio.dev");
    expect(main.textContent).toContain("v_");
    expect(main.textContent?.toLowerCase()).not.toContain("v-tree");

    const links = Array.from(container.querySelectorAll("a"));
    const forbiddenSocialHosts = [
      "linkedin.com",
      "x.com",
      "twitter.com",
      "bsky.app",
      "mailto:",
    ];
    for (const link of links) {
      const href = link.getAttribute("href") ?? "";
      for (const host of forbiddenSocialHosts) {
        expect(href).not.toContain(host);
      }
    }
  });

  test("renders dual-mode botanical oklch color ramp, semantic statuses, and progressive surface elevations", () => {
    render(<BrandSpecimenPage />);

    const paletteSection = screen.getByRole("region", {
      name: /Paleta botánica y superficies/i,
    });
    const scoped = within(paletteSection);

    expect(scoped.getByText(/oklch\(0\.344 0\.066 157\.2\)/i)).toBeDefined();
    expect(scoped.getByText(/oklch\(0\.556 0\.109 157\.1\)/i)).toBeDefined();
    expect(scoped.getByText(/oklch\(0\.145 0\.016 157\)/i)).toBeDefined();

    expect(scoped.getByText("Superficie 1")).toBeDefined();
    expect(scoped.getByText("Superficie 2")).toBeDefined();
    expect(scoped.getByText("Superficie 3")).toBeDefined();

    expect(scoped.getByText("Activo")).toBeDefined();
    expect(scoped.getByText("En progreso")).toBeDefined();
    expect(scoped.getByText("Archivado")).toBeDefined();
    expect(scoped.getByText(/in oklch/i)).toBeDefined();
  });

  test("showcases concentric nested-radius surface geometry, horizontal edge-fade strip, and all 7 fluid typography scale tokens", () => {
    render(<BrandSpecimenPage />);

    const geometrySection = screen.getByRole("region", {
      name: /Geometría concéntrica de superficies/i,
    });
    const geometryScoped = within(geometrySection);
    expect(geometryScoped.getByText(/r_inner = r_outer - padding/i)).toBeDefined();
    expect(geometryScoped.getByText(/28px − 20px = 8px/i)).toBeDefined();
    expect(geometryScoped.getByText(/32px − 16px = 16px/i)).toBeDefined();
    expect(
      geometryScoped.getByText(/Tira horizontal con desvanecimiento lateral/i),
    ).toBeDefined();
    const marqueeTrack = geometrySection.querySelector(".carousel-track");
    expect(marqueeTrack).not.toBeNull();
    expect(
      marqueeTrack!.querySelectorAll("[aria-hidden='true']").length,
    ).toBeGreaterThan(0);

    const typographySection = screen.getByRole("region", {
      name: /Escala tipográfica fluida/i,
    });
    const typeScoped = within(typographySection);
    expect(typeScoped.getAllByText(/Red Hat Display/i).length).toBeGreaterThan(
      0,
    );
    expect(typeScoped.getAllByText(/Red Hat Mono/i).length).toBeGreaterThan(0);

    for (const token of [
      "--text-display",
      "--text-h1",
      "--text-h2",
      "--text-h3",
      "--text-body-lg",
      "--text-body",
      "--text-meta",
    ]) {
      expect(typeScoped.getByText(new RegExp(`${token}(?![-a-z])`))).toBeDefined();
    }
  });

  test("showcases interactive primary-radial, secondary, and ghost buttons with calibrated icon stroke weights", () => {
    render(<BrandSpecimenPage />);

    const controlsSection = screen.getByRole("region", {
      name: /Botones y movimiento táctil/i,
    });
    const scoped = within(controlsSection);

    const primaryBtn = scoped.getByRole("button", { name: /Primario radial/i });
    const secondaryBtn = scoped.getByRole("button", {
      name: /Acción secundaria/i,
    });
    const ghostBtn = scoped.getByRole("button", { name: /Acción fantasma/i });

    expect(primaryBtn.getAttribute("type")).toBe("button");
    expect(secondaryBtn.getAttribute("type")).toBe("button");
    expect(ghostBtn.getAttribute("type")).toBe("button");

    const strokeWidths = Array.from(controlsSection.querySelectorAll("svg"))
      .map((svg) => Number(svg.getAttribute("stroke-width")))
      .filter((n) => !Number.isNaN(n) && n > 0);

    expect(strokeWidths).toContain(1.5);
    expect(strokeWidths).toContain(1.85);
    expect(strokeWidths).toContain(2.25);
  });

  test("defaults theme toggle to system prefers-color-scheme without SSR inline light-icon flash and persists across reloads", () => {
    const originalMatchMedia = window.matchMedia;
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;

    const ssrHtml = renderToStaticMarkup(<BrandSpecimenPage />);
    const ssrDoc = new DOMParser().parseFromString(ssrHtml, "text/html");
    const ssrToggle = ssrDoc.querySelector(
      "button[aria-label='Alternar modo oscuro']",
    );
    expect(ssrToggle).not.toBeNull();
    for (const icon of Array.from(ssrToggle!.querySelectorAll("svg"))) {
      expect(icon.getAttribute("style")).toBeNull();
    }

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-color-scheme: dark)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const firstMount = render(<BrandSpecimenPage />);
      const toggle = screen.getAllByRole("button", {
        name: /Alternar modo oscuro/i,
      })[0];

      expect(toggle.getAttribute("aria-pressed")).toBe("true");

      fireEvent.click(toggle);

      expect(toggle.getAttribute("aria-pressed")).toBe("false");
      expect(document.documentElement.dataset.theme).toBe("light");
      expect(window.localStorage.getItem("theme")).toBe("light");

      fireEvent.click(toggle);

      expect(toggle.getAttribute("aria-pressed")).toBe("true");
      expect(document.documentElement.dataset.theme).toBe("dark");
      expect(window.localStorage.getItem("theme")).toBe("dark");

      fireEvent.click(toggle);
      expect(window.localStorage.getItem("theme")).toBe("light");

      firstMount.unmount();
      delete document.documentElement.dataset.theme;

      render(<BrandSpecimenPage />);
      const reloadedToggle = screen.getAllByRole("button", {
        name: /Alternar modo oscuro/i,
      })[0];

      expect(reloadedToggle.getAttribute("aria-pressed")).toBe("false");
      expect(document.documentElement.dataset.theme).toBe("light");
    } finally {
      window.matchMedia = originalMatchMedia;
      window.localStorage.clear();
      delete document.documentElement.dataset.theme;
    }
  });

  test("renders frosted navigation bar with brand mark, section anchors, theme toggle, and exclusive Linktree radial CTA", () => {
    const { container } = render(<BrandSpecimenPage />);

    const nav = screen.getByRole("navigation", {
      name: /Navegación principal/i,
    });
    const scoped = within(nav);

    expect(scoped.getByRole("link", { name: /vukio\.dev/i })).toBeDefined();

    expect(
      scoped.getByRole("link", { name: "Proyectos" }).getAttribute("href"),
    ).toBe("#proyectos");
    expect(
      scoped.getByRole("link", { name: "Trayectoria" }).getAttribute("href"),
    ).toBe("#trayectoria");
    expect(
      scoped.getByRole("link", { name: "Especialidades" }).getAttribute("href"),
    ).toBe("#especialidades");

    expect(
      scoped.getByRole("button", { name: /Alternar modo oscuro/i }),
    ).toBeDefined();

    const cta = scoped.getByRole("link", { name: /Redes y contacto ↗/i });
    expect(cta.getAttribute("href")).toBe("https://linktree.vukio.dev");

    const allLinks = Array.from(container.querySelectorAll("a"));
    const linktreeLinks = allLinks.filter(
      (link) => link.getAttribute("href") === "https://linktree.vukio.dev",
    );
    expect(linktreeLinks).toHaveLength(1);

    for (const link of allLinks) {
      const href = link.getAttribute("href") ?? "";
      expect(href).not.toMatch(
        /linkedin\.com|x\.com|twitter\.com|bsky\.app|^mailto:/i,
      );
      expect(href).not.toMatch(/^https?:\/\/(www\.)?github\.com\/[^/]+\/?$/i);
    }
  });

  test("renders Linktree-derived falling botanical cubes inside the hero card and disables them under prefers-reduced-motion", () => {
    const originalMatchMedia = window.matchMedia;

    const getFallingCubes = (root: Element) =>
      Array.from(root.querySelectorAll<HTMLElement>(".hero-cube"));

    try {
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const normalMount = render(<BrandSpecimenPage />);
      const heroHeader = screen
        .getByRole("heading", { level: 1, name: /Darío Martínez Kostyuk/i })
        .closest("header");
      expect(heroHeader).not.toBeNull();

      const heroCubes = getFallingCubes(heroHeader!);
      expect(heroCubes.length).toBeGreaterThanOrEqual(10);

      for (const section of screen.getAllByRole("region")) {
        expect(getFallingCubes(section)).toHaveLength(0);
      }

      normalMount.unmount();

      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      render(<BrandSpecimenPage />);
      const reducedHeroHeader = screen
        .getByRole("heading", { level: 1, name: /Darío Martínez Kostyuk/i })
        .closest("header");
      expect(reducedHeroHeader).not.toBeNull();
      expect(getFallingCubes(reducedHeroHeader!)).toHaveLength(0);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  test("renders the Spanish #proyectos specimen section with screenshot-free Project cards across all 5 operational statuses, Technologies, and optional Milestone context", () => {
    render(<BrandSpecimenPage />);

    const projectsSection = screen.getByRole("region", {
      name: /Proyectos/i,
    });
    expect(projectsSection.getAttribute("id")).toBe("proyectos");
    expect(projectsSection.textContent).toContain("Tecnologías");
    expect(projectsSection.textContent).not.toMatch(/etiquetas|\bTechnology\b/);

    const scoped = within(projectsSection);
    const projectCards = scoped.getAllByRole("article");

    for (const statusSlug of [
      "self-hosted",
      "open-source",
      "production",
      "wip",
      "archived",
    ]) {
      expect(
        projectCards.some((card) =>
          new RegExp(statusSlug, "i").test(card.textContent ?? ""),
        ),
      ).toBe(true);
    }

    const homelabCard = scoped
      .getByRole("heading", { name: /Clúster Kubernetes bare-metal/i })
      .closest("article");
    expect(homelabCard).not.toBeNull();
    const homelabScoped = within(homelabCard!);
    expect(homelabScoped.getByText("Kubernetes")).toBeDefined();
    expect(homelabScoped.getByText("Talos Linux")).toBeDefined();
    expect(homelabScoped.getByText(/Aula de Software Libre/i)).toBeDefined();

    const cliCard = scoped
      .getByRole("heading", { name: /ferrum-ctl/i })
      .closest("article");
    expect(cliCard).not.toBeNull();
    const cliScoped = within(cliCard!);
    expect(cliScoped.getByText("Rust")).toBeDefined();
    expect(cliScoped.queryByText(/Origen:/i)).toBeNull();
    expect(cliCard!.querySelectorAll("img")).toHaveLength(0);
  });

  test("links Project repositories, documentation, and live deployments directly without Linktree and renders the optional diagram figure", () => {
    render(<BrandSpecimenPage />);

    const projectsSection = screen.getByRole("region", {
      name: /Proyectos/i,
    });
    const scoped = within(projectsSection);

    const homelabCard = scoped
      .getByRole("heading", { name: /Clúster Kubernetes bare-metal/i })
      .closest("article")!;
    const homelabScoped = within(homelabCard);

    const repoLink = homelabScoped.getByRole("link", { name: /Repositorio/i });
    const docsLink = homelabScoped.getByRole("link", { name: /Documentación/i });
    const deployLink = homelabScoped.getByRole("link", { name: /Despliegue/i });

    expect(repoLink.getAttribute("href")).toBe(
      "https://github.com/000Volk000/vukio-homelab",
    );
    expect(docsLink.getAttribute("href")).toBe(
      "https://docs.vukio.dev/homelab",
    );
    expect(deployLink.getAttribute("href")).toBe("https://status.vukio.dev");

    for (const projectLink of scoped.getAllByRole("link")) {
      expect(projectLink.getAttribute("href") ?? "").not.toContain(
        "linktree.vukio.dev",
      );
    }

    const cliCard = scoped
      .getByRole("heading", { name: /ferrum-ctl/i })
      .closest("article")!;
    const cliScoped = within(cliCard);
    expect(
      cliScoped.getByRole("link", { name: /Documentación/i }).getAttribute("href"),
    ).toBe("https://docs.rs/ferrum-ctl");
    expect(cliScoped.queryByRole("link", { name: /Despliegue/i })).toBeNull();

    const diagramVisual = homelabScoped.getByRole("img", {
      name: /Topología de red del clúster bare-metal/i,
    });
    expect(diagramVisual.closest("figure")).not.toBeNull();
    expect(homelabScoped.getByText(/Diagrama opcional/i)).toBeDefined();
    expect(cliScoped.queryByRole("img")).toBeNull();
  });

  test("renders the Spanish #trayectoria specimen section with academic, community, and experience Milestones, date ranges, and organization attribution", () => {
    render(<BrandSpecimenPage />);

    const trajectorySection = screen.getByRole("region", {
      name: /Trayectoria/i,
    });
    expect(trajectorySection.getAttribute("id")).toBe("trayectoria");
    expect(trajectorySection.textContent).toContain("Hitos");
    expect(trajectorySection.textContent).not.toMatch(
      /\bMilestones\b|\bacademic\b|\bcommunity\b|\bexperience\b/,
    );

    const scoped = within(trajectorySection);

    expect(scoped.getAllByText(/Formación académica/i).length).toBeGreaterThan(0);
    expect(scoped.getAllByText(/Comunidad/i).length).toBeGreaterThan(0);
    expect(scoped.getAllByText(/Experiencia profesional/i).length).toBeGreaterThan(
      0,
    );

    const ucoMilestone = scoped
      .getByRole("heading", { name: /Grado en Ingeniería Informática/i })
      .closest("article");
    expect(ucoMilestone).not.toBeNull();
    expect(
      within(ucoMilestone!).getByText(/Universidad de Córdoba \(UCO\)/i),
    ).toBeDefined();
    expect(
      within(ucoMilestone!).getByText(/2021-09\s*—\s*2025-06/),
    ).toBeDefined();

    expect(scoped.getByText(/Aula de Software Libre · UCO/i)).toBeDefined();
    expect(scoped.getByText(/SalmorejoTech/i)).toBeDefined();
    expect(scoped.getByText(/2022-10\s*—\s*presente/i)).toBeDefined();
  });

  test("renders the Spanish #especialidades specimen section with 3 to 4 Specialty pillars, grouped Technologies, and zero numeric ratings, stars, or skill percentage bars across /brand", () => {
    const { container } = render(<BrandSpecimenPage />);

    const specialtiesSection = screen.getByRole("region", {
      name: /Especialidades/i,
    });
    expect(specialtiesSection.getAttribute("id")).toBe("especialidades");
    expect(specialtiesSection.textContent).toContain("Tecnologías");
    expect(specialtiesSection.textContent).not.toMatch(/\bTechnologies\b/);

    const scoped = within(specialtiesSection);
    const pillars = scoped.getAllByRole("article");
    expect(pillars.length).toBeGreaterThanOrEqual(3);
    expect(pillars.length).toBeLessThanOrEqual(4);

    const rustPillar = scoped
      .getByRole("heading", { name: /Programación de sistemas en Rust/i })
      .closest("article");
    expect(rustPillar).not.toBeNull();
    expect(
      within(rustPillar!).getByText(/seguridad de memoria/i),
    ).toBeDefined();
    expect(within(rustPillar!).getByText("Rust")).toBeDefined();
    expect(within(rustPillar!).getByText("eBPF")).toBeDefined();

    expect(
      scoped.getByRole("heading", {
        name: /Orquestación Kubernetes y GitOps/i,
      }),
    ).toBeDefined();
    expect(
      scoped.getByRole("heading", {
        name: /Linux inmutable y redes con eBPF/i,
      }),
    ).toBeDefined();

    expect(
      container.querySelectorAll(
        "progress, meter, [role='progressbar'], [role='meter']",
      ),
    ).toHaveLength(0);

    const mainText = screen.getByRole("main").textContent ?? "";
    expect(mainText).not.toMatch(/[★☆⭐]/u);
    expect(mainText).not.toMatch(
      /\b\d+(?:\.\d+)?\s*%|\b\d+\s*\/\s*(?:5|10|100)\b/,
    );
  });

  test("compiles app/globals.css through @tailwindcss/turbopack with dual-mode theme rules, borders, and dev cache poison guard", async () => {
    expect(nextConfig.experimental?.turbopackFileSystemCacheForDev).toBe(false);

    const requireCjs = createRequire(import.meta.url);
    const tailwindTurbopackLoader = requireCjs("@tailwindcss/turbopack") as (
      this: unknown,
      source: string,
    ) => void;

    const globalsPath = path.resolve(process.cwd(), "app/globals.css");
    const source = fs.readFileSync(globalsPath, "utf8");

    const compiledCss = await new Promise<string>((resolve, reject) => {
      const loaderContext = {
        getOptions: () => ({}),
        resource: globalsPath,
        resourcePath: globalsPath,
        rootContext: process.cwd(),
        addDependency: () => {},
        addContextDependency: () => {},
        async: () => (err: Error | null, result?: string) => {
          if (err) reject(err);
          else resolve(result ?? "");
        },
      };
      tailwindTurbopackLoader.call(loaderContext, source);
    });

    expect(compiledCss).toContain("--border-strong:");
    expect(compiledCss).toContain("data-theme");
    expect(compiledCss).toContain(".surface-inner");
    expect(compiledCss).toContain(".hero-cube");
    expect(compiledCss).toContain(".ambient-backdrop");
    expect(compiledCss).not.toContain("font-family: Arial");
  });
});
