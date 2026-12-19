"use client";
import { useState } from "react";

/* Interactive charts in brand colours. One series uses ink, and the highlight
   uses red or blue, a pair validated for colour-blind separation on the
   paper surface. Every chart has hover tooltips and a table view. */

function niceStep(max: number) {
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const n = raw / mag;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * mag;
}
const tickLabel = (v: number) =>
  v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${+(v / 1e3).toFixed(1)}K` : `${+v.toFixed(2)}`;

type Datum = { label: string; value: number; note?: string };
export type Fmt = "int" | "millions" | "thousands" | "dec2";
const FORMATS: Record<Fmt, (v: number) => string> = {
  int: (v) => v.toLocaleString("en-GB"),
  millions: (v) => `${(v / 1e6).toFixed(2)}M`,
  thousands: (v) => `${Math.round(v / 1000)}K`,
  dec2: (v) => v.toFixed(2),
};

export function BarChart({
  title, note, data, unit = "", highlight, fmt = "int", baseline, baselineLabel, horizontal = false,
}: {
  title: string; note?: string; data: Datum[]; unit?: string; highlight?: number; fmt?: Fmt;
  baseline?: number; baselineLabel?: string; horizontal?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const format = FORMATS[fmt];
  const step = niceStep(Math.max(...data.map((d) => d.value), baseline ?? 0) * 1.05);
  const max = Math.ceil((Math.max(...data.map((d) => d.value), baseline ?? 0) * 1.05) / step) * step;
  const ticks = Array.from({ length: Math.round(max / step) }, (_, i) => (i + 1) * step);
  const W = 640, H = horizontal ? Math.max(200, data.length * 46 + 40) : 300, padL = horizontal ? 190 : 46, padB = horizontal ? 20 : 44, padT = 24;
  const plotW = W - padL - 20, plotH = H - padT - padB;

  return (
    <figure className="chart-card" style={{ margin: 0 }}>
      <h3>{title}</h3>
      {note && <p className="note">{note}</p>}
      <div className="chart" data-hover={hover !== null}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}. ${data.map((d) => `${d.label}: ${format(d.value)}${unit}`).join("; ")}`}>
          {!horizontal && ticks.map((v) => (
            <g key={v}>
              <line className="grid-line" x1={padL} x2={W - 20} y1={padT + plotH * (1 - v / max)} y2={padT + plotH * (1 - v / max)} />
              <text className="tick" x={padL - 8} y={padT + plotH * (1 - v / max) + 4} textAnchor="end">{tickLabel(v)}{unit}</text>
            </g>
          ))}
          {data.map((d, i) => {
            const fill = i === highlight ? "var(--red)" : "var(--ink)";
            if (horizontal) {
              const bh = 28, y = padT + i * 46, w = (d.value / max) * plotW;
              return (
                <g key={d.label} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                  <text className="lbl" x={padL - 10} y={y + 19} textAnchor="end">{d.label}</text>
                  <path className="bar" data-active={hover === i} d={`M${padL},${y} h${Math.max(0, w - 4)} q4,0 4,4 v${bh - 8} q0,4 -4,4 h${-Math.max(0, w - 4)} z`} fill={fill} />
                  <text className="val" x={padL + w + 8} y={y + 19}>{format(d.value)}{unit}</text>
                  <rect className="hit" x={0} y={y - 6} width={W} height={40} />
                </g>
              );
            }
            const slot = plotW / data.length, bw = Math.min(64, slot * 0.62), x = padL + i * slot + (slot - bw) / 2, h = (d.value / max) * plotH, y = padT + plotH - h;
            return (
              <g key={d.label} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <path className="bar" data-active={hover === i} d={`M${x},${padT + plotH} v${-(h - 4)} q0,-4 4,-4 h${bw - 8} q4,0 4,4 v${h - 4} z`} fill={fill} />
                {(i === highlight || hover === i || data.length <= 5) && <text className="val" x={x + bw / 2} y={y - 8} textAnchor="middle">{format(d.value)}{unit}</text>}
                <text className="tick" x={x + bw / 2} y={padT + plotH + 20} textAnchor="middle">{d.label}</text>
                <rect className="hit" x={padL + i * slot} y={padT} width={slot} height={plotH + 30} />
              </g>
            );
          })}
          {baseline !== undefined && !horizontal && (
            <g>
              <line x1={padL} x2={W - 20} y1={padT + plotH * (1 - baseline / max)} y2={padT + plotH * (1 - baseline / max)} stroke="var(--blue)" strokeWidth={2} strokeDasharray="6 5" />
              <text className="val" x={W - 22} y={padT + plotH * (1 - baseline / max) - 7} textAnchor="end" style={{ fill: "var(--blue)" }}>{baselineLabel}</text>
            </g>
          )}
          <line className="axis" x1={padL} x2={horizontal ? padL : W - 20} y1={horizontal ? padT - 6 : padT + plotH} y2={padT + plotH} />
        </svg>
        {hover !== null && (
          <div className="tooltip" style={horizontal ? { left: `${((padL + (data[hover].value / max) * plotW) / W) * 100}%`, top: `${((padT + hover * 46) / H) * 100}%` } : { left: `${((padL + (hover + 0.5) * (plotW / data.length)) / W) * 100}%`, top: `${((padT + plotH * (1 - data[hover].value / max)) / H) * 100}%` }}>
            <b>{data[hover].label}</b> · {format(data[hover].value)}{unit}{data[hover].note ? ` · ${data[hover].note}` : ""}
          </div>
        )}
      </div>
      <details>
        <summary>View data as a table</summary>
        <table><thead><tr><th>Category</th><th>Value</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.label}><td>{d.label}</td><td>{format(d.value)}{unit}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

export function ScatterChart({ title, note, points, xLabel, yLabel }: { title: string; note?: string; points: readonly (readonly [number, number])[]; xLabel: string; yLabel: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 420, pad = 50, lo = -8, hi = 52;
  const sx = (v: number) => pad + ((v - lo) / (hi - lo)) * (W - pad - 20);
  const sy = (v: number) => H - pad - ((v - lo) / (hi - lo)) * (H - pad - 20);
  const ticks = [0, 10, 20, 30, 40, 50];
  return (
    <figure className="chart-card" style={{ margin: 0 }}>
      <h3>{title}</h3>
      {note && <p className="note">{note}</p>}
      <div className="legend"><span><i style={{ background: "var(--blue)" }} /> within ±6</span><span><i style={{ background: "var(--red)" }} /> off by more than 6</span><span><i style={{ background: "none", borderStyle: "dashed" }} /> perfect prediction</span></div>
      <div className="chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}: ${points.length} test-set predictions`}>
          {ticks.map((t) => (
            <g key={t}>
              <line className="grid-line" x1={pad} x2={W - 20} y1={sy(t)} y2={sy(t)} />
              <text className="tick" x={pad - 8} y={sy(t) + 4} textAnchor="end">{t}</text>
              <text className="tick" x={sx(t)} y={H - pad + 18} textAnchor="middle">{t}</text>
            </g>
          ))}
          <line x1={sx(lo)} y1={sy(lo)} x2={sx(hi)} y2={sy(hi)} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="6 5" />
          <line className="axis" x1={pad} x2={W - 20} y1={H - pad} y2={H - pad} />
          <line className="axis" x1={pad} x2={pad} y1={20} y2={H - pad} />
          {points.map(([a, p], i) => (
            <circle key={i} cx={sx(a)} cy={sy(p)} r={hover === i ? 8 : 5.5} fill={Math.abs(a - p) > 6 ? "var(--red)" : "var(--blue)"} stroke="var(--card)" strokeWidth={2}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: "crosshair" }} />
          ))}
          <text className="lbl" x={W - 20} y={H - 10} textAnchor="end">{xLabel}</text>
          <text className="lbl" x={pad} y={12}>{yLabel}</text>
        </svg>
        {hover !== null && (
          <div className="tooltip" style={{ left: `${(sx(points[hover][0]) / W) * 100}%`, top: `${(sy(points[hover][1]) / H) * 100}%` }}>
            actual <b>{points[hover][0]}</b> · predicted <b>{points[hover][1]}</b> · error {(points[hover][1] - points[hover][0]).toFixed(1)}
          </div>
        )}
      </div>
      <details>
        <summary>View data as a table</summary>
        <table><thead><tr><th>Actual</th><th>Predicted</th></tr></thead>
          <tbody>{points.map(([a, p], i) => <tr key={i}><td>{a}</td><td>{p}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}
