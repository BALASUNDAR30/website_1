/* Custom SVG illustrations. All are decorative schematics, not real data. */
const NAVY = "#1B3A6B";
const BLUE = "#2563EB";
const TEAL = "#3B9BF5";

type ArtProps = { className?: string; title?: string };

function Svg({
  children,
  className,
  title,
  viewBox,
}: ArtProps & { children: React.ReactNode; viewBox: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

/** DNA double helix */
export function HelixArt({ className, title }: ArtProps) {
  const rungs = Array.from({ length: 14 }, (_, i) => i);
  const pts = (phase: number) =>
    Array.from({ length: 57 }, (_, i) => {
      const y = i * 7;
      const x = 100 + Math.sin(i / 4.5 + phase) * 55;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y}`;
    }).join(" ");
  return (
    <Svg viewBox="0 0 200 400" className={className} title={title}>
      {rungs.map((i) => {
        const y = 14 + i * 28;
        const idx = y / 7;
        // rounded so server and browser agree on floating-point output (avoids hydration mismatch)
        const a = +(100 + Math.sin(idx / 4.5) * 55).toFixed(2);
        const b = +(100 + Math.sin(idx / 4.5 + Math.PI) * 55).toFixed(2);
        return (
          <line key={i} x1={a} y1={y} x2={b} y2={y} stroke={TEAL} strokeWidth="2" opacity="0.5" />
        );
      })}
      <path d={pts(0)} fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <path d={pts(Math.PI)} fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </Svg>
  );
}

/** Connected nodes / intelligent systems */
export function NetworkArt({ className, title }: ArtProps) {
  const nodes: [number, number][] = [
    [40, 60], [120, 30], [200, 80], [280, 40], [80, 150], [170, 160], [260, 140], [330, 110], [130, 250], [230, 240], [310, 230],
  ];
  const edges = [[0,1],[1,2],[2,3],[0,4],[1,5],[2,5],[2,6],[3,7],[4,5],[5,6],[6,7],[4,8],[5,8],[5,9],[6,9],[6,10],[7,10],[8,9],[9,10]];
  return (
    <Svg viewBox="0 0 370 290" className={className} title={title}>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={BLUE} strokeWidth="1.5" opacity="0.35" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 9 : 6} fill={i % 3 === 0 ? TEAL : BLUE} className="pulse-node" style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
    </Svg>
  );
}

/** Dashboard / analytics */
export function DashboardArt({ className, title }: ArtProps) {
  const bars = [38, 62, 48, 80, 66, 94, 74];
  return (
    <Svg viewBox="0 0 370 260" className={className} title={title}>
      <rect x="2" y="2" width="366" height="256" rx="14" fill="#FFFFFF" stroke="#DBE6F6" strokeWidth="2" />
      <rect x="2" y="2" width="366" height="34" rx="14" fill="#F2F7FE" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={22 + i * 16} cy="19" r="4" fill={i === 0 ? TEAL : "#C5D3EA"} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={20 + i * 112} y="52" width="100" height="46" rx="8" fill="#F2F7FE" />
          <rect x={30 + i * 112} y="62" width="34" height="5" rx="2.5" fill="#8DA0BF" />
          <rect x={30 + i * 112} y="76" width="56" height="10" rx="3" fill={[BLUE, TEAL, NAVY][i]} />
        </g>
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={30 + i * 26} y={236 - h * 1.1} width="16" height={h * 1.1} rx="3" fill={BLUE} opacity={0.35 + i * 0.09} />
      ))}
      <polyline points="220,220 250,196 280,206 310,168 346,150" fill="none" stroke={TEAL} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[[220,220],[250,196],[280,206],[310,168],[346,150]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#FFFFFF" stroke={TEAL} strokeWidth="2.5" />
      ))}
    </Svg>
  );
}

/** Crop rows / agri-tech */
export function FieldArt({ className, title }: ArtProps) {
  return (
    <Svg viewBox="0 0 370 220" className={className} title={title}>
      <circle cx="300" cy="46" r="22" fill={TEAL} opacity="0.25" />
      {[0, 1, 2, 3, 4].map((r) => (
        <path key={r} d={`M${20 + r * 8} ${210 - r * 8} Q ${185} ${120 - r * 12} ${350 - r * 8} ${210 - r * 8}`} fill="none" stroke={r % 2 ? BLUE : TEAL} strokeWidth="2" opacity={0.25 + r * 0.12} />
      ))}
      {[70, 130, 190, 250, 310].map((x, i) => (
        <g key={x} transform={`translate(${x} ${150 - (i % 2) * 14})`}>
          <line x1="0" y1="0" x2="0" y2="-34" stroke={NAVY} strokeWidth="2.5" />
          <path d="M0 -20 q -16 -4 -18 -18 q 16 0 18 18" fill={TEAL} />
          <path d="M0 -28 q 16 -4 18 -18 q -16 0 -18 18" fill={BLUE} />
        </g>
      ))}
    </Svg>
  );
}

/** Subtle hero composition: helix + network + grid */
export function HeroVisual({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div className="absolute inset-0 rounded-[2rem] border border-line bg-surface/70 shadow-[0_30px_80px_-30px_rgba(20,36,58,0.25)]" />
        <div className="grid-bg absolute inset-0 rounded-[2rem] opacity-80" />
        <HelixArt className="drift absolute left-[6%] top-[6%] h-[88%] w-auto opacity-90" />
        <NetworkArt className="absolute right-[4%] top-[8%] w-[56%]" />
        <DashboardArt className="absolute bottom-[7%] right-[5%] w-[56%] shadow-[0_20px_40px_-20px_rgba(20,36,58,0.3)] rounded-2xl" />
      </div>
    </div>
  );
}

/* ---- project visualisations: illustrative schematics only ---- */
export function ProjectArt({ kind, className, title }: { kind: "gwas" | "assembly" | "spectrum" } & ArtProps) {
  if (kind === "gwas") {
    const dots = Array.from({ length: 150 }, (_, i) => {
      const x = 14 + (i / 150) * 342;
      const peak = Math.exp(-Math.pow((i - 92) / 4, 2)) * 90 + Math.exp(-Math.pow((i - 34) / 3, 2)) * 45;
      const y = 150 - (((i * 37) % 23) + 4) - peak;
      return { x: +x.toFixed(2), y: +y.toFixed(2), c: Math.floor(i / 30) % 2 ? BLUE : NAVY, hi: peak > 30 };
    });
    return (
      <Svg viewBox="0 0 370 180" className={className} title={title}>
        <rect width="370" height="180" fill="#F2F7FE" />
        <line x1="14" y1="152" x2="356" y2="152" stroke="#8DA0BF" />
        <line x1="14" y1="70" x2="356" y2="70" stroke={TEAL} strokeDasharray="4 4" opacity="0.7" />
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.hi ? 3.4 : 2.4} fill={d.hi ? TEAL : d.c} opacity={d.hi ? 1 : 0.7} />
        ))}
      </Svg>
    );
  }
  if (kind === "assembly") {
    return (
      <Svg viewBox="0 0 370 180" className={className} title={title}>
        <rect width="370" height="180" fill="#F2F7FE" />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x="14" y={22 + r * 28} width="342" height="14" rx="7" fill="#DBE6F6" />
            <rect x={14 + (r * 37) % 120} y={22 + r * 28} width={160 + ((r * 53) % 150)} height="14" rx="7" fill={r % 2 ? BLUE : TEAL} opacity="0.85" />
          </g>
        ))}
      </Svg>
    );
  }
  const peaks = [[40, 40], [78, 90], [110, 55], [150, 120], [186, 70], [226, 100], [262, 45], [306, 80]];
  return (
    <Svg viewBox="0 0 370 180" className={className} title={title}>
      <rect width="370" height="180" fill="#F2F7FE" />
      <line x1="14" y1="150" x2="356" y2="150" stroke="#8DA0BF" />
      {peaks.map(([x, h], i) => (
        <line key={i} x1={x + 8} y1="150" x2={x + 8} y2={150 - h} stroke={i % 3 === 0 ? TEAL : BLUE} strokeWidth="3" strokeLinecap="round" />
      ))}
    </Svg>
  );
}

export function ArticleArt({ index, className }: { index: number; className?: string }) {
  const kinds = [HelixArt, NetworkArt, DashboardArt, FieldArt];
  const K = kinds[index % kinds.length];
  return (
    <div className={`flex items-center justify-center bg-soft grid-bg ${className ?? ""}`}>
      <K className="h-full max-h-40 w-auto p-4" />
    </div>
  );
}
