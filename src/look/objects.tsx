const K = "#15101c";

// Drawn like the keys: white body, thick ink line, one colour. x = the colour.
const art = {
  screen: (x: string) => <><path d="M80 176h40l10 34H70z" fill="#fff" /><rect x="14" y="40" width="172" height="136" rx="8" fill="#fff" /><rect x="32" y="58" width="136" height="100" fill={x} /><path d="M84 82v52l46-26z" fill={K} /></>,
  steps: (x: string) => <><path d="M20 210V170h40v-40h40V90h40V50h40v160z" fill="#fff" /><path d="M140 50h40v26h-40zM100 90h40v26h-40zM60 130h40v26H60zM20 170h40v26H20z" fill={x} /></>,
  bulb: (x: string) => <><path d="M100 24a62 62 0 0 0-34 114c7 5 10 13 10 24h48c0-11 3-19 10-24a62 62 0 0 0-34-114z" fill={x} /><path d="M76 162h48v22H76zM82 184h36v22H82z" fill="#fff" /><path d="M84 96l16 14 16-14M100 110v50" fill="none" /></>,
  calendar: (x: string) => <><path d="M22 52h156v154H22z" fill="#fff" /><path d="M22 52h156v42H22z" fill={x} /><path d="M58 34v34M142 34v34M22 132h156M22 168h156M74 94v112M126 94v112" fill="none" /><path d="M80 138h40v24H80z" fill={K} /></>,
  page: (x: string) => <><path d="M40 28h84l38 38v146H40z" fill="#fff" /><path d="M124 28v38h38z" fill={x} /><path d="M62 100h76M62 128h76M62 156h46" fill="none" strokeWidth="9" /></>,
  mic: (x: string) => <><rect x="66" y="24" width="68" height="112" rx="34" fill={x} /><path d="M66 74h28M66 98h28" fill="none" /><path d="M40 98a60 60 0 0 0 120 0M100 158v44M62 206h76" fill="none" strokeWidth="9" /></>,
  headphones: (x: string) => <><path d="M34 140v-26a66 66 0 0 1 132 0v26" fill="none" strokeWidth="13" /><rect x="22" y="130" width="42" height="70" rx="10" fill={x} /><rect x="136" y="130" width="42" height="70" rx="10" fill={x} /></>,
};
export type Obj = keyof typeof art;
export function ObjArt({ name, ink }: { name: Obj; ink: string }) {
  return <svg viewBox="0 0 200 240" aria-hidden="true"><g stroke={K} strokeWidth="6" strokeLinejoin="round">{art[name](`var(--${ink})`)}</g></svg>;
}
