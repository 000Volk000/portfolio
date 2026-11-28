import { createPortfolio, type Portfolio } from "@/domain/portfolio";

const validatedSpecimenPortfolio = createPortfolio({
  vukio: {
    fullName: "Darío Martínez Kostyuk",
    alias: "Vukio",
    domain: "vukio.dev",
    headline:
      "Ingeniería de sistemas, Rust, Kubernetes, Linux e infraestructura autoalojada.",
  },
  technologies: [
    { id: "rust", name: "Rust" },
    { id: "kubernetes", name: "Kubernetes" },
    { id: "talos-linux", name: "Talos Linux" },
    { id: "linux", name: "Linux" },
    { id: "ebpf", name: "eBPF" },
    { id: "cilium", name: "Cilium" },
    { id: "fluxcd", name: "FluxCD" },
  ],
  trajectory: {
    milestones: [
      {
        id: "uco-ingenieria-informatica",
        title: "Grado en Ingeniería Informática",
        organization: "Universidad de Córdoba (UCO)",
        category: "academic",
        startDate: "2021-09",
        endDate: "2025-06",
        summary:
          "Especialización en arquitectura de computadores, redes y sistemas operativos POSIX.",
      },
      {
        id: "aula-software-libre",
        title: "Coordinación de infraestructura y talleres",
        organization: "Aula de Software Libre · UCO",
        category: "community",
        startDate: "2022-10",
        summary:
          "Administración de servicios libres universitarios y formación práctica en Linux y contenedores.",
      },
      {
        id: "salmorejotech",
        title: "Infraestructura y organización técnica",
        organization: "SalmorejoTech",
        category: "community",
        startDate: "2023-02",
        summary:
          "Operación de plataforma web y soporte técnico para el congreso tecnológico anual en Córdoba.",
      },
    ],
  },
  projects: [
    {
      id: "vukio-homelab",
      title: "Clúster Kubernetes bare-metal",
      summary:
        "Clúster declarativo autoalojado sobre nodos Talos Linux inmutables, red eBPF con Cilium y reconciliación continua mediante FluxCD sin acceso SSH imperativo.",
      status: "self-hosted",
      period: "2024 — presente",
      technologyIds: ["kubernetes", "talos-linux", "cilium", "fluxcd"],
      milestoneId: "aula-software-libre",
      links: {
        repositoryUrl: "https://github.com/000Volk000/vukio-homelab",
        documentationUrl: "https://docs.vukio.dev/homelab",
        deploymentUrl: "https://status.vukio.dev",
      },
      diagram: {
        alt: "Topología de red del clúster bare-metal: ingreso TLS hacia malla Cilium eBPF, plano Talos Linux y reconciliación FluxCD",
        caption:
          "Diagrama opcional sobre fondo claro con mezcla multiplicativa en modo claro y radio interior concéntrico (28px − 20px = 8px).",
      },
    },
    {
      id: "ferrum-ctl",
      title: "ferrum-ctl — Diagnóstico CLI para nodos Linux",
      summary:
        "Herramienta de línea de comandos escrita en Rust sin dependencias de tiempo de ejecución para auditar presión de memoria PSI, cgroups v2 y latencia de sockets.",
      status: "open-source",
      period: "2025",
      technologyIds: ["rust", "linux", "ebpf"],
      links: {
        repositoryUrl: "https://github.com/000Volk000/ferrum-ctl",
        documentationUrl: "https://docs.rs/ferrum-ctl",
      },
    },
    {
      id: "salmorejotech-infra",
      title: "Plataforma declarativa para SalmorejoTech",
      summary:
        "Despliegue reproducible y observabilidad ligera para soportar picos de tráfico durante la apertura de entradas y publicación de agenda.",
      status: "production",
      period: "2024",
      technologyIds: ["kubernetes", "linux", "rust"],
      milestoneId: "salmorejotech",
      links: {
        repositoryUrl: "https://github.com/SalmorejoTech/plataforma",
        deploymentUrl: "https://salmorejotech.com",
      },
    },
    {
      id: "k8s-lease-warden",
      title: "k8s-lease-warden — Operador de concesiones",
      summary:
        "Controlador experimental en Rust para vigilar renovación de leases críticos y drenaje ordenado en nodos domésticos con energía acotada.",
      status: "wip",
      period: "2026 — en curso",
      technologyIds: ["rust", "kubernetes"],
      links: {
        repositoryUrl: "https://github.com/000Volk000/k8s-lease-warden",
      },
    },
  ],
});

if (!validatedSpecimenPortfolio.ok) {
  throw new Error(
    `Invalid /brand Portfolio fixture: ${validatedSpecimenPortfolio.errors.join("; ")}`,
  );
}

export const BRAND_SPECIMEN_PORTFOLIO: Portfolio =
  validatedSpecimenPortfolio.portfolio;
