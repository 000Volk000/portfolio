import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { HomelabArchitectureDiagram } from "./homelab-architecture-diagram";

describe("HomelabArchitectureDiagram", () => {
  test("renders the real single-node Raspberry Pi 5 K3s topology with concentric corners and accessible Spanish label", () => {
    render(<HomelabArchitectureDiagram />);

    const svg = screen.getByRole("img", {
      name: /Arquitectura del homelab K3s en Raspberry Pi 5/i,
    });
    expect(svg.getAttribute("class")).toContain("mix-blend-multiply");

    const text = svg.textContent ?? "";
    for (const expected of [
      "deSEC · Router",
      "GitHub Actions",
      "Raspberry Pi 5 · K3s",
      "1 nodo · NVMe",
      "Traefik · TLS",
      "lego · DDNS",
      "Argo CD",
      "Apps · Pods",
    ]) {
      expect(text).toContain(expected);
    }

    expect(text).not.toMatch(/Argo Workflows|bare-metal|Helm · PVC/i);

    const rects = Array.from(svg.querySelectorAll("rect"));
    const hostRect = rects.find((rect) => rect.getAttribute("rx") === "14");
    expect(hostRect).toBeDefined();

    const innerRects = rects.filter((rect) => rect.getAttribute("rx") === "6");
    expect(innerRects).toHaveLength(3);
  });
});
