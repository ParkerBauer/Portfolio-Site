const boxes = [
  { id: "browser", label: "Browser", x: 20 },
  { id: "cloudflare", label: "Cloudflare", x: 175 },
  { id: "tunnel", label: "Tunnel", x: 330 },
  { id: "caddy", label: "Caddy", x: 485 },
];

export default function HostingDiagram() {
  return (
    <svg
      className="hosting-diagram"
      viewBox="0 0 780 180"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Diagram: Browser connects through Cloudflare, a Cloudflare Tunnel, then Caddy, which reverse-proxies to project containers and Postgres."
    >
      {boxes.map((b, i) => (
        <g key={b.id}>
          <rect x={b.x} y="60" width="130" height="56" rx="8" className="box" />
          <text x={b.x + 65} y="93" textAnchor="middle" className="box-label">
            {b.label}
          </text>
          {i < boxes.length - 1 && (
            <line
              x1={b.x + 130}
              y1="88"
              x2={b.x + 145}
              y2="88"
              className="arrow"
              markerEnd="url(#arrowhead)"
            />
          )}
        </g>
      ))}

      <line x1="615" y1="88" x2="630" y2="88" className="arrow" markerEnd="url(#arrowhead)" />

      <rect x="635" y="20" width="130" height="50" rx="8" className="box box--target" />
      <text x="700" y="50" textAnchor="middle" className="box-label">
        Project containers
      </text>

      <rect x="635" y="106" width="130" height="50" rx="8" className="box box--target" />
      <text x="700" y="136" textAnchor="middle" className="box-label">
        Postgres
      </text>

      <line x1="620" y1="88" x2="620" y2="45" className="arrow-branch" />
      <line x1="620" y1="45" x2="633" y2="45" className="arrow" markerEnd="url(#arrowhead)" />
      <line x1="620" y1="88" x2="620" y2="131" className="arrow-branch" />
      <line x1="620" y1="131" x2="633" y2="131" className="arrow" markerEnd="url(#arrowhead)" />

      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" className="arrowhead-fill" />
        </marker>
      </defs>
    </svg>
  );
}
