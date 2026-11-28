import { describe, expect, test } from "vitest";
import {
  createPortfolio,
  type PortfolioInput,
  type Specialty,
} from "./portfolio";

const VALID_SPECIALTIES: readonly Specialty[] = [
  {
    id: "systems-programming",
    title: "Sistemas y herramientas en Rust",
    thesis:
      "Binarios deterministas sin recolector de basura, seguridad de memoria y diagnóstico de bajo nivel.",
    technologyIds: ["rust"],
  },
  {
    id: "cloud-native-infra",
    title: "Infraestructura cloud-native declarativa",
    thesis:
      "Orquestación reproducible sobre Kubernetes gestionada íntegramente mediante control de versiones.",
    technologyIds: ["kubernetes", "talos-linux"],
  },
  {
    id: "self-hosted-linux",
    title: "Linux inmutable y autoalojamiento",
    thesis:
      "Operación de nodos bare-metal con superficie de ataque mínima y configuración declarativa.",
    technologyIds: ["talos-linux"],
  },
];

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
  specialties: VALID_SPECIALTIES,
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

  test("enforces Trajectory Milestone categories, required organization, and coherent non-empty start/end periods", () => {
    const validAllCategoriesResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      trajectory: {
        milestones: [
          {
            id: "uco-cs",
            title: "Grado en Ingeniería Informática",
            organization: "Universidad de Córdoba (UCO)",
            category: "academic",
            startDate: "2021-09",
            endDate: "2025-06",
            summary: "Arquitectura de computadores y sistemas operativos.",
          },
          {
            id: "aula-software-libre",
            title: "Coordinación de infraestructura y talleres",
            organization: "Aula de Software Libre · UCO",
            category: "community",
            startDate: "2023-09",
            summary: "Despliegue declarativo de servicios libres.",
          },
          {
            id: "systems-engineer",
            title: "Ingeniería de sistemas e infraestructura",
            organization: "Laboratorio de Sistemas",
            category: "experience",
            startDate: "2025-07",
            endDate: "2025-07",
            summary: "Automatización de nodos Linux inmutables y redes eBPF.",
          },
        ],
      },
    });

    expect(validAllCategoriesResult.ok).toBe(true);

    const missingOrganizationResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      trajectory: {
        milestones: [
          {
            ...VALID_PORTFOLIO_INPUT.trajectory.milestones[0]!,
            organization: "   ",
          },
        ],
      },
    });

    expect(missingOrganizationResult.ok).toBe(false);
    if (!missingOrganizationResult.ok) {
      expect(
        missingOrganizationResult.errors.some((err) =>
          err.includes("aula-software-libre") && err.includes("organization"),
        ),
      ).toBe(true);
    }

    const emptyStartDateResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      trajectory: {
        milestones: [
          {
            ...VALID_PORTFOLIO_INPUT.trajectory.milestones[0]!,
            startDate: "",
          },
        ],
      },
    });

    expect(emptyStartDateResult.ok).toBe(false);

    const emptyEndDateResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      trajectory: {
        milestones: [
          {
            ...VALID_PORTFOLIO_INPUT.trajectory.milestones[0]!,
            startDate: "2023-09",
            endDate: "   ",
          },
        ],
      },
    });

    expect(emptyEndDateResult.ok).toBe(false);

    const invertedPeriodResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      trajectory: {
        milestones: [
          {
            ...VALID_PORTFOLIO_INPUT.trajectory.milestones[0]!,
            startDate: "2025-06",
            endDate: "2021-09",
          },
        ],
      },
    });

    expect(invertedPeriodResult.ok).toBe(false);
    if (!invertedPeriodResult.ok) {
      expect(
        invertedPeriodResult.errors.some((err) =>
          err.includes("aula-software-libre"),
        ),
      ).toBe(true);
    }

    const unsortedTrajectoryResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      trajectory: {
        milestones: [
          {
            id: "later-role",
            title: "Ingeniería de sistemas",
            organization: "Laboratorio de Sistemas",
            category: "experience",
            startDate: "2024-06",
            endDate: "2025-05",
            summary: "Automatización de servidores Linux.",
          },
          {
            id: "aula-software-libre",
            title: "Coordinación de infraestructura y talleres",
            organization: "Aula de Software Libre · UCO",
            category: "community",
            startDate: "2022-10",
            summary: "Despliegue declarativo de servicios libres.",
          },
        ],
      },
    });

    expect(unsortedTrajectoryResult.ok).toBe(false);
    if (!unsortedTrajectoryResult.ok) {
      expect(
        unsortedTrajectoryResult.errors.some(
          (err) =>
            err.includes("aula-software-libre") && err.includes("later-role"),
        ),
      ).toBe(true);
    }
  });

  test("rejects empty required strings on Vukio headline, Project summary/period, and optional Project diagram", () => {
    const emptyHeadlineResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      vukio: {
        ...VALID_PORTFOLIO_INPUT.vukio,
        headline: "   ",
      },
    });
    expect(emptyHeadlineResult.ok).toBe(false);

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

    const emptyProjectPeriodResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      projects: [
        {
          ...VALID_PORTFOLIO_INPUT.projects[0]!,
          period: "",
        },
      ],
    });
    expect(emptyProjectPeriodResult.ok).toBe(false);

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

  test("enforces 3 to 4 Specialty pillars with technical theses referencing valid Technologies", () => {
    const fourPillarsResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      specialties: [
        ...VALID_SPECIALTIES,
        {
          id: "observability-networking",
          title: "Redes y observabilidad de clúster",
          thesis: "Trazabilidad de servicios y políticas de red verificables.",
          technologyIds: ["kubernetes", "rust"],
        },
      ],
    });

    expect(fourPillarsResult.ok).toBe(true);
    if (fourPillarsResult.ok) {
      expect(fourPillarsResult.portfolio.specialties).toHaveLength(4);
      expect(Object.isFrozen(fourPillarsResult.portfolio.specialties)).toBe(true);
      expect(Object.isFrozen(fourPillarsResult.portfolio.specialties[0])).toBe(
        true,
      );
      expect(
        Object.isFrozen(
          fourPillarsResult.portfolio.specialties[0]?.technologyIds,
        ),
      ).toBe(true);
    }

    const tooFewPillarsResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      specialties: VALID_SPECIALTIES.slice(0, 2),
    });
    expect(tooFewPillarsResult.ok).toBe(false);

    const tooManyPillarsResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      specialties: [
        ...VALID_SPECIALTIES,
        {
          id: "pillar-4",
          title: "Pilar cuatro",
          thesis: "Tesis técnica cuatro.",
          technologyIds: ["rust"],
        },
        {
          id: "pillar-5",
          title: "Pilar cinco",
          thesis: "Tesis técnica cinco.",
          technologyIds: ["kubernetes"],
        },
      ],
    });
    expect(tooManyPillarsResult.ok).toBe(false);

    const missingThesisResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      specialties: [
        {
          ...VALID_SPECIALTIES[0]!,
          thesis: "   ",
        },
        VALID_SPECIALTIES[1]!,
        VALID_SPECIALTIES[2]!,
      ],
    });
    expect(missingThesisResult.ok).toBe(false);

    const danglingTechSpecialtyResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      specialties: [
        {
          ...VALID_SPECIALTIES[0]!,
          technologyIds: ["rust", "ansible"],
        },
        VALID_SPECIALTIES[1]!,
        VALID_SPECIALTIES[2]!,
      ],
    });
    expect(danglingTechSpecialtyResult.ok).toBe(false);
    if (!danglingTechSpecialtyResult.ok) {
      expect(
        danglingTechSpecialtyResult.errors.some(
          (err) =>
            err.includes("systems-programming") && err.includes("ansible"),
        ),
      ).toBe(true);
    }

    const emptyTechSpecialtyResult = createPortfolio({
      ...VALID_PORTFOLIO_INPUT,
      specialties: [
        {
          ...VALID_SPECIALTIES[0]!,
          technologyIds: [],
        },
        VALID_SPECIALTIES[1]!,
        VALID_SPECIALTIES[2]!,
      ],
    });
    expect(emptyTechSpecialtyResult.ok).toBe(false);
  });
});
