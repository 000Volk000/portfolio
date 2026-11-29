import { describe, expect, test } from "vitest";
import { BRAND_SPECIMEN_PORTFOLIO } from "./brand/portfolio-fixture";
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
});
