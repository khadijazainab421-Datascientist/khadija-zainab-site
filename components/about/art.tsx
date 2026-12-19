/**
 * Illustrations for the About pages, in the same 800×500 house style as
 * components/visuals.tsx so they sit in the shared .art-frame without cropping.
 */
import type { ReactNode } from "react";
import { Badge, C, Win } from "@/components/visuals";

const MONO = "var(--f-mono)";
const SANS = "var(--f-display)";
const SERIF = "var(--f-serif)";

function Art({ label, children, h = 500 }: { label: string; children: ReactNode; h?: number }) {
  return (
    <svg viewBox={`0 0 800 ${h}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      <rect width="800" height={h} fill={C.paper} />
      {children}
    </svg>
  );
}

/** Vynex hero: a server rack feeding a Linux VPS terminal and a Windows RDP desktop. */
export function VynexHeroArt() {
  return (
    <Art label="Illustration: a Vynex server rack serving a Linux VPS terminal and a Windows remote desktop">
      {/* rack */}
      <g>
        <rect x={70} y={78} width={200} height={350} fill={C.ink} />
        <rect x={60} y={68} width={200} height={350} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <text x={80} y={98} fontFamily={MONO} fontSize={13} fill={C.ink} letterSpacing={1}>VYNEX / RACK 01</text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={78} y={112 + i * 48} width={164} height={36} fill={i === 2 ? C.blue : C.paper} stroke={C.ink} strokeWidth={3} />
            <circle cx={96} cy={130 + i * 48} r={5} fill={i % 3 === 0 ? C.red : C.ink} className={i % 3 === 0 ? "blink" : undefined} />
            {[0, 1, 2, 3].map((j) => <rect key={j} x={160 + j * 18} y={123 + i * 48} width={10} height={14} fill={i === 2 ? C.paper : C.ink} />)}
          </g>
        ))}
      </g>
      {/* links */}
      <path d="M260 175 C 320 175, 320 140, 372 140" fill="none" stroke={C.ink} strokeWidth={3} className="flow" />
      <path d="M260 330 C 320 330, 320 345, 410 345" fill="none" stroke={C.red} strokeWidth={3} className="flow" />
      {/* VPS terminal */}
      <Win x={372} y={62} w={360} h={170} title="vps ~ ssh root@" rotate={-2}>
        <text x={392} y={130} fontFamily={MONO} fontSize={16} fill={C.ink}>$ uname -a</text>
        <text x={392} y={156} fontFamily={MONO} fontSize={16} fill={C.muted}>Linux vps-01 x86_64</text>
        <text x={392} y={182} fontFamily={MONO} fontSize={16} fill={C.ink}>$ systemctl status nginx</text>
        <text x={392} y={208} fontFamily={MONO} fontSize={16} fill={C.blue}>● active (running)</text>
      </Win>
      {/* RDP desktop */}
      <Win x={410} y={262} w={330} h={176} title="RDP / WINDOWS" rotate={1.5}>
        <rect x={426} y={312} width={298} height={110} fill={C.blue} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={440} y={324 + i * 30} width={22} height={20} fill={C.paper} stroke={C.ink} strokeWidth={2} />
            <rect x={470} y={330 + i * 30} width={[70, 54, 82][i]} height={8} fill={C.paper} />
          </g>
        ))}
        <rect x={576} y={326} width={132} height={80} fill={C.card} stroke={C.ink} strokeWidth={3} />
        <rect x={576} y={326} width={132} height={16} fill={C.ink} />
        <text x={588} y={372} fontFamily={SANS} fontWeight={900} fontSize={16} fill={C.ink}>Admin</text>
        <text x={588} y={392} fontFamily={MONO} fontSize={12} fill={C.muted}>full access</text>
      </Win>
      <Badge x={372} y={62} n="1" color={C.blue} r={18} />
      <Badge x={410} y={262} n="2" r={18} />
    </Art>
  );
}

/** A storefront window with a product grid and a payment strip. */
export function StoreArt() {
  const products = [["Earbuds", "PKR 4,500"], ["Watch", "PKR 9,900"], ["Charger", "PKR 1,800"]];
  return (
    <Art label="Illustration: an online store running on a Vynex server, with local payment options">
      <Win x={60} y={50} w={520} h={380} title="your-store / shop" rotate={-1.5}>
        <text x={84} y={122} fontFamily={SANS} fontWeight={900} fontSize={30} fill={C.ink}>New arrivals</text>
        {products.map(([n, p], i) => (
          <g key={n}>
            <rect x={84 + i * 160} y={142} width={140} height={150} fill={C.paper} stroke={C.ink} strokeWidth={3} />
            <rect x={110 + i * 160} y={164} width={88} height={70} fill={i === 1 ? C.blue : i === 0 ? C.red : C.ink} />
            <text x={96 + i * 160} y={258} fontFamily={SANS} fontWeight={800} fontSize={17} fill={C.ink}>{n}</text>
            <text x={96 + i * 160} y={280} fontFamily={MONO} fontSize={13} fill={C.muted}>{p}</text>
          </g>
        ))}
        <rect x={84} y={316} width={300} height={48} fill={C.ink} />
        <text x={104} y={347} fontFamily={SANS} fontWeight={800} fontSize={18} fill={C.paper}>Checkout →</text>
        <text x={84} y={398} fontFamily={MONO} fontSize={13} fill={C.muted}>WooCommerce · Nginx · PHP-FPM · Redis</text>
      </Win>
      <g transform="rotate(3 670 250)">
        <rect x={608} y={128} width={150} height={250} fill={C.ink} />
        <rect x={600} y={120} width={150} height={250} fill={C.card} stroke={C.ink} strokeWidth={4} />
        <text x={614} y={150} fontFamily={MONO} fontSize={12} fill={C.ink} letterSpacing={1}>PAY WITH</text>
        {["JazzCash", "EasyPaisa", "Card", "Bank"].map((m, i) => (
          <g key={m}>
            <rect x={614} y={164 + i * 48} width={122} height={36} fill={i < 2 ? C.red : C.paper} stroke={C.ink} strokeWidth={2.5} />
            <text x={626} y={188 + i * 48} fontFamily={SANS} fontWeight={800} fontSize={15} fill={C.ink}>{m}</text>
          </g>
        ))}
      </g>
      <Badge x={600} y={120} n="₨" color={C.blue} r={20} />
    </Art>
  );
}

/** Wah Cantonment and Lahore as stops on a hand-drawn route (a diagram, not a map). */
export function PlacesArt({ stops }: { stops: { name: string; sub: string }[] }) {
  const n = Math.max(stops.length, 1);
  const xs = stops.map((_, i) => (n === 1 ? 400 : 120 + (i * 560) / (n - 1)));
  return (
    <Art label={`Diagram of places: ${stops.map((s) => s.name).join(", ")}`} h={300}>
      <path d={`M ${xs[0] ?? 120} 150 ${xs.slice(1).map((x, i) => `C ${(xs[i] + x) / 2} ${i % 2 ? 60 : 240}, ${(xs[i] + x) / 2} ${i % 2 ? 240 : 60}, ${x} 150`).join(" ")}`}
        fill="none" stroke={C.ink} strokeWidth={3} strokeDasharray="10 10" className="flow" />
      {stops.map((s, i) => (
        <g key={s.name}>
          <circle cx={xs[i]} cy={150} r={26} fill={i === 0 ? C.blue : C.red} stroke={C.ink} strokeWidth={4} />
          <circle cx={xs[i]} cy={150} r={8} fill={C.paper} />
          <text x={xs[i]} y={214} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={24} fill={C.ink}>{s.name}</text>
          <text x={xs[i]} y={240} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={C.muted}>{s.sub.toUpperCase()}</text>
        </g>
      ))}
      <text x={40} y={48} fontFamily={MONO} fontSize={13} fill={C.ink} letterSpacing={1}>ROUTE / {stops.length} STOP{stops.length === 1 ? "" : "S"}</text>
    </Art>
  );
}

/** A typographic book cover, used when no cover image has been uploaded. */
export function BookCover({ title, author, i }: { title: string; author: string; i: number }) {
  const bg = [C.blue, C.red, C.ink][i % 3];
  const fg = bg === C.red ? C.ink : C.paper;
  const words = title.split(" ");
  const lines: string[] = [];
  for (const w of words) {
    const last = lines[lines.length - 1];
    if (last && (last + " " + w).length <= 13) lines[lines.length - 1] = last + " " + w;
    else lines.push(w);
  }
  return (
    <svg viewBox="0 0 200 300" role="img" aria-label={`Cover: ${title} by ${author}`}>
      <rect width="200" height="300" fill={bg} />
      <rect x="12" y="12" width="176" height="276" fill="none" stroke={fg} strokeWidth="2" />
      {lines.slice(0, 5).map((l, k) => (
        <text key={k} x="24" y={70 + k * 30} fontFamily={SANS} fontWeight={900} fontSize="25" fill={fg}>{l}</text>
      ))}
      <line x1="24" x2="90" y1="238" y2="238" stroke={fg} strokeWidth="3" />
      <text x="24" y="264" fontFamily={SERIF} fontStyle="italic" fontSize="16" fill={fg}>{author}</text>
    </svg>
  );
}

/** Empty shelf shown until the first book is added. */
export function EmptyShelf() {
  const spines = [[64, 150, C.blue], [40, 180, C.card], [56, 130, C.red], [44, 170, C.card], [70, 160, C.ink]] as const;
  let x = 80;
  return (
    <svg viewBox="0 0 800 260" role="img" aria-label="An empty bookshelf, waiting for the first titles">
      <rect width="800" height="260" fill={C.paper} />
      {spines.map(([w, h, c], i) => {
        const el = (
          <g key={i} transform={i === 3 ? `rotate(-12 ${x + w} 220)` : undefined}>
            <rect x={x} y={220 - h} width={w} height={h} fill={c} stroke={C.ink} strokeWidth={3} strokeDasharray={c === C.card ? "8 6" : undefined} />
            <line x1={x + 10} x2={x + w - 10} y1={220 - h + 20} y2={220 - h + 20} stroke={c === C.ink || c === C.blue ? C.paper : C.ink} strokeWidth={2} />
          </g>
        );
        x += w + 10;
        return el;
      })}
      <rect x={50} y={220} width={700} height={14} fill={C.ink} />
      <text x={470} y={150} fontFamily={SERIF} fontStyle="italic" fontSize={26} fill={C.ink}>The shelf is being stocked.</text>
      <text x={470} y={180} fontFamily={MONO} fontSize={13} fill={C.muted} letterSpacing={1}>FIRST TITLES COMING SOON</text>
    </svg>
  );
}
