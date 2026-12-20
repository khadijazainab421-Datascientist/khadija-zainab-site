/**
 * Illustration library in the In-Between style: paper, ink, blue and red,
 * offset-shadow windows, mono labels and numbered callouts.
 * Every motif draws into an 800×500 canvas, so the same art works for
 * article covers, project cards and project pages.
 * Project-specific charts use the real results in lib/data.ts.
 */
import type { ReactNode } from "react";
import { housePoints, churnByTenure, nidsImportance, salesByCategory, salesByYear } from "@/lib/data";

export const C = {
  paper: "var(--paper)",
  card: "var(--card)",
  ink: "var(--ink)",
  muted: "var(--muted)",
  rule: "var(--rule)",
  blue: "var(--blue)",
  red: "var(--red)",
};
const MONO = "var(--f-mono)";
const SANS = "var(--f-display)";
const SERIF = "var(--f-serif)";

export function Win({
  x, y, w, h, title, rotate = 0, shadow = 10, children, dark = false,
}: {
  x: number; y: number; w: number; h: number; title?: string; rotate?: number; shadow?: number; children?: ReactNode; dark?: boolean;
}) {
  const cx = x + w / 2, cy = y + h / 2;
  return (
    <g transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}>
      <rect x={x + shadow} y={y + shadow} width={w} height={h} fill={C.ink} />
      <rect x={x} y={y} width={w} height={h} fill={dark ? C.ink : C.card} stroke={C.ink} strokeWidth={4} />
      {title !== undefined && (
        <>
          <rect x={x} y={y} width={w} height={34} fill={C.ink} />
          <circle cx={x + 18} cy={y + 17} r={6} fill={C.red} />
          <circle cx={x + 36} cy={y + 17} r={6} fill={C.paper} />
          <circle cx={x + 54} cy={y + 17} r={6} fill={C.paper} />
          <text x={x + 74} y={y + 22} fill={C.paper} fontFamily={MONO} fontSize={14} letterSpacing={1}>{title}</text>
        </>
      )}
      {children}
    </g>
  );
}

export function Badge({ x, y, n, color = C.red, r = 20 }: { x: number; y: number; n: ReactNode; color?: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} stroke={C.ink} strokeWidth={3.5} />
      <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={r * 1.05} fill={color === C.blue ? C.paper : C.ink}>{n}</text>
    </g>
  );
}

const Canvas = ({ children, label, bg = true }: { children: ReactNode; label: string; bg?: boolean }) => (
  <svg viewBox="0 0 800 500" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
    {bg && <rect width="800" height="500" fill={C.paper} />}
    {children}
  </svg>
);

/* ===================================================== motifs */

function Inbox() {
  return (
    <Canvas label="Illustration: a suspicious email with numbered warning signs">
      <Win x={70} y={70} w={470} h={350} title="INBOX / 1 NEW" rotate={-3}>
        <text x={95} y={140} fontFamily={MONO} fontSize={15} fontWeight={700} fill={C.ink}>From:</text>
        <text x={160} y={140} fontFamily={MONO} fontSize={15} fill={C.red}>alerts@northwind-help.co</text>
        <text x={95} y={182} fontFamily={SANS} fontWeight={900} fontSize={24} fill={C.ink}>URGENT: Verify now</text>
        <line x1={95} y1={200} x2={510} y2={200} stroke={C.rule} strokeWidth={2} />
        <text x={95} y={236} fontFamily={SERIF} fontStyle="italic" fontSize={19} fill={C.ink}>Dear Costumer, your account</text>
        <text x={95} y={262} fontFamily={SERIF} fontStyle="italic" fontSize={19} fill={C.ink}>will close today unless you</text>
        <text x={95} y={288} fontFamily={SERIF} fontStyle="italic" fontSize={19} fill={C.ink}>confirm your password.</text>
        <rect x={95} y={316} width={200} height={46} rx={4} fill={C.blue} />
        <text x={118} y={346} fontFamily={SANS} fontWeight={800} fontSize={19} fill={C.paper}>Log in to verify</text>
        <text x={95} y={398} fontFamily={MONO} fontSize={12} fill={C.muted}>northwind-login.co/verify</text>
      </Win>
      {[
        [400, 132, 95, "1"], [330, 178, 185, "2"], [250, 232, 275, "3"], [300, 340, 365, "4"],
      ].map(([x1, y1, y2, n]) => (
        <g key={n as string}>
          <line x1={x1 as number} y1={y1 as number} x2={640} y2={y2 as number} stroke={C.red} strokeWidth={2.5} className="draw" />
          <circle cx={x1 as number} cy={y1 as number} r={6} fill={C.red} stroke={C.ink} strokeWidth={2} />
          <Badge x={662} y={y2 as number} n={n} />
        </g>
      ))}
      <text x={692} y={101} fontFamily={SANS} fontWeight={900} fontSize={20} fill={C.ink}>Sender</text>
      <text x={692} y={191} fontFamily={SANS} fontWeight={900} fontSize={20} fill={C.ink}>Urgency</text>
      <text x={692} y={281} fontFamily={SANS} fontWeight={900} fontSize={20} fill={C.ink}>Slips</text>
      <text x={692} y={371} fontFamily={SANS} fontWeight={900} fontSize={20} fill={C.ink}>Link</text>
    </Canvas>
  );
}

function CsvTable({ x, rows, title }: { x: number; rows: string[][]; title: string }) {
  return (
    <Win x={x} y={80} w={300} h={330} title={title} shadow={9}>
      {rows.map((r, i) => (
        <g key={i}>
          <text x={x + 18} y={150 + i * 56} fontFamily={MONO} fontSize={17} fill={C.ink}>{r[0]}</text>
          <text x={x + 180} y={150 + i * 56} fontFamily={MONO} fontSize={17} fill={r[1] === "??" ? C.red : C.ink}>{r[1]}</text>
          {i < 4 && <line x1={x} y1={168 + i * 56} x2={x + 300} y2={168 + i * 56} stroke={C.rule} strokeWidth={2} />}
        </g>
      ))}
    </Win>
  );
}

function Table() {
  const before = [["12/01/26", "Lahore"], ["2026-1-12", "lahore"], ["Jan 12", "LHR"], ["12.1.2026", "??"], ["13-01-2026", "Lhr"]];
  const after = [["2026-01-12", "Lahore"], ["2026-01-12", "Lahore"], ["2026-01-12", "Lahore"], ["2026-01-12", "Karachi"], ["2026-01-13", "Lahore"]];
  return (
    <Canvas label="Illustration: inconsistent dates and city names cleaned into one format">
      <CsvTable x={50} rows={before} title="BEFORE.CSV" />
      <CsvTable x={450} rows={after} title="AFTER.CSV" />
      <line x1={370} y1={245} x2={425} y2={245} stroke={C.red} strokeWidth={9} />
      <polygon points="420,228 446,245 420,262" fill={C.red} />
    </Canvas>
  );
}

function Network({ attack = true }: { attack?: boolean }) {
  const resolvers = [[150, 110], [120, 250], [150, 390], [290, 70], [290, 430]];
  return (
    <Canvas label="Illustration: DNS resolvers reflecting amplified traffic at a target server">
      <Win x={540} y={170} w={200} h={160} title="TARGET" shadow={8}>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={565} y={225 + i * 30} width={150} height={18} fill={i === 1 ? C.red : C.paper} stroke={C.ink} strokeWidth={2.5} />
        ))}
      </Win>
      {resolvers.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={540} y2={250} stroke={attack ? C.red : C.ink} strokeWidth={attack ? 5 : 2.5} className="flow" />
          <rect x={x - 34} y={y - 22} width={68} height={44} fill={C.card} stroke={C.ink} strokeWidth={3.5} />
          <text x={x} y={y + 6} textAnchor="middle" fontFamily={MONO} fontSize={14} fill={C.ink}>DNS</text>
        </g>
      ))}
      <circle cx={40} cy={250} r={24} fill={C.ink} />
      <text x={40} y={256} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={C.paper}>src?</text>
      {resolvers.map(([x, y], i) => (
        <line key={i} x1={64} y1={250} x2={x - 34} y2={y} stroke={C.blue} strokeWidth={2} strokeDasharray="3 5" />
      ))}
      <text x={540} y={380} fontFamily={MONO} fontSize={14} fill={C.ink}>small query → large reply</text>
      <text x={540} y={402} fontFamily={MONO} fontSize={14} fill={C.red}>backward packets: 0</text>
    </Canvas>
  );
}

function Headers() {
  const rows: [string, boolean][] = [
    ["strict-transport-security", true],
    ["content-security-policy", false],
    ["x-content-type-options", true],
    ["frame-ancestors / x-frame-options", false],
    ["referrer-policy", true],
    ["permissions-policy", false],
  ];
  return (
    <Canvas label="Illustration: HTTP response headers checked for security settings">
      <Win x={60} y={50} w={560} h={390} title="HTTP/2 200  RESPONSE HEADERS" rotate={-1.5}>
        {rows.map(([h, ok], i) => (
          <g key={h}>
            <text x={90} y={130 + i * 50} fontFamily={MONO} fontSize={18} fill={ok ? C.ink : C.muted} textDecoration={ok ? undefined : "line-through"}>{h}</text>
            <Badge x={580} y={124 + i * 50} n={ok ? "✓" : "✕"} color={ok ? C.blue : C.red} r={15} />
          </g>
        ))}
      </Win>
      <g transform="translate(660 130)">
        <text fontFamily={SANS} fontWeight={900} fontSize={64} fill={C.ink}>3/6</text>
        <text y={34} fontFamily={MONO} fontSize={14} fill={C.ink}>HEADERS SET</text>
      </g>
    </Canvas>
  );
}

function Bars({ data, highlight, label, unit = "", baseline }: { data: [string, number][]; highlight?: number; label: string; unit?: string; baseline?: number }) {
  const max = Math.max(...data.map((d) => d[1]), baseline ?? 0);
  const bw = 560 / data.length;
  return (
    <Canvas label={label}>
      <Win x={60} y={40} w={680} h={410} title={label.toUpperCase()} shadow={9}>
        <line x1={110} y1={400} x2={700} y2={400} stroke={C.ink} strokeWidth={3} />
        {data.map(([k, v], i) => {
          const h = (v / max) * 270;
          const x = 125 + i * bw;
          return (
            <g key={k}>
              <rect x={x} y={400 - h} width={bw - 22} height={h} fill={i === highlight ? C.red : C.ink} className="grow-y" style={{ animationDelay: `${i * 0.08}s` }} />
              <text x={x + (bw - 22) / 2} y={392 - h} textAnchor="middle" fontFamily={MONO} fontSize={15} fill={C.ink}>{v}{unit}</text>
              <text x={x + (bw - 22) / 2} y={425} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={C.ink}>{k}</text>
            </g>
          );
        })}
        {baseline !== undefined && (
          <g>
            <line x1={110} y1={400 - (baseline / max) * 270} x2={700} y2={400 - (baseline / max) * 270} stroke={C.ink} strokeWidth={2} strokeDasharray="8 6" />
          </g>
        )}
      </Win>
    </Canvas>
  );
}

function Scatter() {
  const sx = (v: number) => 130 + (v / 52) * 560;
  const sy = (v: number) => 420 - (Math.max(v, -2) / 52) * 330;
  return (
    <Canvas label="Scatter plot of actual versus predicted house values from the project's test set">
      <Win x={60} y={30} w={680} h={440} title="ACTUAL vs PREDICTED · R² 0.67" shadow={9}>
        <line x1={130} y1={420} x2={700} y2={420} stroke={C.ink} strokeWidth={3} />
        <line x1={130} y1={90} x2={130} y2={420} stroke={C.ink} strokeWidth={3} />
        <line x1={sx(0)} y1={sy(0)} x2={sx(50)} y2={sy(50)} stroke={C.red} strokeWidth={3} strokeDasharray="10 7" />
        {housePoints.map(([a, p], i) => (
          <circle key={i} cx={sx(a)} cy={sy(p)} r={6} fill={Math.abs(a - p) > 6 ? C.red : C.blue} stroke={C.card} strokeWidth={1.5} opacity={0.9} />
        ))}
        <text x={700} y={448} textAnchor="end" fontFamily={MONO} fontSize={13} fill={C.ink}>ACTUAL ($1000s)</text>
        <text x={140} y={84} fontFamily={MONO} fontSize={13} fill={C.ink}>PREDICTED</text>
      </Win>
    </Canvas>
  );
}

function Sql() {
  return (
    <Canvas label="Illustration: a SQL query and its result table">
      <Win x={50} y={40} w={430} h={300} title="QUERY.SQL" shadow={9}>
        {[
          ["SELECT", " country,"],
          ["", "  SUM(sales) AS total"],
          ["FROM", " sales_data"],
          ["GROUP BY", " country"],
          ["ORDER BY", " total DESC"],
          ["LIMIT", " 5;"],
        ].map(([k, r], i) => (
          <text key={i} x={75} y={110 + i * 34} fontFamily={MONO} fontSize={19}>
            <tspan fill={C.blue} fontWeight={700}>{k}</tspan>
            <tspan fill={C.ink}>{r}</tspan>
          </text>
        ))}
        <rect x={75} y={300} width={12} height={20} fill={C.ink} className="blink" />
      </Win>
      <Win x={380} y={250} w={370} h={210} title="RESULTS" shadow={9}>
        {[["total_orders", "28,989"], ["total_sales", "4,444,935.5"], ["total_profit", "799,859.47"], ["top_country", "United States"]].map(([k, v], i) => (
          <g key={k}>
            <text x={400} y={318 + i * 36} fontFamily={MONO} fontSize={15} fill={C.muted}>{k}</text>
            <text x={735} y={318 + i * 36} textAnchor="end" fontFamily={MONO} fontSize={16} fontWeight={700} fill={i === 3 ? C.red : C.ink}>{v}</text>
          </g>
        ))}
      </Win>
    </Canvas>
  );
}

function Layers() {
  const L = [["SERVERLESS", "you ship functions", C.blue], ["CONTAINERS", "you ship an image", C.card], ["VPS", "you run the OS", C.card], ["BARE METAL", "you own the box", C.ink]] as const;
  return (
    <Canvas label="Illustration: layers of cloud infrastructure from bare metal to serverless">
      {L.map(([t, s, f], i) => {
        const y = 60 + i * 95;
        const x = 110 + i * 18;
        const dark = f === C.ink || f === C.blue;
        return (
          <g key={t}>
            <rect x={x + 10} y={y + 10} width={560 - i * 36} height={72} fill={C.ink} />
            <rect x={x} y={y} width={560 - i * 36} height={72} fill={f} stroke={C.ink} strokeWidth={4} />
            <text x={x + 24} y={y + 45} fontFamily={SANS} fontWeight={900} fontSize={28} fill={dark ? C.paper : C.ink}>{t}</text>
            <text x={x + 540 - i * 36 - 20} y={y + 44} textAnchor="end" fontFamily={SERIF} fontStyle="italic" fontSize={20} fill={dark ? C.paper : C.ink}>{s}</text>
          </g>
        );
      })}
      <text x={720} y={80} fontFamily={MONO} fontSize={13} fill={C.ink} transform="rotate(90 720 80)">← YOU MANAGE LESS</text>
    </Canvas>
  );
}

function Fallback() {
  return (
    <Canvas label="Diagram: a request tries provider A, falls back to provider B, or pauses">
      <Win x={40} y={190} w={170} h={110} title="REQUEST" shadow={7}>
        <text x={62} y={265} fontFamily={SERIF} fontStyle="italic" fontSize={20} fill={C.ink}>write a caption</text>
      </Win>
      <Win x={320} y={50} w={190} h={110} title="PROVIDER A" shadow={7}>
        <text x={345} y={125} fontFamily={MONO} fontSize={16} fill={C.red}>429 · rate limit</text>
      </Win>
      <Win x={320} y={200} w={190} h={110} title="PROVIDER B" shadow={7}>
        <text x={345} y={275} fontFamily={MONO} fontSize={16} fill={C.blue}>200 · ok</text>
      </Win>
      <Win x={320} y={350} w={190} h={110} title="NO PROVIDER" shadow={7}>
        <text x={345} y={425} fontFamily={MONO} fontSize={16} fill={C.ink}>task paused</text>
      </Win>
      <path d="M210 230 C 260 230, 270 105, 320 105" fill="none" stroke={C.ink} strokeWidth={3} className="flow" />
      <path d="M510 105 C 560 105, 540 225, 320 255" fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 6" />
      <path d="M210 260 C 260 260, 280 405, 320 405" fill="none" stroke={C.ink} strokeWidth={3} strokeDasharray="2 6" />
      <Badge x={560} y={170} n="1" />
      <Badge x={640} y={255} n="2" color={C.blue} />
      <line x1={510} y1={255} x2={620} y2={255} stroke={C.blue} strokeWidth={4} />
      <text x={665} y={262} fontFamily={SANS} fontWeight={900} fontSize={22} fill={C.ink}>result</text>
      <Badge x={560} y={405} n="3" color={C.paper} />
      <text x={590} y={412} fontFamily={SANS} fontWeight={900} fontSize={22} fill={C.ink}>resume later</text>
    </Canvas>
  );
}

function Phases({ done = 3, active = 4, total = 8 }: { done?: number; active?: number; total?: number }) {
  const names = ["Design", "Auth", "AI engine", "Studio", "Publish", "Autonomy", "Analytics", "Launch"];
  return (
    <Canvas label={`Roadmap: ${done} of ${total} phases complete, phase ${active} in progress`}>
      <line x1={80} y1={250} x2={720} y2={250} stroke={C.ink} strokeWidth={4} />
      <line x1={80} y1={250} x2={80 + ((active - 0.5) / (total - 1)) * 640} y2={250} stroke={C.red} strokeWidth={10} />
      {Array.from({ length: total }, (_, i) => {
        const x = 80 + (i / (total - 1)) * 640;
        const state = i < done ? "done" : i === active - 1 ? "active" : "todo";
        return (
          <g key={i}>
            <Badge x={x} y={250} n={String(i + 1)} r={24} color={state === "done" ? C.blue : state === "active" ? C.red : C.paper} />
            <text x={x} y={i % 2 ? 320 : 196} textAnchor="middle" fontFamily={MONO} fontSize={15} fill={C.ink}>{names[i]}</text>
          </g>
        );
      })}
      <text x={80} y={110} fontFamily={SANS} fontWeight={900} fontSize={60} fill={C.ink}>Phase {active}<tspan fill={C.muted} fontWeight={500}> / {total}</tspan></text>
      <text x={80} y={410} fontFamily={SERIF} fontStyle="italic" fontSize={24} fill={C.ink}>Each phase ships with a written report before the next begins.</text>
    </Canvas>
  );
}

function Matrix({ cm = [[940, 96], [187, 186]], labels = ["stay", "churn"] }: { cm?: readonly (readonly number[])[]; labels?: string[] }) {
  const total = cm.flat().reduce((a, b) => a + b, 0);
  return (
    <Canvas label="Confusion matrix of the churn model on its test set">
      <text x={250} y={70} fontFamily={MONO} fontSize={15} fill={C.ink}>PREDICTED →</text>
      <text x={150} y={300} fontFamily={MONO} fontSize={15} fill={C.ink} transform="rotate(-90 150 300)">ACTUAL →</text>
      {cm.map((row, r) =>
        row.map((v, c) => {
          const correct = r === c;
          return (
            <g key={`${r}${c}`}>
              <rect x={190 + c * 210} y={100 + r * 170} width={200} height={160} fill={correct ? (r === 0 ? C.ink : C.blue) : r === 1 ? C.red : C.card} stroke={C.ink} strokeWidth={4} />
              <text x={290 + c * 210} y={190 + r * 170} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={52} fill={correct ? C.paper : C.ink}>{v}</text>
              <text x={290 + c * 210} y={222 + r * 170} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={correct ? C.paper : C.ink}>{((v / total) * 100).toFixed(1)}%</text>
            </g>
          );
        }),
      )}
      {labels.map((l, i) => (
        <g key={l}>
          <text x={290 + i * 210} y={92} textAnchor="middle" fontFamily={MONO} fontSize={14} fill={C.ink}>{l}</text>
          <text x={178} y={185 + i * 170} textAnchor="end" fontFamily={MONO} fontSize={14} fill={C.ink}>{l}</text>
        </g>
      ))}
      <text x={630} y={300} fontFamily={SERIF} fontStyle="italic" fontSize={22} fill={C.ink}>
        <tspan x={630}>187 churners</tspan>
        <tspan x={630} dy={28}>were missed.</tspan>
      </text>
    </Canvas>
  );
}

function Tfidf() {
  const words: [string, number][] = [["verify", 0.92], ["account", 0.81], ["urgent", 0.77], ["password", 0.7], ["click", 0.58], ["meeting", -0.62], ["invoice", -0.4], ["thanks", -0.55]];
  return (
    <Canvas label="Illustration: words in an email weighted by a TF-IDF and logistic-regression model">
      <Win x={40} y={50} w={380} h={380} title="EMAIL → 5,000 FEATURES" shadow={9}>
        {["Your account needs urgent", "attention. Click below to", "verify your password and", "keep access. Thanks,", "Support team"].map((l, i) => (
          <text key={i} x={65} y={130 + i * 40} fontFamily={SERIF} fontStyle="italic" fontSize={22} fill={C.ink}>{l}</text>
        ))}
        {[[135, 103, 88], [262, 103, 80], [195, 143, 60], [115, 183, 70], [240, 183, 104]].map(([x, y, w], i) => (
          <rect key={i} x={x as number} y={y as number} width={w as number} height={34} fill="none" stroke={C.red} strokeWidth={3} />
        ))}
        <text x={65} y={405} fontFamily={MONO} fontSize={14} fill={C.muted}>P(phishing) = 0.99</text>
      </Win>
      <text x={470} y={70} fontFamily={MONO} fontSize={14} fill={C.ink}>LEARNED WEIGHT (ILLUSTRATIVE)</text>
      <line x1={600} y1={90} x2={600} y2={460} stroke={C.ink} strokeWidth={3} />
      {words.map(([w, v], i) => (
        <g key={w}>
          <rect x={v > 0 ? 600 : 600 + v * 150} y={100 + i * 45} width={Math.abs(v) * 150} height={30} fill={v > 0 ? C.red : C.blue} className="grow-y" />
          <text x={v > 0 ? 590 : 610} y={121 + i * 45} textAnchor={v > 0 ? "end" : "start"} fontFamily={MONO} fontSize={16} fill={C.ink}>{w}</text>
        </g>
      ))}
    </Canvas>
  );
}

function Shield() {
  const sev: [string, number, string][] = [["critical", 3, C.red], ["high", 8, C.red], ["medium", 13, C.blue], ["low", 8, C.ink], ["info", 8, C.muted]];
  return (
    <Canvas label="Illustration: CyberShield posture dashboard with rule counts by severity">
      <Win x={40} y={40} w={720} h={420} title="CYBERSHIELD · ASSET OVERVIEW" shadow={10}>
        <g transform="translate(90 120)">
          <path d="M100 0 L190 34 V120 C190 190 140 230 100 250 C60 230 10 190 10 120 V34 Z" fill={C.blue} stroke={C.ink} strokeWidth={5} />
          <path d="M60 128 L90 158 L145 96" fill="none" stroke={C.paper} strokeWidth={14} strokeLinecap="square" className="draw" />
          <text x={100} y={292} textAnchor="middle" fontFamily={MONO} fontSize={14} fill={C.ink}>OWNERSHIP VERIFIED</text>
        </g>
        <text x={350} y={115} fontFamily={MONO} fontSize={14} fill={C.ink}>40 RULES BY SEVERITY</text>
        {sev.map(([k, n, c], i) => (
          <g key={k}>
            <text x={350} y={160 + i * 50} fontFamily={MONO} fontSize={15} fill={C.ink}>{k}</text>
            <rect x={460} y={144 + i * 50} width={n * 20} height={22} fill={c} stroke={C.ink} strokeWidth={2.5} className="grow-y" />
            <text x={470 + n * 20} y={161 + i * 50} fontFamily={SANS} fontWeight={900} fontSize={18} fill={C.ink}>{n}</text>
          </g>
        ))}
        <text x={350} y={430} fontFamily={MONO} fontSize={13} fill={C.muted}>TLS · HEADERS · COOKIES · DNS · CONTENT · HTTPS</text>
      </Win>
    </Canvas>
  );
}

function Dashboard({ dark = true }: { dark?: boolean }) {
  const bg = dark ? C.ink : C.card;
  const fg = dark ? C.paper : C.ink;
  return (
    <Canvas label="Illustration of a Power BI sales dashboard with KPI cards, a trend line and breakdown charts">
      <Win x={40} y={30} w={720} h={440} title="SALES_PERFORMANCE.PBIX" dark={dark} shadow={10}>
        {["Customers", "Avg sale", "Orders"].map((k, i) => (
          <g key={k}>
            <rect x={70 + i * 120} y={90} width={105} height={90} fill="none" stroke={i === 0 ? C.red : fg} strokeWidth={3} />
            <text x={122 + i * 120} y={142} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={24} fill={i === 0 ? C.red : fg}>{["793", "230.77", "5K"][i]}</text>
            <text x={122 + i * 120} y={165} textAnchor="middle" fontFamily={MONO} fontSize={10} fill={fg}>{k.toUpperCase()}</text>
          </g>
        ))}
        <polyline
          points={Array.from({ length: 34 }, (_, i) => `${440 + i * 9},${170 - Math.abs(Math.sin(i * 1.7) * 40) - (i % 7 === 0 ? 30 : 0)}`).join(" ")}
          fill="none" stroke={C.red} strokeWidth={3} className="draw"
        />
        <text x={440} y={190} fontFamily={MONO} fontSize={10} fill={fg}>2015 → 2018</text>
        {[0.95, 0.83, 0.8].map((w, i) => (
          <rect key={i} x={70} y={230 + i * 40} width={w * 230} height={26} fill={i === 0 ? C.red : fg} className="grow-y" />
        ))}
        {[0.9, 0.85, 0.62, 0.5].map((h, i) => (
          <rect key={i} x={350 + i * 42} y={390 - h * 140} width={30} height={h * 140} fill={i === 0 ? C.red : fg} className="grow-y" />
        ))}
        <circle cx={640} cy={320} r={70} fill="none" stroke={fg} strokeWidth={26} />
        <circle cx={640} cy={320} r={70} fill="none" stroke={C.red} strokeWidth={26} strokeDasharray={`${0.5076 * 440} 440`} transform="rotate(-90 640 320)" />
        <text x={640} y={327} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={20} fill={fg}>50.8%</text>
        <rect x={0} y={0} width={0} height={0} fill={bg} />
      </Win>
    </Canvas>
  );
}

function Website() {
  return (
    <Canvas label="Illustration: a multi-page Flask website structure">
      <Win x={50} y={40} w={460} h={330} title="LIFEMATION.AI" shadow={9}>
        <rect x={50} y={74} width={460} height={150} fill={C.ink} />
        <text x={280} y={150} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={28} fill={C.paper}>Welcome to <tspan fill={C.blue} fontFamily={SERIF} fontStyle="italic" fontWeight={400}>Lifemation</tspan></text>
        <rect x={210} y={170} width={140} height={32} rx={16} fill={C.blue} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={75 + i * 145} y={250} width={125} height={95} fill={C.paper} stroke={C.ink} strokeWidth={3} />
        ))}
      </Win>
      <g fontFamily={MONO} fontSize={15} fill={C.ink}>
        {["/", "/services", "/solutions", "/case-studies", "/about", "/contact  ✉"].map((r, i) => (
          <g key={r}>
            <line x1={560} y1={110 + i * 55} x2={600} y2={110 + i * 55} stroke={C.ink} strokeWidth={3} />
            <rect x={600} y={92 + i * 55} width={160} height={36} fill={i === 5 ? C.red : C.card} stroke={C.ink} strokeWidth={3} />
            <text x={612} y={116 + i * 55}>{r}</text>
          </g>
        ))}
        <line x1={560} y1={110} x2={560} y2={385} stroke={C.ink} strokeWidth={3} />
        <text x={50} y={440}>app.py → templates/base.html → 10 pages</text>
      </g>
    </Canvas>
  );
}

/* ===================================================== registry */

/** Two series that rise and fall together because of a third factor (The In-Between, Issue 04). Illustrative shape, not data. */
function Correlation() {
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const shape = [4, 6, 12, 26, 44, 66, 78, 74, 56, 30, 14, 6];
  const x = (i: number) => 140 + i * 50;
  const y = (v: number, lift: number) => 405 - v * 2.5 - lift;
  const path = (lift: number) => shape.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v, lift)}`).join(" ");
  return (
    <Canvas label="Illustration: ice cream sales and sunburn cases rise and fall together through the year; the real cause is summer heat">
      <Win x={60} y={30} w={680} h={440} title="ICE CREAM vs SUNBURN · ILLUSTRATION" shadow={9}>
        <line x1={115} y1={420} x2={705} y2={420} stroke={C.ink} strokeWidth={3} />
        <line x1={115} y1={110} x2={115} y2={420} stroke={C.ink} strokeWidth={3} />
        <path d={path(16)} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" />
        <path d={path(0)} fill="none" stroke={C.blue} strokeWidth={5} strokeLinejoin="round" />
        {shape.map((v, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(v, 16)} r={6} fill={C.red} stroke={C.ink} strokeWidth={2} />
            <circle cx={x(i)} cy={y(v, 0)} r={6} fill={C.blue} stroke={C.ink} strokeWidth={2} />
            <text x={x(i)} y={446} textAnchor="middle" fontFamily={MONO} fontSize={14} fill={C.ink}>{months[i]}</text>
          </g>
        ))}
        <rect x={135} y={98} width={20} height={12} fill={C.red} />
        <text x={164} y={109} fontFamily={MONO} fontSize={15} fill={C.ink}>ICE CREAM SALES</text>
        <rect x={135} y={124} width={20} height={12} fill={C.blue} />
        <text x={164} y={135} fontFamily={MONO} fontSize={15} fill={C.ink}>SUNBURN CASES</text>
        <g transform="translate(640 140)">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <line key={i} x1={Math.cos(a) * 44} y1={Math.sin(a) * 44} x2={Math.cos(a) * 58} y2={Math.sin(a) * 58} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />;
          })}
          <circle r={34} fill="#f6c431" stroke={C.ink} strokeWidth={3} />
        </g>
        <text x={566} y={128} textAnchor="end" fontFamily={SERIF} fontStyle="italic" fontSize={19} fill={C.ink}>the real cause:</text>
        <text x={566} y={156} textAnchor="end" fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={23} fill="var(--red-ink)">summer heat</text>
      </Win>
    </Canvas>
  );
}

export type MotifKey =
  | "inbox" | "table" | "network" | "headers" | "bars" | "scatter" | "sql" | "layers"
  | "fallback" | "phases" | "matrix" | "shield" | "tfidf" | "correlation"
  // project-specific
  | "churn" | "regression" | "sales" | "dashboard" | "dashboard-light" | "website" | "importance";

export function Motif({ motif }: { motif: MotifKey | string }) {
  switch (motif) {
    case "inbox": return <Inbox />;
    case "table": return <Table />;
    case "network": return <Network />;
    case "headers": return <Headers />;
    case "scatter":
    case "regression": return <Scatter />;
    case "sql": return <Sql />;
    case "layers": return <Layers />;
    case "fallback": return <Fallback />;
    case "phases": return <Phases />;
    case "matrix": return <Matrix />;
    case "tfidf": return <Tfidf />;
    case "correlation": return <Correlation />;
    case "shield": return <Shield />;
    case "dashboard": return <Dashboard />;
    case "dashboard-light": return <Dashboard dark={false} />;
    case "website": return <Website />;
    case "churn":
      return <Bars label="Churn rate by tenure (months)" unit="%" highlight={0} data={Object.entries(churnByTenure) as [string, number][]} />;
    case "importance":
      return <Bars label="Top features (importance %)" highlight={0} data={nidsImportance.slice(0, 5).map(([k, v]) => [k.replace(/_/g, " ").replace("backward", "bwd").replace("packets", "pkts").slice(0, 10), Math.round(v * 100)])} />;
    case "sales":
      return <Bars label="Sales by year (millions)" highlight={3} data={Object.entries(salesByYear).map(([k, v]) => [k, Math.round(v / 10000) / 100]) as [string, number][]} />;
    case "bars":
    default:
      return <Bars label="Sales by category (millions)" highlight={0} data={Object.entries(salesByCategory).map(([k, v]) => [k.split(" ")[0], Math.round(v / 10000) / 100]) as [string, number][]} />;
  }
}
