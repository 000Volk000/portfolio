import { describe, expect, test } from "vitest";
import * as portfolioModule from "./portfolio";
import { createPortfolio, type Portfolio } from "./portfolio";

const VALID_PORTFOLIO_INPUT: Portfolio = {
  vukio: {
    fullName: "Darío Martínez Kostyuk",
    alias: "Vukio",
    domain: "vukio.dev",
    headline: "Ingeniería de sistemas, Kubernetes, Rust y Linux autoalojado",
    bio: "Estudiante de Ingeniería Informática enfocado en aplicaciones multiplataforma en Rust, autoalojamiento bare-metal con Kubernetes y desarrollo cloud-native.",
    location: "Córdoba, España",
    cvUrl: "/darioMartinezKostyukCV.pdf",
    portraitSrc: "/dario-asl.jpg",
    portraitAlt: "Retrato de Darío Martínez Kostyuk en el Aula de Software Libre",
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
        endDate: "ongoing",
        summary:
          "Despliegue declarativo de servicios libres para la comunidad universitaria.",
        featured: true,
      },
    ],
  },
  activities: [],
  projects: [
    {
      id: "vukio-homelab",
      title: "Clúster Kubernetes bare-metal",
      summary:
        "Infraestructura autoalojada sobre Talos Linux gestionada mediante GitOps.",
      status: "self-hosted",
      startDate: "2024",
      endDate: "ongoing",
      technologyIds: ["kubernetes", "talos-linux"],
      milestoneId: "aula-software-libre",
      links: {
        repositoryUrl: "https://github.com/000Volk000/vukio-homelab",
        documentationUrl: "https://docs.vukio.dev/homelab",
        deploymentUrl: "https://status.vukio.dev",
      },
      featured: true,
    },
    {
      id: "ferrum-ctl",
      title: "ferrum-ctl",
      summary: "Utilidad CLI en Rust para inspección rápida de nodos Linux.",
      status: "open-source",
      startDate: "2025",
      technologyIds: ["rust"],
      links: {
        repositoryUrl: "https://github.com/000Volk000/ferrum-ctl",
      },
      featured: true,
    },
  ],
};

describe("Portfolio domain validator/constructor (Seam 2)", () => {
  test("retires Specialty exports and creates an immutable Portfolio with full Vukio curriculum metadata and zero personal social channels", () => {
    expect("MIN_SPECIALTY_COUNT" in portfolioModule).toBe(false);
    expect("MAX_SPECIALTY_COUNT" in portfolioModule).toBe(false);

    const result = createPortfolio(VALID_PORTFOLIO_INPUT);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect("specialties" in result.portfolio).toBe(false);
    expect(result.portfolio.vukio.fullName).toBe("Darío Martínez Kostyuk");
    expect(result.portfolio.vukio.alias).toBe("Vukio");
    expect(result.portfolio.vukio.location).toBe("Córdoba, España");
    expect(result.portfolio.vukio.cvUrl).toBe("/darioMartinezKostyukCV.pdf");
    expect(result.portfolio.vukio.portraitSrc).toBe("/dario-asl.jpg");
    expect(Object.keys(result.portfolio.vukio).sort()).toEqual([
      "alias",
      "bio",
      "cvUrl",
      "domain",
      "fullName",
      "headline",
      "location",
      "portraitAlt",
      "portraitSrc",
    ]);

    expect(result.portfolio.projects).toHaveLength(2);
    expect(result.portfolio.projects[0]?.milestoneId).toBe(
      "aula-software-libre",
    );
    expect(result.portfolio.projects[1]?.milestoneId).toBeUndefined();

    expect(Object.isFrozen(result.portfolio)).toBe(true);
    expect(Object.isFrozen(result.portfolio.vukio)).toBe(true);
    expect(Object.isFrozen(result.portfolio.projects)).toBe(true);
    expect(Object.isFrozen(result.portfolio.projects[0])).toBe(true);
  });

  test("validates Vukio required curriculum fields, root-relative or direct HTTP(S) cvUrl and portraitSrc, and rejects Linktree cvUrl", () => {
    const directCvResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      vukio: {
        ...VALID_PORTFOLIO_INPUT.vukio,
        cvUrl: "https://vukio.dev/darioMartinezKostyukCV.pdf",
      },
    });
    expect(directCvResult.ok).toBe(true);

    for (const field of [
      "fullName",
      "alias",
      "domain",
      "headline",
      "bio",
      "location",
      "cvUrl",
      "portraitSrc",
      "portraitAlt",
    ] as const) {
      const blankResult = createPortfolio({
        ...VALID_PORTFOLIO_INPUT,
        vukio: {
          ...VALID_PORTFOLIO_INPUT.vukio,
          [field]: "   ",
        },
      });
      expect(blankResult.ok).toBe(false);
    }

    for (const invalidCvUrl of [
      "darioMartinezKostyukCV.pdf",
      "//evil.example/cv.pdf",
      "javascript:alert(1)",
      "mailto:dario@example.com",
      "https://linktree.vukio.dev/cv",
      "https://linktr.ee/vukio",
    ]) {
      const invalidCvResult = createPortfolio({
        ...VALID_PORTFOLIO_INPUT,
        vukio: {
          ...VALID_PORTFOLIO_INPUT.vukio,
          cvUrl: invalidCvUrl,
        },
      });
      expect(invalidCvResult.ok).toBe(false);
    }

    for (const invalidPortraitSrc of [
      "dario-asl.jpg",
      "//evil.example/portrait.jpg",
      "javascript:alert(1)",
      "https://linktree.vukio.dev/portrait.jpg",
    ]) {
      const invalidPortraitResult = createPortfolio({
        ...VALID_PORTFOLIO_INPUT,
        vukio: {
          ...VALID_PORTFOLIO_INPUT.vukio,
          portraitSrc: invalidPortraitSrc,
        },
      });
      expect(invalidPortraitResult.ok).toBe(false);
    }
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

  test("rejects empty required strings on Project summary and optional Project diagram", () => {
    const emptyProjectSummaryResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[0]!,
          summary: "  ",
        },
      ],
    });
    expect(emptyProjectSummaryResult.ok).toBe(false);

    const emptyDiagramAltResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[0]!,
          diagram: {
            alt: "   ",
            caption: "Topología válida.",
          },
        },
      ],
    });
    expect(emptyDiagramAltResult.ok).toBe(false);

    const emptyDiagramCaptionResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[0]!,
          diagram: {
            alt: "Diagrama de red",
            caption: "",
          },
        },
      ],
    });
    expect(emptyDiagramCaptionResult.ok).toBe(false);
  });
});
