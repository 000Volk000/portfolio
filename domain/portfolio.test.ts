import { describe, expect, test } from "vitest";
import { createPortfolio, type PortfolioInput } from "./portfolio";

const VALID_PORTFOLIO_INPUT: PortfolioInput = {
  vukio: {
    fullName: "Darío Martínez Kostyuk",
    alias: "Vukio",
    domain: "vukio.dev",
    headline: "Ingeniería de sistemas, Kubernetes, Rust y Linux autoalojado",
  },
  technologies: [
    { id: "rust", name: "Rust" },
    { id: "kubernetes", name: "Kubernetes" },
    { id: "talos-linux", name: "Talos Linux" },
  ],
  trajectory: {
    milestones: [
      {
        id: "aula-software-libre",
        title: "Coordinación de infraestructura y talleres",
        organization: "Aula de Software Libre · UCO",
        category: "community",
        startDate: "2023-09",
        summary: "Despliegue declarativo de servicios libres para la comunidad universitaria.",
      },
    ],
  },
  projects: [
    {
      id: "vukio-homelab",
      title: "Clúster Kubernetes bare-metal",
      summary: "Infraestructura autoalojada sobre Talos Linux gestionada mediante GitOps.",
      status: "self-hosted",
      period: "2024 — presente",
      technologyIds: ["kubernetes", "talos-linux"],
      milestoneId: "aula-software-libre",
      links: {
        repositoryUrl: "https://github.com/000Volk000/vukio-homelab",
        documentationUrl: "https://docs.vukio.dev/homelab",
        deploymentUrl: "https://status.vukio.dev",
      },
    },
    {
      id: "ferrum-ctl",
      title: "ferrum-ctl",
      summary: "Utilidad CLI en Rust para inspección rápida de nodos Linux.",
      status: "open-source",
      period: "2025",
      technologyIds: ["rust"],
      links: {
        repositoryUrl: "https://github.com/000Volk000/ferrum-ctl",
      },
    },
  ],
};

describe("Portfolio domain validator/constructor (Seam 2)", () => {
  test("creates an immutable Portfolio with projects, technologies, optional milestone linkage, and zero personal social channels", () => {
    const result = createPortfolio(VALID_PORTFOLIO_INPUT);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.portfolio.vukio.fullName).toBe("Darío Martínez Kostyuk");
    expect(result.portfolio.vukio.alias).toBe("Vukio");
    expect(Object.keys(result.portfolio.vukio).sort()).toEqual([
      "alias",
      "domain",
      "fullName",
      "headline",
    ]);

    expect(result.portfolio.projects).toHaveLength(2);
    expect(result.portfolio.projects[0]?.milestoneId).toBe("aula-software-libre");
    expect(result.portfolio.projects[1]?.milestoneId).toBeUndefined();

    expect(Object.isFrozen(result.portfolio)).toBe(true);
    expect(Object.isFrozen(result.portfolio.projects)).toBe(true);
    expect(Object.isFrozen(result.portfolio.projects[0])).toBe(true);
  });

  test("rejects a Project referencing a dangling Technology id or missing Technologies", () => {
    const danglingTechResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[1]!,
          technologyIds: ["rust", "zig"],
        },
      ],
    });

    expect(danglingTechResult.ok).toBe(false);
    if (!danglingTechResult.ok) {
      expect(
        danglingTechResult.errors.some(
          (err) => err.includes("ferrum-ctl") && err.includes("zig"),
        ),
      ).toBe(true);
    }

    const emptyTechResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[1]!,
          technologyIds: [],
        },
      ],
    });

    expect(emptyTechResult.ok).toBe(false);
  });

  test("rejects a Project referencing a dangling Milestone id", () => {
    const result = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[0]!,
          milestoneId: "non-existent-milestone",
        },
      ],
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(
        result.errors.some(
          (err) =>
            err.includes("vukio-homelab") &&
            err.includes("non-existent-milestone"),
        ),
      ).toBe(true);
    }
  });

  test("rejects Project resource links that route through linktree.vukio.dev or invalid URLs", () => {
    const linktreeRedirectResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[0]!,
          links: {
            repositoryUrl: "https://linktree.vukio.dev/homelab",
          },
        },
      ],
    });

    expect(linktreeRedirectResult.ok).toBe(false);
    if (!linktreeRedirectResult.ok) {
      expect(
        linktreeRedirectResult.errors.some((err) =>
          err.includes("linktree.vukio.dev"),
        ),
      ).toBe(true);
    }

    const malformedUrlResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[1]!,
          links: {
            documentationUrl: "javascript:alert(1)",
          },
        },
      ],
    });

    expect(malformedUrlResult.ok).toBe(false);
  });
});
