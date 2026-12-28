import { people, type Person } from "./people";

const T = "#0E7C7B", O = "#FF4B1F", INK = "#101314", P = "#F1EDE2", Y = "#F5B700";
// background, cone, letters
export const schemes: [string, string, string][] = [
  [T, O, INK],
  [INK, Y, INK],
  [Y, T, "#fff"],
  [O, INK, P],
  [T, P, O],
  [INK, O, "#fff"],
  [T, INK, Y],
];

// Look 8: a face in a circle shouts a word and the letters grow.
export function Megaphone({ word, who, scheme, w = 720, h = 300, className }: {
  word: string; who: Person; scheme: number; w?: number; h?: number; className?: string;
}) {
  const [bg, cone, ink] = schemes[scheme];
  const asp = people[who];
  const r = h * 0.44;
  const cy = h / 2;
  const cx = r * 1.08;
  const iw = r * 2.05;
  const ih = iw * asp;
  const letters = [...word];
  const n = letters.length;
  const sizes = letters.map((_, i) => h * 0.2 + (h * 0.74 * (i + 0.6)) / n);
  const x0 = r * 2.02 + h * 0.06;
  const total = sizes.reduce((a, s) => a + s * 0.86, 0);
  const k = Math.min((w - 14 - x0) / total, 1.5);
  const xs = sizes.map((s, i) => x0 + sizes.slice(0, i).reduce((a, b) => a + b * 0.86 * k, 0) + (s * 0.86 * k) / 2);
  const id = `m-${word}-${who}-${w}`;
  return (
    <svg className={`mega ${className ?? ""}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={word}>
      <rect x={-2} y={-2} width={w + 4} height={h + 4} fill={bg} />
      <path d={`M${r * 1.5} ${cy - h * 0.06}L${w} ${-h * 0.06}V${h * 1.06}L${r * 1.5} ${cy + h * 0.06}Z`} fill={cone} />
      <clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
      <circle cx={cx} cy={cy} r={r} fill={P} />
      <image href={`/people/${who}.webp`} x={cx - iw / 2} y={asp > 1.08 ? cy - r * 0.93 : cy + r - ih} width={iw} height={ih} clipPath={`url(#${id})`} />
      {letters.map((ch, i) => (
        <text key={i} transform={`translate(${xs[i].toFixed(1)} ${(cy + sizes[i] * 0.353).toFixed(1)}) scale(${k.toFixed(3)} 1)`} textAnchor="middle" fontSize={(sizes[i] * 0.98).toFixed(1)} fill={ink}>{ch}</text>
      ))}
    </svg>
  );
}

// Look 10: one photo pulled in one ink.
export function Print({ who, ink, alt = "" }: { who: Person; ink: string; alt?: string }) {
  return (
    <div className="ink" style={{ background: `var(--${ink})` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/people/${who}.webp`} alt={alt} loading="lazy" />
    </div>
  );
}
