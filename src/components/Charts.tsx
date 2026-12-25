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
  if (spec.kind === "bar") return <BarChart spec={spec} />;
  if (spec.kind === "line") return <LineChart spec={spec} />;
  return <DataTable spec={spec} />;
}
