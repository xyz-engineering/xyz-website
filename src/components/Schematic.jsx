const node = {
  fill: "#16273D",
  stroke: "#33445C",
};

function Node({ x, y, w = 118, h = 54, code, label, accent = "#2C52F5" }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height={h} rx="9" fill={node.fill} stroke={node.stroke} />
      <rect x="0" y="0" width="4" height={h} rx="2" fill={accent} />
      <text
        x="16"
        y="23"
        fill="#EDF2F8"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="13"
        fontWeight="600"
        letterSpacing="1.5"
      >
        {code}
      </text>
      <text
        x="16"
        y="40"
        fill="#8FA2BA"
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="8.5"
        letterSpacing="0.8"
      >
        {label}
      </text>
    </g>
  );
}

export default function Schematic() {
  return (
    <div className="schematic-panel" aria-label="Diagram of XYZ systems exchanging data through one core ledger">
      <div className="schematic-titlebar">
        <span>xyz / systems-map</span>
        <span className="live">
          <span className="dot" /> all systems operational
        </span>
      </div>
      <svg
        className="schematic-svg"
        viewBox="0 0 520 340"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#22344C" />
          </pattern>
        </defs>
        <rect width="520" height="340" rx="10" fill="#0F1C2E" />
        <rect width="520" height="340" rx="10" fill="url(#grid)" />

        {/* connectors (static base) */}
        <g stroke="#2B3D57" strokeWidth="1.5" fill="none">
          <path d="M138 84 H 201 V 143" />
          <path d="M382 84 H 319 V 143" />
          <path d="M138 256 H 201 V 197" />
          <path d="M382 256 H 319 V 197" />
        </g>
        {/* animated flows */}
        <g stroke="#2C52F5" strokeWidth="2" fill="none" strokeLinecap="round">
          <path className="flow-line" d="M138 84 H 201 V 143" />
          <path className="flow-line flow-slow" d="M382 84 H 319 V 143" />
          <path className="flow-line flow-slow" d="M138 256 H 201 V 197" />
          <path className="flow-line" d="M382 256 H 319 V 197" />
        </g>

        {/* satellite modules */}
        <Node x={20} y={57} code="ERP" label="RESOURCE PLANNING" />
        <Node x={382} y={57} code="LOS" label="LOAN ORIGINATION" accent="#0E9F74" />
        <Node x={20} y={229} code="PAY" label="RECONCILIATION" accent="#D99000" />
        <Node x={382} y={229} code="BI" label="ANALYTICS" accent="#7A5CF0" />

        {/* core */}
        <g transform="translate(196, 138)">
          <rect width="128" height="64" rx="10" fill="#2C52F5" />
          <text
            x="64"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="14"
            fontWeight="600"
            letterSpacing="2"
          >
            CORE
          </text>
          <text
            x="64"
            y="47"
            textAnchor="middle"
            fill="#C6D3FF"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="8.5"
            letterSpacing="1"
          >
            ONE SOURCE OF TRUTH
          </text>
        </g>

        {/* footnotes */}
        <g
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="9"
          letterSpacing="1"
          fill="#5F7390"
        >
          <text x="24" y="320">UPTIME 99.98%</text>
          <text x="200" y="320">AUDIT TRAIL: ON</text>
          <text x="382" y="320">LATENCY &lt; 120MS</text>
        </g>
      </svg>
    </div>
  );
}
