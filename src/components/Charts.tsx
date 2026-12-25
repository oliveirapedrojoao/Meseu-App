import type { ChartSpec } from "../../shared/pyRunner";

const PALETTE = ["#1d3557", "#3a7d5c", "#c08a1e", "#8a4f7d", "#457b9d", "#b5523b"];

function fmt(n: number) {
  return Number.isInteger(n) ? n.toLocaleString("pt-PT") : n.toLocaleString("pt-PT", { maximumFractionDigits: 2 });
}

export function BarChart({ spec }: { spec: ChartSpec }) {
  const data = spec.data ?? [];
  const max = Math.max(0, ...data.map((d) => d[1]));
  const labelW = Math.min(220, Math.max(60, ...data.map((d) => d[0].length * 7.2)));
  const rowH = 26;
  const width = 640;
  const chartW = width - labelW - 70;
  const height = data.length * rowH + 8;
  return (
    <figure className="chart">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Gráfico de barras: ${spec.title}`}>
        {data.map(([label, v], i) => {
          const w = max > 0 ? (Math.max(0, v) / max) * chartW : 0;
          const y = i * rowH + 4;
          return (
            <g key={i}>
              <text x={labelW - 8} y={y + rowH / 2 + 1} textAnchor="end" dominantBaseline="middle" className="chart-label">
                {label.length > 32 ? label.slice(0, 31) + "…" : label}
              </text>
              <rect x={labelW} y={y + 3} width={w} height={rowH - 8} rx={3} fill={PALETTE[0]} opacity={0.88}>
                <title>{`${label}: ${fmt(v)} ${spec.unit ?? ""}`}</title>
              </rect>
              <text x={labelW + w + 6} y={y + rowH / 2 + 1} dominantBaseline="middle" className="chart-value">
                {fmt(v)}
              </text>
            </g>
          );
        })}
        <line x1={labelW} x2={labelW} y1={0} y2={height} stroke="var(--line)" />
      </svg>
      {spec.unit && <p className="chart-note">Unidade: {spec.unit}. Eixo a partir de zero.</p>}
    </figure>
  );
}

export function LineChart({ spec }: { spec: ChartSpec }) {
  const series = Object.entries(spec.series ?? {});
  const xs = [...new Set(series.flatMap(([, pts]) => pts.map((p) => p[0])))];
  const numeric = xs.every((x) => typeof x === "number");
  const sortedX = numeric ? (xs as number[]).sort((a, b) => a - b) : xs;
  const ys = series.flatMap(([, pts]) => pts.map((p) => p[1]));
  const maxY = Math.max(1, ...ys);
  const W = 640, H = 280, L = 48, R = 16, T = 16, B = 36;
  const xPos = (x: string | number) => {
    if (numeric) {
      const min = sortedX[0] as number, max = sortedX[sortedX.length - 1] as number;
      return L + (max === min ? 0.5 : ((x as number) - min) / (max - min)) * (W - L - R);
    }
    const i = sortedX.indexOf(x);
    return L + (sortedX.length <= 1 ? 0.5 : i / (sortedX.length - 1)) * (W - L - R);
  };
  const yPos = (y: number) => T + (1 - y / maxY) * (H - T - B);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * maxY);
  return (
    <figure className="chart">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gráfico de linhas: ${spec.title}`}>
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={L} x2={W - R} y1={yPos(t)} y2={yPos(t)} stroke="var(--line)" strokeDasharray={i ? "3 3" : undefined} />
            <text x={L - 6} y={yPos(t)} textAnchor="end" dominantBaseline="middle" className="chart-value">
              {fmt(Math.round(t * 100) / 100)}
            </text>
          </g>
        ))}
        {sortedX.map((x, i) => (
          <text key={i} x={xPos(x)} y={H - B + 18} textAnchor="middle" className="chart-label">
            {String(x)}
          </text>
        ))}
        {series.map(([name, pts], si) => {
          const sorted = [...pts].sort((a, b) => sortedX.indexOf(a[0]) - sortedX.indexOf(b[0]));
          const d = sorted.map((p, i) => `${i ? "L" : "M"}${xPos(p[0])},${yPos(p[1])}`).join(" ");
          const color = PALETTE[si % PALETTE.length];
          return (
            <g key={name}>
              <path d={d} fill="none" stroke={color} strokeWidth={2.2} />
              {sorted.map((p, i) => (
                <circle key={i} cx={xPos(p[0])} cy={yPos(p[1])} r={3.5} fill={color}>
                  <title>{`${name ? name + " — " : ""}${p[0]}: ${fmt(p[1])}`}</title>
                </circle>
              ))}
            </g>
          );
        })}
      </svg>
      {series.length > 1 && (
        <ul className="chart-legend">
          {series.map(([name], i) => (
            <li key={name}>
              <span style={{ background: PALETTE[i % PALETTE.length] }} />
              {name}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

export function DataTable({ spec }: { spec: ChartSpec }) {
  return (
    <figure className="chart">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              {spec.columns?.map((c) => (
                <th key={c} scope="col">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spec.rows?.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {spec.truncated ? <p className="chart-note">… e mais {spec.truncated} linhas.</p> : null}
    </figure>
  );
}

const GROUP_COLORS = ["#1530e8", "#c2410c", "#0f8a7e", "#8a4f7d", "#b8860b", "#475569", "#d6336c", "#2b8a3e"];
const groupColor = (groups: string[], g: string) => GROUP_COLORS[Math.max(0, groups.indexOf(g)) % GROUP_COLORS.length];

function niceTicks(min: number, max: number, n = 5) {
  if (min === max) return [min];
  const step = (max - min) / (n - 1);
  return Array.from({ length: n }, (_, i) => min + i * step);
}

/** Gráfico de pontos ou mapa (longitude/latitude, com correção da escala pela latitude). */
export function ScatterChart({ spec }: { spec: ChartSpec }) {
  const pts = spec.points ?? [];
  const groups = [...new Set(pts.map((p) => p[3]).filter(Boolean))];
  const W = 640, L = 56, R = 16, T = 16, B = 44;
  let minX = Math.min(...pts.map((p) => p[0])), maxX = Math.max(...pts.map((p) => p[0]));
  let minY = Math.min(...pts.map((p) => p[1])), maxY = Math.max(...pts.map((p) => p[1]));
  if (!pts.length) { minX = minY = 0; maxX = maxY = 1; }
  const padX = (maxX - minX || 1) * 0.08, padY = (maxY - minY || 1) * 0.08;
  minX -= padX; maxX += padX; minY -= padY; maxY += padY;
  let H = 320;
  if (spec.map) {
    // Projeção equirretangular simples: 1° de longitude encolhe com o cosseno da latitude.
    const k = Math.cos((((minY + maxY) / 2) * Math.PI) / 180);
    const ratio = (maxY - minY) / ((maxX - minX) * k || 1);
    H = Math.max(220, Math.min(560, (W - L - R) * ratio + T + B));
  }
  const xPos = (x: number) => L + ((x - minX) / (maxX - minX)) * (W - L - R);
  const yPos = (y: number) => T + (1 - (y - minY) / (maxY - minY)) * (H - T - B);
  const label = pts.length <= 40;
  return (
    <figure className="chart">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${spec.map ? "Mapa" : "Gráfico de pontos"}: ${spec.title}`}>
        {spec.map && <rect x={L} y={T} width={W - L - R} height={H - T - B} fill="#eef3fb" />}
        {niceTicks(minY, maxY).map((t, i) => (
          <g key={`y${i}`}>
            <line x1={L} x2={W - R} y1={yPos(t)} y2={yPos(t)} stroke="var(--line)" strokeDasharray="3 3" />
            <text x={L - 6} y={yPos(t)} textAnchor="end" dominantBaseline="middle" className="chart-value">{fmt(Math.round(t * 100) / 100)}</text>
          </g>
        ))}
        {niceTicks(minX, maxX).map((t, i) => (
          <g key={`x${i}`}>
            <line x1={xPos(t)} x2={xPos(t)} y1={T} y2={H - B} stroke="var(--line)" strokeDasharray="3 3" />
            <text x={xPos(t)} y={H - B + 16} textAnchor="middle" className="chart-value">{fmt(Math.round(t * 100) / 100)}</text>
          </g>
        ))}
        {pts.map(([x, y, r, g], i) => (
          <g key={i}>
            <circle cx={xPos(x)} cy={yPos(y)} r={spec.map ? 5 : 4} fill={groupColor(groups, g)} fillOpacity={0.8} stroke="#fff" strokeWidth={1}>
              <title>{`${r ? r + " — " : ""}${spec.xLabel || "x"}: ${fmt(x)}, ${spec.yLabel || "y"}: ${fmt(y)}${g ? ` (${g})` : ""}`}</title>
            </circle>
            {label && r && <text x={xPos(x) + 7} y={yPos(y) + 3} className="chart-label" fontSize={10}>{r}</text>}
          </g>
        ))}
        {spec.xLabel && <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" className="chart-label">{spec.xLabel}</text>}
        {spec.yLabel && <text x={12} y={(T + H - B) / 2} textAnchor="middle" className="chart-label" transform={`rotate(-90 12 ${(T + H - B) / 2})`}>{spec.yLabel}</text>}
      </svg>
      {groups.length > 0 && (
        <ul className="chart-legend">
          {groups.map((g) => <li key={g}><span style={{ background: groupColor(groups, g) }} />{g}</li>)}
        </ul>
      )}
      {spec.map && <p className="chart-note">Projeção equirretangular simplificada (sem fundo cartográfico).</p>}
    </figure>
  );
}

/** Rede com disposição circular (os nós mais ligados ficam maiores). */
export function NetworkChart({ spec }: { spec: ChartSpec }) {
  const nodes = [...(spec.nodes ?? [])].sort((a, b) => b.size - a.size);
  const edges = spec.edges ?? [];
  const groups = [...new Set(nodes.map((n) => n.group ?? "").filter(Boolean))];
  const W = 640, H = 480, cx = W / 2, cy = H / 2, rad = Math.min(W, H) / 2 - 70;
  const pos = new Map(nodes.map((n, i) => {
    const a = (2 * Math.PI * i) / Math.max(1, nodes.length) - Math.PI / 2;
    return [n.id, { x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a), a }];
  }));
  const maxSize = Math.max(1, ...nodes.map((n) => n.size));
  const maxW = Math.max(1, ...edges.map((e) => e[2]));
  return (
    <figure className="chart">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Rede: ${spec.title}`}>
        {spec.directed && (
          <defs>
            <marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#64748b" />
            </marker>
          </defs>
        )}
        {edges.map(([a, b, w], i) => {
          const p = pos.get(a), q = pos.get(b);
          if (!p || !q) return null;
          return (
            <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#64748b" strokeOpacity={0.55} strokeWidth={0.8 + (2.6 * w) / maxW} markerEnd={spec.directed ? "url(#seta)" : undefined}>
              <title>{`${a} → ${b}: ${fmt(w)}`}</title>
            </line>
          );
        })}
        {nodes.map((n) => {
          const p = pos.get(n.id)!;
          const r = 5 + 11 * Math.sqrt(n.size / maxSize);
          const right = Math.cos(p.a) >= 0;
          return (
            <g key={n.id}>
              <circle cx={p.x} cy={p.y} r={r} fill={n.group ? groupColor(groups, n.group) : "#1530e8"} stroke="#fff" strokeWidth={1.5}>
                <title>{`${n.id}: grau ponderado ${fmt(n.size)}`}</title>
              </circle>
              <text x={p.x + (right ? r + 4 : -r - 4)} y={p.y + 3} textAnchor={right ? "start" : "end"} className="chart-label" fontSize={11}>{n.id}</text>
            </g>
          );
        })}
      </svg>
      {groups.length > 0 && (
        <ul className="chart-legend">{groups.map((g) => <li key={g}><span style={{ background: groupColor(groups, g) }} />{g}</li>)}</ul>
      )}
      <p className="chart-note">Disposição circular; o tamanho do nó é proporcional ao grau ponderado e a espessura da ligação ao peso.</p>
    </figure>
  );
}

/** Imagem em tons de cinzento (cada valor 0–255 é um píxel). */
export function ImageChart({ spec }: { spec: ChartSpec }) {
  const px = spec.pixels ?? [];
  const h = px.length, w = Math.max(0, ...px.map((r) => r.length));
  const cell = Math.max(3, Math.min(18, Math.floor(360 / Math.max(1, w))));
  return (
    <figure className="chart">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <svg viewBox={`0 0 ${w * cell} ${h * cell}`} width={w * cell} style={{ maxWidth: "100%", imageRendering: "pixelated" }} role="img" aria-label={`Imagem ${w}×${h}: ${spec.title}`}>
        {px.map((row, y) => row.map((v, x) => <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={`rgb(${v},${v},${v})`} />))}
      </svg>
      <p className="chart-note">{w} × {h} píxeis · 0 = preto, 255 = branco.</p>
    </figure>
  );
}

/** Pré-visualização de HTML gerado pelo aluno, num iframe isolado (sem scripts). */
function HtmlPreview({ spec }: { spec: ChartSpec }) {
  const doc = `<!DOCTYPE html><html lang="pt"><head><meta charset="utf-8"><style>body{font:15px/1.5 system-ui,sans-serif;margin:12px;color:#0a0b0e}img{max-width:100%}</style></head><body>${spec.html ?? ""}</body></html>`;
  return (
    <figure className="chart html-preview">
      {spec.title && <figcaption>{spec.title}</figcaption>}
      <iframe title={spec.title || "Pré-visualização"} sandbox="" srcDoc={doc} />
    </figure>
  );
}

export function ChartView({ spec }: { spec: ChartSpec }) {
  if (spec.kind === "html") return <HtmlPreview spec={spec} />;
  if (spec.kind === "scatter") return <ScatterChart spec={spec} />;
  if (spec.kind === "network") return <NetworkChart spec={spec} />;
  if (spec.kind === "image") return <ImageChart spec={spec} />;
  if (spec.kind === "bar") return <BarChart spec={spec} />;
  if (spec.kind === "line") return <LineChart spec={spec} />;
  return <DataTable spec={spec} />;
}
