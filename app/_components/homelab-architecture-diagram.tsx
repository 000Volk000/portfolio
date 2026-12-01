export function HomelabArchitectureDiagram() {
  return (
    <svg
      role="img"
      aria-label="Arquitectura del laboratorio K3s bare-metal: entrada DNS y SSL, clúster K3s sobre Linux bare-metal y entrega continua con Argo Workflows"
      viewBox="0 0 380 116"
      fill="none"
      className="block h-auto w-full mix-blend-multiply dark:mix-blend-normal"
    >
      <g aria-hidden="true">
        <rect
          width="380"
          height="116"
          className="fill-white dark:fill-surface-2"
        />

        <rect
          x="12"
          y="24"
          width="104"
          height="68"
          rx="8"
          className="fill-brand-50 stroke-border-strong dark:fill-surface-3 dark:stroke-border-default"
          strokeWidth={1.5}
        />
        <text
          x="64"
          y="53"
          textAnchor="middle"
          className="fill-foreground font-mono text-[12px] font-medium"
        >
          Red y entrada
        </text>
        <text
          x="64"
          y="71"
          textAnchor="middle"
          className="fill-muted font-mono text-[10.5px] font-normal"
        >
          DNS · SSL
        </text>

        <path
          d="M116 58H134"
          className="stroke-border-strong"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <path
          d="M130 53.5L135 58L130 62.5"
          className="stroke-border-strong"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect
          x="138"
          y="18"
          width="104"
          height="80"
          rx="8"
          className="fill-accent-soft stroke-border-strong"
          strokeWidth={1.5}
        />
        <text
          x="190"
          y="52"
          textAnchor="middle"
          className="fill-foreground font-mono text-[12.5px] font-medium"
        >
          Clúster K3s
        </text>
        <text
          x="190"
          y="71"
          textAnchor="middle"
          className="fill-accent font-mono text-[10.5px] font-normal"
        >
          Linux bare-metal
        </text>

        <path
          d="M242 58H260"
          className="stroke-accent"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <path
          d="M256 53.5L261 58L256 62.5"
          className="stroke-accent"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect
          x="264"
          y="24"
          width="104"
          height="68"
          rx="8"
          className="fill-brand-50 stroke-border-strong dark:fill-surface-3 dark:stroke-border-default"
          strokeWidth={1.5}
        />
        <text
          x="316"
          y="53"
          textAnchor="middle"
          className="fill-foreground font-mono text-[12px] font-medium"
        >
          Entrega
        </text>
        <text
          x="316"
          y="71"
          textAnchor="middle"
          className="fill-muted font-mono text-[10.5px] font-normal"
        >
          Argo · Docker
        </text>
      </g>
    </svg>
  );
}
