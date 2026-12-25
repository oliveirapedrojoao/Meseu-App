// Gráficos generativos da identidade "laboratório de espécimes": malhas topográficas,
// redes orgânicas e pétalas luminosas desenhadas em SVG (determinísticos, sem imagens).
import { useMemo, type ReactNode } from "react";

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => n.toFixed(1);

/** Malha "topográfica": linhas de cumeada em pseudo-3D. */
export function MeshWave({
  width = 240,
  height = 120,
  rows = 22,
  seed = 3,
  stroke = "currentColor",
  gradient,
  className,
}: {
  width?: number;
  height?: number;
  rows?: number;
  seed?: number;
  stroke?: string;
  gradient?: [string, string];
  className?: string;
}) {
  const paths = useMemo(() => {
    const r = rng(seed);
    const peaks = Array.from({ length: 3 }, () => ({ x: 0.2 + r() * 0.6, y: r(), h: 0.4 + r() * 0.6, w: 0.08 + r() * 0.12 }));
    const out: string[] = [];
    const cols = 60;
    for (let j = 0; j < rows; j++) {
      const v = j / (rows - 1);
      const base = height * 0.28 + v * height * 0.66;
      const skew = (1 - v) * width * 0.12;
      let d = "";
      for (let i = 0; i <= cols; i++) {
        const u = i / cols;
        let z = 0;
        for (const p of peaks) z += p.h * Math.exp(-((u - p.x) ** 2) / p.w - ((v - p.y) ** 2) / 0.12);
        z += 0.04 * Math.sin(u * 18 + j * 0.7);
        const x = skew + u * (width - skew * 1.6);
        const y = base - z * height * 0.34;
        d += `${i ? "L" : "M"}${f(x)} ${f(y)}`;
      }
      out.push(d);
    }
    return out;
  }, [width, height, rows, seed]);
  const gid = `mw-${seed}-${rows}`;
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden fill="none">
      {gradient && (
        <defs>
          <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={gradient[0]} />
            <stop offset="1" stopColor={gradient[1]} />
          </linearGradient>
        </defs>
      )}
      {paths.map((d, i) => (
        <path key={i} d={d} stroke={gradient ? `url(#${gid})` : stroke} strokeWidth="0.7" opacity={0.35 + (i / paths.length) * 0.65} />
      ))}
    </svg>
  );
}

/** Rede orgânica (nuvem de pontos ligada aos vizinhos + nervuras), como um scan. */
export function NetworkScan({ seed = 7, color = "var(--blue)", className }: { seed?: number; color?: string; className?: string }) {
  const { pts, links, veins, outline } = useMemo(() => {
    const r = rng(seed);
    const W = 520, H = 560;
    // contorno de uma forma orgânica (folha irregular)
    const shape = (t: number) => {
      const a = t * Math.PI * 2;
      const rad = 1 + 0.18 * Math.sin(3 * a + 0.6) + 0.12 * Math.sin(5 * a + 1.3) + 0.08 * Math.sin(9 * a);
      return [W * 0.5 + Math.cos(a) * rad * W * 0.36, H * 0.48 + Math.sin(a) * rad * H * 0.36 * (1 + 0.25 * Math.cos(a))];
    };
    let outline = "";
    for (let i = 0; i <= 160; i++) {
      const [x, y] = shape(i / 160);
      outline += `${i ? "L" : "M"}${f(x)} ${f(y)}`;
    }
    const inside = (x: number, y: number) => {
      const a = Math.atan2((y - H * 0.48), (x - W * 0.5));
      const [ex, ey] = shape(((a / (Math.PI * 2)) + 1) % 1);
      return Math.hypot(x - W * 0.5, y - H * 0.48) < Math.hypot(ex - W * 0.5, ey - H * 0.48);
    };
    const pts: [number, number][] = [];
    while (pts.length < 420) {
      const x = r() * W, y = r() * H;
      if (inside(x, y)) pts.push([x, y]);
    }
    const links: string[] = [];
    for (let i = 0; i < pts.length; i++) {
      const near = pts
        .map((p, j) => [j, Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])] as const)
        .filter(([j]) => j !== i)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3);
      for (const [j, dd] of near) if (j > i && dd < 46) links.push(`M${f(pts[i][0])} ${f(pts[i][1])}L${f(pts[j][0])} ${f(pts[j][1])}`);
    }
    // nervuras a partir da base
    const veins: string[] = [];
    const grow = (x: number, y: number, ang: number, len: number, depth: number) => {
      if (depth > 6 || len < 8) return;
      const nx = x + Math.cos(ang) * len, ny = y + Math.sin(ang) * len;
      const cx = x + Math.cos(ang + (r() - 0.5) * 0.6) * len * 0.5, cy = y + Math.sin(ang + (r() - 0.5) * 0.6) * len * 0.5;
      veins.push(`M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(nx)} ${f(ny)}`);
      const n = depth < 2 ? 3 : 2;
      for (let k = 0; k < n; k++) grow(nx, ny, ang + (k - (n - 1) / 2) * (0.5 + r() * 0.35), len * (0.62 + r() * 0.2), depth + 1);
    };
    for (let k = 0; k < 5; k++) grow(W * 0.42, H * 0.92, -Math.PI / 2 + (k - 2) * 0.42, 120 + r() * 40, 0);
    return { pts, links, veins, outline };
  }, [seed]);
  return (
    <svg className={className} viewBox="0 0 520 560" aria-hidden fill="none" stroke={color}>
      <path d={outline} strokeWidth="1.2" opacity="0.8" />
      <g strokeWidth="0.5" opacity="0.45">{links.map((d, i) => <path key={i} d={d} />)}</g>
      <g strokeWidth="0.9" opacity="0.85">{veins.map((d, i) => <path key={i} d={d} />)}</g>
      <g fill={color} stroke="none">{pts.filter((_, i) => i % 3 === 0).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.1" />)}</g>
    </svg>
  );
}

/** Pétalas luminosas em contornos (secção escura). */
export function PetalScan({ className }: { className?: string }) {
  const petals = useMemo(() => {
    const out: { d: string; o: number }[] = [];
    const cx = 300, cy = 300;
    const count = 5;
    for (let p = 0; p < count; p++) {
      const base = (p / count) * Math.PI * 2 - Math.PI / 2;
      for (let k = 0; k < 16; k++) {
        const s = 1 - k * 0.055;
        const len = 250 * s * (p % 2 ? 0.86 : 1);
        const wid = 0.62 * s;
        const tip = [cx + Math.cos(base) * len, cy + Math.sin(base) * len];
        const c1 = [cx + Math.cos(base - wid) * len * 0.75, cy + Math.sin(base - wid) * len * 0.75];
        const c2 = [cx + Math.cos(base + wid) * len * 0.75, cy + Math.sin(base + wid) * len * 0.75];
        out.push({
          d: `M${cx} ${cy}C${f(c1[0])} ${f(c1[1])} ${f(tip[0] - Math.cos(base + 1.2) * 40 * s)} ${f(tip[1] - Math.sin(base + 1.2) * 40 * s)} ${f(tip[0])} ${f(tip[1])}C${f(tip[0] + Math.cos(base + 1.2) * 30 * s)} ${f(tip[1] + Math.sin(base + 1.2) * 30 * s)} ${f(c2[0])} ${f(c2[1])} ${cx} ${cy}Z`,
          o: 0.18 + (1 - s) * 0.9,
        });
      }
    }
    return out;
  }, []);
  return (
    <svg className={className} viewBox="0 0 600 600" aria-hidden fill="none">
      <defs>
        <radialGradient id="petal-g" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff5cc8" />
          <stop offset="0.35" stopColor="#8a7dff" />
          <stop offset="1" stopColor="#2ee6e0" />
        </radialGradient>
        <filter id="petal-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g stroke="url(#petal-g)" strokeWidth="0.8" filter="url(#petal-glow)">
        {petals.map((p, i) => <path key={i} d={p.d} opacity={Math.min(1, p.o)} />)}
      </g>
      <circle cx="300" cy="300" r="10" fill="#2ee6e0" opacity="0.9" />
      <circle cx="300" cy="300" r="22" stroke="#2ee6e0" strokeWidth="0.6" opacity="0.6" />
    </svg>
  );
}

/** Ícones de linha para os cartões. */
export function IconVein({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden fill="none" stroke="currentColor" strokeWidth="0.9">
      <path d="M8 70 C30 20 80 6 114 8 C104 40 70 72 8 70 Z" />
      <path d="M8 70 L112 9" strokeWidth="1.3" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = 0.12 + i * 0.09;
        const x = 8 + 104 * t, y = 70 - 61 * t;
        return <path key={i} d={`M${f(x)} ${f(y)} q${f(-4 - i)} ${f(-14 + i)} ${f(-10 + i * 0.5)} ${f(-22 + i * 1.4)} M${f(x)} ${f(y)} q${f(8 - i * 0.4)} ${f(6)} ${f(14 - i)} ${f(14 - i)}`} opacity="0.7" />;
      })}
    </svg>
  );
}

export function IconBranch({ className }: { className?: string }) {
  const d = useMemo(() => {
    const r = rng(11);
    const out: string[] = [];
    const grow = (x: number, y: number, a: number, l: number, depth: number) => {
      if (depth > 4) return;
      const nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l;
      out.push(`M${f(x)} ${f(y)}L${f(nx)} ${f(ny)}`);
      grow(nx, ny, a - 0.5 - r() * 0.2, l * 0.68, depth + 1);
      grow(nx, ny, a + 0.5 + r() * 0.2, l * 0.68, depth + 1);
    };
    for (let k = 0; k < 6; k++) grow(60, 40, (k / 6) * Math.PI * 2, 13, 0);
    return out.join("");
  }, []);
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden fill="none" stroke="currentColor" strokeWidth="0.9">
      <path d={d} />
      <circle cx="60" cy="40" r="4" fill="currentColor" />
    </svg>
  );
}

/** Moldura com cantos em parêntesis retos e etiqueta técnica opcional. */
export function Frame({ label, children, className = "" }: { label?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      {label && <span className="frame-label">{label}</span>}
      {children}
    </div>
  );
}
