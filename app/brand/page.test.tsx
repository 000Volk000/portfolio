import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import BrandSpecimenPage from "./page";

describe("/brand living specimen (Seam 1)", () => {
  test("presents Darío Martínez Kostyuk and the vukio.dev signature in Spanish without Linktree V-tree graphics", () => {
    const { container } = render(<BrandSpecimenPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Darío Martínez Kostyuk/i,
      }),
    ).toBeDefined();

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

  test("showcases concentric nested-radius surface geometry and the fluid Red Hat Display and Red Hat Mono typography scale", () => {
    render(<BrandSpecimenPage />);

    const geometrySection = screen.getByRole("region", {
      name: /Geometría concéntrica de superficies/i,
    });
    const geometryScoped = within(geometrySection);
    expect(geometryScoped.getByText(/r_inner = r_outer - padding/i)).toBeDefined();
    expect(geometryScoped.getByText(/28px − 20px = 8px/i)).toBeDefined();
    expect(geometryScoped.getByText(/32px − 16px = 16px/i)).toBeDefined();

    const compactCard = geometryScoped
      .getByText(/28px − 20px = 8px/i)
      .closest("[style*='--surface-inner-radius']");
    expect(
      compactCard?.getAttribute("style")?.includes("--surface-inner-radius: 8px"),
    ).toBe(true);

    const typographySection = screen.getByRole("region", {
      name: /Escala tipográfica fluida/i,
    });
    const typeScoped = within(typographySection);
    expect(typeScoped.getAllByText(/Red Hat Display/i).length).toBeGreaterThan(
      0,
    );
    expect(typeScoped.getAllByText(/Red Hat Mono/i).length).toBeGreaterThan(0);
    expect(typeScoped.getByText(/Titular de portada/i)).toBeDefined();
    expect(typeScoped.getByText(/Metadatos monoespaciados/i)).toBeDefined();
  });

  test("renders the Spanish #proyectos specimen section with screenshot-free Project cards, operational statuses, Technology labels, and optional Milestone context", () => {
    render(<BrandSpecimenPage />);

    const projectsSection = screen.getByRole("region", {
      name: /Proyectos/i,
    });
    expect(projectsSection.getAttribute("id")).toBe("proyectos");

    const scoped = within(projectsSection);

    for (const statusSlug of [
      "self-hosted",
      "open-source",
      "production",
      "wip",
      "archived",
    ]) {
      expect(scoped.getAllByText(new RegExp(statusSlug, "i")).length).toBeGreaterThan(0);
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

  test("links Project repositories, documentation, and live deployments directly without Linktree and renders the optional concentric multiply-blended diagram slot", () => {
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
    expect(diagramVisual.classList.contains("mix-blend-multiply")).toBe(true);
    expect(
      homelabCard
        .getAttribute("style")
        ?.includes("--surface-inner-radius: 8px"),
    ).toBe(true);
    expect(diagramVisual.closest(".surface-inner")).not.toBeNull();
    expect(cliScoped.queryByRole("img")).toBeNull();
  });
});
