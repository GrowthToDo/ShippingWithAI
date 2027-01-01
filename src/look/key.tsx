const K = "#15101c";

// The symbol of the show: a keyboard key. Press it and the work gets done. Any of the
// six inks can colour it; the face stays white and the lines stay black.
export const KEY = {
  viewBox: "0 0 200 200",
  base: "M39 9h122a32 32 0 0 1 32 32v118a32 32 0 0 1-32 32H39a32 32 0 0 1-32-32V41A32 32 0 0 1 39 9Z",
  corners: "M30 144 16 180M170 144l14 36",
  face: "M47 17h106a22 22 0 0 1 22 22v90a22 22 0 0 1-22 22H47a22 22 0 0 1-22-22V39a22 22 0 0 1 22-22Z",
  play: "M40 113v24l21-12z",
  bigPlay: "M76 48v72l62-36z",
};

// Two short words, set top left like the legend on a real key. gone = an empty space.
export function Key({ one, two, ink, gone }: { one: string; two: string; ink?: string; gone?: boolean }) {
  const size = Math.min(39, 220 / Math.max(one.length, two.length));
  const line = { fill: "none", stroke: K, strokeWidth: gone ? 5 : 6, strokeLinejoin: "round", strokeDasharray: gone ? "12 9" : undefined } as const;
  return (
    <svg viewBox={KEY.viewBox} aria-hidden="true">
      <path d={KEY.base} {...line} fill={gone ? "none" : `var(--${ink})`} />
      {!gone && <path d={KEY.corners} {...line} />}
      <g className="face">
        <path d={KEY.face} {...line} fill="#fff" />
        <text x="38" y={32 + size * 0.72} fontSize={size}>{one}</text>
        <text x="38" y={32 + size * 1.69} fontSize={size}>{two}</text>
        {!gone && <path d={KEY.play} fill={K} />}
      </g>
    </svg>
  );
}

// The logo mark: the same key in all six inks, because no single ink is the brand colour.
export function Mark() {
  return (
    <svg viewBox={KEY.viewBox} aria-hidden="true">
      <clipPath id="mark"><path d={KEY.base} /></clipPath>
      <g clipPath="url(#mark)">{[..."acbfde"].map((c, i) => <path key={c} d={`M${7 + i * 31} 0h32v200h-32z`} fill={`var(--${c})`} />)}</g>
      <g fill="none" stroke={K} strokeWidth="9" strokeLinejoin="round"><path d={KEY.base} /><path d={KEY.corners} /><path d={KEY.face} fill="#fff" /></g>
      <path d={KEY.bigPlay} fill={K} />
    </svg>
  );
}
