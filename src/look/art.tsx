import type { people } from "./people";

export type Ink = "a" | "b" | "c" | "d" | "e" | "f";

// One photo pulled in one ink.
export function Print({ who, ink, alt = "" }: { who: (typeof people)[number]; ink: Ink; alt?: string }) {
  return (
    <div className="ink" style={{ background: `var(--${ink})` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/people/${who}.webp`} alt={alt} loading="lazy" />
    </div>
  );
}
