// Line-art illustrations for the project cards. Paper background, ink strokes, one teal accent.
const common = { stroke: "var(--ink)", strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function ThermaLoopIllo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
      <rect width="320" height="200" fill="var(--paper-3)" />
      {/* three racks, the middle one is on the liquid loop */}
      {[48, 128, 208].map((x) => (
        <g key={x}>
          <rect x={x} y="40" width="56" height="112" rx="4" {...common} fill="var(--paper)" />
          {[52, 72, 92, 112, 132].map((y) => (
            <rect key={y} x={x + 8} y={y} width="40" height="10" rx="2" {...common} fill={x === 128 ? "var(--teal-bright)" : "none"} />
          ))}
        </g>
      ))}
      {/* coolant loop */}
      <path d="M144 40 V24 H288 V164 H168 V152" {...common} stroke="var(--teal)" strokeWidth={2.4} />
      <circle cx="288" cy="96" r="12" {...common} fill="var(--paper)" />
      <path d="M283 96 H293 M288 91 V101" {...common} />
      <text x="156" y="184" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="10" fill="var(--teal)" letterSpacing="2">ONE RACK AT A TIME</text>
    </svg>
  );
}

export function ShadyIllo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
      <rect width="320" height="200" fill="var(--paper-3)" />
      {/* sun */}
      <circle cx="262" cy="52" r="18" fill="var(--teal-bright)" stroke="var(--ink)" strokeWidth="1.6" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1={262 + 26 * Math.cos((a * Math.PI) / 180)} y1={52 + 26 * Math.sin((a * Math.PI) / 180)} x2={262 + 34 * Math.cos((a * Math.PI) / 180)} y2={52 + 34 * Math.sin((a * Math.PI) / 180)} {...common} />
      ))}
      {/* rays onto the bus */}
      <path d="M240 70 L190 108 M232 84 L196 116" stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="3 4" />
      {/* bus */}
      <rect x="60" y="92" width="170" height="60" rx="8" {...common} fill="var(--paper)" />
      <rect x="72" y="102" width="28" height="22" rx="2" {...common} />
      <rect x="108" y="102" width="28" height="22" rx="2" {...common} />
      <rect x="144" y="102" width="28" height="22" rx="2" {...common} fill="var(--teal-bright)" opacity="0.9" />
      <rect x="180" y="102" width="28" height="22" rx="2" {...common} />
      <circle cx="92" cy="156" r="10" {...common} fill="var(--ink)" />
      <circle cx="198" cy="156" r="10" {...common} fill="var(--ink)" />
      <path d="M60 136 H230" {...common} />
      {/* shade side label */}
      <path d="M40 60 L40 92" {...common} />
      <text x="40" y="52" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="10" fill="var(--teal)" letterSpacing="2">SIT LEFT</text>
      <text x="160" y="182" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="10" fill="var(--graphite)" letterSpacing="2">UV · HIGH</text>
    </svg>
  );
}

export function UrecaIllo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
      <rect width="320" height="200" fill="var(--paper-3)" />
      {/* student bubble */}
      <path d="M36 52 H164 A8 8 0 0 1 172 60 V96 A8 8 0 0 1 164 104 H72 L52 122 V104 H36 A8 8 0 0 1 28 96 V60 A8 8 0 0 1 36 52 Z" {...common} fill="var(--paper)" />
      <text x="100" y="84" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="11" fill="var(--ink)">what&apos;s the answer?</text>
      {/* bot bubble */}
      <path d="M156 112 H284 A8 8 0 0 1 292 120 V156 A8 8 0 0 1 284 164 H268 V182 L248 164 H156 A8 8 0 0 1 148 156 V120 A8 8 0 0 1 156 112 Z" {...common} fill="var(--teal-bright)" />
      <text x="220" y="144" textAnchor="middle" fontFamily="var(--font-plex-mono)" fontSize="11" fill="var(--ink)">which forces act?</text>
      {/* incline with a block */}
      <path d="M200 96 L284 40" {...common} />
      <path d="M200 96 H284" {...common} />
      <rect x="230" y="60" width="22" height="16" rx="2" transform="rotate(-33 241 68)" {...common} fill="var(--paper)" />
      <path d="M241 78 L241 100" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="60" y="176" fontFamily="var(--font-plex-mono)" fontSize="10" fill="var(--graphite)" letterSpacing="2">SOCRATIC MODE · ON</text>
    </svg>
  );
}

export const illustrations: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  thermaloop: ThermaLoopIllo,
  shady: ShadyIllo,
  ureca: UrecaIllo,
};
