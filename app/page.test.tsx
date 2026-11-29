import { render, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { BRAND_SPECIMEN_PORTFOLIO } from "./brand/portfolio-fixture";
import Home from "./page";
import { loadPortfolio } from "./portfolio-data";

describe("/ production Portfolio route & CSV content tables (Seam 3)", () => {
  test("seeds all five Spanish curriculum CSV tables without duplicating SalmorejoTech 2026 in Trajectory while keeping /brand isolated", () => {
    const portfolio = loadPortfolio();

    expect(Object.isFrozen(portfolio)).toBe(true);
    expect(portfolio.vukio).toMatchObject({
      fullName: "Darío Martínez Kostyuk",
      alias: "Vukio",
      domain: "vukio.dev",
      location: "Córdoba, España",
      cvUrl: "/darioMartinezKostyukCV.pdf",
      portraitSrc: "/dario-asl.jpg",
    });
    expect(portfolio.vukio.bio).toMatch(/Rust/);
    expect(portfolio.vukio.bio).toMatch(/bare-metal/i);
    expect(portfolio.vukio.bio).toMatch(/cloud/i);

    expect(portfolio.technologies.map((tech) => tech.name)).toEqual([
      "Rust",
      "C++",
      "Python",
      "Linux",
      "Kubernetes",
      "Docker",
      "Argo Workflows",
    ]);

    expect(portfolio.projects.map((project) => project.title)).toEqual([
      "K3s Bare-Metal Homelab",
      "Zing",
      "V-inder",
    ]);
    expect(portfolio.projects.map((p) => p.links.repositoryUrl)).toEqual([
      "https://github.com/000Volk000/k3sAndRpiSetup",
      "https://github.com/000Volk000/zing",
      "https://github.com/000Volk000/v_inder",
    ]);

    const aslActivity = portfolio.activities.find((a) =>
      /Aula de Software Libre/i.test(a.organization),
    );
    expect(aslActivity?.imageSrc).toBe("/dario-asl.jpg");
    expect(aslActivity?.featured).toBe(true);

    const salmorejoActivity = portfolio.activities.find((a) =>
      /SalmorejoTech 2026/i.test(a.title),
    );
    expect(salmorejoActivity).toBeDefined();
    expect(salmorejoActivity?.imageSrc).toBeUndefined();
    expect(salmorejoActivity?.startDate).toBe("2026");
    expect(salmorejoActivity?.endDate).toBeUndefined();
    expect(salmorejoActivity?.featured).toBe(true);

    expect(portfolio.activities.some((a) => a.featured === false)).toBe(true);

    const milestoneOrgs = portfolio.trajectory.milestones.map(
      (m) => m.organization,
    );
    expect(
      milestoneOrgs.some((org) => /Universidad de Córdoba/i.test(org)),
    ).toBe(true);
    expect(
      milestoneOrgs.some((org) => /Aula de Software Libre/i.test(org)),
    ).toBe(true);
    expect(
      portfolio.trajectory.milestones.some((m) =>
        /SalmorejoTech/i.test(`${m.title} ${m.organization}`),
      ),
    ).toBe(false);

    expect(portfolio).not.toBe(BRAND_SPECIMEN_PORTFOLIO);
    expect(BRAND_SPECIMEN_PORTFOLIO.projects).toHaveLength(5);
  });

  test("renders frosted sticky navigation bar with Proyectos, Actividades, and Trayectoria anchors, theme toggle, and exclusive Linktree primary-radial CTA with zero mailto:, tel:, or personal social links", () => {
    const { container } = render(<Home />);

    const nav = screen.getByRole("navigation", {
      name: /Navegación principal/i,
    });
    const scopedNav = within(nav);

    expect(
      scopedNav.getByRole("link", { name: /vukio\.dev/i }).getAttribute("href"),
    ).toBe("/");

    const sectionLinks = ["Proyectos", "Actividades", "Trayectoria"].map(
      (label) => scopedNav.getByRole("link", { name: label }),
    );
    expect(sectionLinks.map((el) => el.getAttribute("href"))).toEqual([
      "#proyectos",
      "#actividades",
      "#trayectoria",
    ]);

    expect(
      scopedNav.getByRole("button", { name: /Alternar modo oscuro/i }),
    ).toBeDefined();

    const cta = scopedNav.getByRole("link", { name: /Redes y contacto ↗/i });
    expect(cta.getAttribute("href")).toBe("https://linktree.vukio.dev");

    const allLinks = Array.from(container.querySelectorAll("a"));
    const linktreeLinks = allLinks.filter(
      (link) => link.getAttribute("href") === "https://linktree.vukio.dev",
    );
    expect(linktreeLinks).toHaveLength(1);
    expect(container.querySelectorAll(".bg-accent-radial")).toHaveLength(1);
    expect(nav.querySelectorAll(".bg-accent-radial")).toHaveLength(1);

    for (const link of allLinks) {
      const href = link.getAttribute("href") ?? "";
      expect(href).not.toMatch(
        /^mailto:|^tel:|linkedin\.com|x\.com|twitter\.com|bsky\.app|vercel\.com|nextjs\.org/i,
      );
      expect(href).not.toMatch(/^https?:\/\/(www\.)?github\.com\/[^/]+\/?$/i);
    }
  });

  test("renders the Vukio opening hero with concentric 32px - 8px = 24px portrait frame, Spanish bio and technical interests, Córdoba, España badge, secondary Ver CV (PDF · EN) link, and edge-faded Technologies marquee", () => {
    const { container } = render(<Home />);

    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Darío Martínez Kostyuk",
    });
    const heroHeader = heading.closest("header");
    expect(heroHeader).not.toBeNull();
    const scopedHero = within(heroHeader!);

    const portrait = scopedHero.getByRole("img", {
      name: /Retrato de Darío Martínez Kostyuk/i,
    });
    expect(portrait.getAttribute("src")).toContain("dario-asl.jpg");
    const portraitInset = portrait.closest(".surface-inner");
    expect(portraitInset).not.toBeNull();
    const portraitSurface = portraitInset!.parentElement as HTMLElement | null;
    expect(portraitSurface).not.toBeNull();
    expect(portraitSurface!.style.getPropertyValue("--surface-radius")).toBe(
      "32px",
    );
    expect(portraitSurface!.style.getPropertyValue("--surface-padding")).toBe(
      "8px",
    );
    expect(
      portraitSurface!.style.getPropertyValue("--surface-inner-radius"),
    ).toBe("24px");

    expect(heroHeader!.textContent).toContain("Vukio");
    expect(heroHeader!.textContent).toContain("vukio.dev");
    expect(scopedHero.getByText("Córdoba, España")).toBeDefined();
    expect(heroHeader!.textContent).toMatch(/Rust/);
    expect(heroHeader!.textContent).toMatch(/bare-metal/i);
    expect(heroHeader!.textContent).toMatch(/cloud-native/i);

    const cvLink = scopedHero.getByRole("link", {
      name: /Ver CV \(PDF · EN\)/i,
    });
    expect(cvLink.getAttribute("href")).toBe("/darioMartinezKostyukCV.pdf");
    expect(cvLink.querySelector(".bg-accent-radial")).toBeNull();

    const marqueeFade = container.querySelector(".carousel-fade");
    expect(marqueeFade).not.toBeNull();
    const marqueeTrack = marqueeFade!.querySelector(".carousel-track");
    expect(marqueeTrack).not.toBeNull();
    expect(
      marqueeTrack!.querySelectorAll("[aria-hidden='true']").length,
    ).toBeGreaterThan(0);

    const techList = within(marqueeFade as HTMLElement).getByRole("list", {
      name: /Tecnologías/i,
    });
    const techItems = within(techList)
      .getAllByRole("listitem")
      .map((item) => item.textContent);
    expect(techItems).toEqual([
      "Rust",
      "C++",
      "Python",
      "Linux",
      "Kubernetes",
      "Docker",
      "Argo Workflows",
    ]);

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

  test("renders falling botanical cubes inside the Vukio hero header and disables them under prefers-reduced-motion: reduce", () => {
    const originalMatchMedia = window.matchMedia;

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

      const normalMount = render(<Home />);
      const heroHeader = screen
        .getByRole("heading", { level: 1, name: "Darío Martínez Kostyuk" })
        .closest("header");
      expect(heroHeader).not.toBeNull();
      expect(
        heroHeader!.querySelectorAll(".hero-cube").length,
      ).toBeGreaterThanOrEqual(10);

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

      render(<Home />);
      const reducedHeroHeader = screen
        .getByRole("heading", { level: 1, name: "Darío Martínez Kostyuk" })
        .closest("header");
      expect(reducedHeroHeader).not.toBeNull();
      expect(reducedHeroHeader!.querySelectorAll(".hero-cube")).toHaveLength(0);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  test("renders 01 · Proyectos (#proyectos) with screenshot-free CSV Project cards in reverse chronological order, status badges, formatted periods, Milestone origin, Technologies, and direct repository links", () => {
    render(<Home />);

    const projectsSection = screen.getByRole("region", {
      name: /Proyectos/i,
    });
    expect(projectsSection.getAttribute("id")).toBe("proyectos");
    expect(projectsSection.textContent).toContain("01 · Proyectos");

    const scoped = within(projectsSection);
    const cards = scoped.getAllByRole("article");
    expect(cards).toHaveLength(3);

    const titles = cards.map(
      (card) => within(card).getByRole("heading", { level: 3 }).textContent,
    );
    expect(titles).toEqual(["K3s Bare-Metal Homelab", "Zing", "V-inder"]);

    const homelabScoped = within(cards[0]!);
    expect(
      homelabScoped.getByText(/Autoalojado · self-hosted/i),
    ).toBeDefined();
    expect(homelabScoped.getByText("2025 — presente")).toBeDefined();
    expect(
      homelabScoped.getByText(/Universidad de Córdoba \(UCO\)/i),
    ).toBeDefined();
    for (const techName of [
      "Kubernetes",
      "Linux",
      "Docker",
      "Argo Workflows",
    ]) {
      expect(homelabScoped.getByText(techName)).toBeDefined();
    }
    expect(
      homelabScoped
        .getByRole("link", { name: /Repositorio/i })
        .getAttribute("href"),
    ).toBe("https://github.com/000Volk000/k3sAndRpiSetup");
    expect(cards[0]!.querySelectorAll("img")).toHaveLength(0);

    const zingScoped = within(cards[1]!);
    expect(
      zingScoped.getByText(/Código abierto · open-source/i),
    ).toBeDefined();
    expect(zingScoped.getByText("2025")).toBeDefined();
    expect(zingScoped.getByText("Rust")).toBeDefined();
    expect(
      zingScoped
        .getByRole("link", { name: /Repositorio/i })
        .getAttribute("href"),
    ).toBe("https://github.com/000Volk000/zing");

    const vinderScoped = within(cards[2]!);
    expect(
      vinderScoped.getByText(/Código abierto · open-source/i),
    ).toBeDefined();
    expect(vinderScoped.getByText("2024")).toBeDefined();
    expect(vinderScoped.getByText("Rust")).toBeDefined();
    expect(
      vinderScoped
        .getByRole("link", { name: /Repositorio/i })
        .getAttribute("href"),
    ).toBe("https://github.com/000Volk000/v_inder");

    expect(
      scoped.queryByRole("button", { name: /Ver todo|Mostrar destacados/i }),
    ).toBeNull();
  });

  test("renders 02 · Actividades (#actividades) with concentric 28px - 16px = 12px alternating Activity cards, photographed and botanical v_ reserve frames, and featured-first curation", () => {
    render(<Home />);

    const activitiesSection = screen.getByRole("region", {
      name: /Actividades/i,
    });
    expect(activitiesSection.getAttribute("id")).toBe("actividades");
    expect(activitiesSection.textContent).toContain("02 · Actividades");

    const scoped = within(activitiesSection);
    const cards = scoped.getAllByRole("article");
    expect(cards).toHaveLength(2);

    const titles = cards.map(
      (card) => within(card).getByRole("heading", { level: 3 }).textContent,
    );
    expect(titles).toEqual([
      "Talleres de Linux y autoalojamiento",
      "SalmorejoTech 2026",
    ]);
    expect(
      scoped.queryByRole("heading", {
        name: /Secretaría y gestión académica/i,
      }),
    ).toBeNull();

    for (const [index, card] of cards.entries()) {
      expect(card.style.getPropertyValue("--surface-radius")).toBe("28px");
      expect(card.style.getPropertyValue("--surface-padding")).toBe("16px");
      expect(card.style.getPropertyValue("--surface-inner-radius")).toBe(
        "12px",
      );
      expect(card.getAttribute("data-media-side")).toBe(
        index % 2 === 0 ? "left" : "right",
      );

      const mediaFrame = card.querySelector(".surface-inner");
      const heading = within(card).getByRole("heading", { level: 3 });
      expect(mediaFrame).not.toBeNull();
      expect(mediaFrame!.className).toContain("aspect-[16/10]");
      expect(
        Boolean(
          mediaFrame!.compareDocumentPosition(heading) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ).toBe(true);
    }

    const aslCard = cards[0]!;
    const aslScoped = within(aslCard);
    const aslPhoto = aslScoped.getByRole("img", {
      name: /Darío Martínez Kostyuk en el Aula de Software Libre/i,
    });
    expect(aslPhoto.getAttribute("src")).toContain("dario-asl.jpg");
    expect(aslScoped.getByText("Coordinador")).toBeDefined();
    expect(
      aslScoped.getByText("Aula de Software Libre · Universidad de Córdoba"),
    ).toBeDefined();
    expect(aslScoped.getAllByText("2023-09 — presente").length).toBeGreaterThan(
      0,
    );
    expect(
      aslScoped.getByText(
        /Hito: Coordinador \(2023–presente\) y Secretario \(2024–2025\)/i,
      ),
    ).toBeDefined();
    for (const techName of ["Linux", "Kubernetes", "Docker"]) {
      expect(aslScoped.getByText(techName)).toBeDefined();
    }
    expect(
      aslScoped
        .getByRole("link", { name: /Ver actividad/i })
        .getAttribute("href"),
    ).toBe("https://www.uco.es/aulasoftwarelibre");

    const salmorejoCard = cards[1]!;
    const salmorejoScoped = within(salmorejoCard);
    expect(salmorejoCard.querySelectorAll("img")).toHaveLength(0);
    const reserveInset = salmorejoCard.querySelector(".surface-inner");
    expect(reserveInset).not.toBeNull();
    expect(reserveInset!.querySelector("svg")).not.toBeNull();
    expect(reserveInset!.textContent).toContain("v_");
    expect(reserveInset!.textContent).toContain("2026");
    expect(reserveInset!.textContent).not.toContain("presente");
    expect(reserveInset!.textContent).toContain(
      "Coordinador general · SalmorejoTech",
    );
    expect(salmorejoScoped.getByText("Coordinador general")).toBeDefined();
    expect(salmorejoScoped.getByText("SalmorejoTech")).toBeDefined();
    expect(salmorejoScoped.queryByText(/Hito:/i)).toBeNull();
    expect(
      salmorejoScoped
        .getByRole("link", { name: /Ver actividad/i })
        .getAttribute("href"),
    ).toBe("https://salmorejo.tech/2026");
  });

  test("renders 01 · Proyectos, 02 · Actividades, and 03 · Trayectoria in exact landmark order below the hero without duplicating SalmorejoTech 2026 in #trayectoria", () => {
    render(<Home />);

    const heroHeader = screen
      .getByRole("heading", { level: 1, name: "Darío Martínez Kostyuk" })
      .closest("header")!;
    const regions = screen.getAllByRole("region");
    expect(regions.map((region) => region.getAttribute("id"))).toEqual([
      "proyectos",
      "actividades",
      "trayectoria",
    ]);
    expect(regions[0]!.textContent).toContain("01 · Proyectos");
    expect(regions[1]!.textContent).toContain("02 · Actividades");
    expect(regions[2]!.textContent).toContain("03 · Trayectoria");
    expect(
      Boolean(
        heroHeader.compareDocumentPosition(regions[0]!) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);

    const trajectorySection = screen.getByRole("region", {
      name: /Trayectoria/i,
    });
    expect(trajectorySection.getAttribute("id")).toBe("trayectoria");
    expect(trajectorySection.textContent).not.toMatch(
      /\bacademic\b|\bcommunity\b|\bexperience\b|\bMilestones\b/,
    );
    expect(trajectorySection.textContent).not.toMatch(/SalmorejoTech/i);

    const scoped = within(trajectorySection);
    const cards = scoped.getAllByRole("article");
    expect(cards).toHaveLength(2);

    const titles = cards.map(
      (card) => within(card).getByRole("heading", { level: 3 }).textContent,
    );
    expect(titles).toEqual([
      "Grado en Ingeniería Informática (Mención en Computación)",
      "Coordinador (2023–presente) y Secretario (2024–2025)",
    ]);

    const ucoScoped = within(cards[0]!);
    expect(ucoScoped.getByText("Formación académica")).toBeDefined();
    expect(ucoScoped.getByText("Universidad de Córdoba (UCO)")).toBeDefined();
    expect(ucoScoped.getByText("2023-09 — presente")).toBeDefined();

    const aslScoped = within(cards[1]!);
    expect(aslScoped.getByText("Comunidad")).toBeDefined();
    expect(
      aslScoped.getByText("Aula de Software Libre · Universidad de Córdoba"),
    ).toBeDefined();
    expect(aslScoped.getByText("2023-09 — presente")).toBeDefined();

    expect(
      scoped.queryByRole("button", { name: /Ver todo|Mostrar destacados/i }),
    ).toBeNull();
  });
});
