import { episodes } from "@/data/episodes";

// Homepage openings. They show what the show is for (see a workflow, take it,
// ship it), so no guest or host is pictured here.
// Look 10: workflows on a shelf, printed like tins, and one is already gone.
// Each tin is a real episode and opens it: video id, two-word label, wall ink, label ink.
const tins: ([string, string, string, string, string] | null)[] = [
  ["NnatCI_rREA", "Sales", "demo", "a", "c"],
  ["AhQVNA_9MRE", "Daily", "brief", "b", "d"],
  ["2BlVAtzeusE", "Airbnb", "books", "c", "a"],
  ["CfskZEj14uQ", "Support", "chats", "d", "b"],
  ["7f2Ee8_PwZs", "AI", "intern", "e", "f"],
  null,
  ["jTe5Eeh9I3E", "Sales", "proposals", "b", "a"],
  ["uxFHMu_92bU", "Gmail", "agent", "a", "b"],
  ["aHIzuZObWHM", "Investor", "workflow", "c", "e"],
  ["-GxELVga1wE", "Writing", "output", "d", "c"],
  ["tlbIptJtw5I", "Sales", "research", "e", "a"],
  ["7s78wPJnKB0", "Home", "sales", "f", "d"],
];
const K = "#15101c";
const BODY = "M36 46V196C36 224 164 224 164 196V46Z";

export function Shelf() {
  return (
    <div className="shelf">
      {tins.map((t) => {
        if (!t) {
          return (
            <div key="gone" className="gone">
              <svg viewBox="0 0 200 240" role="img" aria-label="An empty space on the shelf: yours now">
                <path d="M36 50V196C36 224 164 224 164 196V50" fill="none" stroke={K} strokeWidth="5" strokeDasharray="12 9" />
                <ellipse cx="100" cy="46" rx="64" ry="17" fill="none" stroke={K} strokeWidth="5" strokeDasharray="12 9" />
                <text x="100" y="126" textAnchor="middle" fontSize="36">Yours</text>
                <text x="100" y="160" textAnchor="middle" fontSize="36">now</text>
              </svg>
            </div>
          );
        }
        const [id, one, two, wall, label] = t;
        const e = episodes.find((x) => x.youtubeId === id)!;
        const size = Math.min(37, 202 / Math.max(one.length, two.length));
        return (
          <a key={id} href={e.substackUrl} target="_blank" rel="noopener noreferrer" aria-label={`${e.title}, with ${e.guest}`} style={{ background: `var(--${wall})` }}>
            <svg viewBox="0 0 200 240" aria-hidden="true">
              <path d={BODY} fill="#fff" stroke={K} strokeWidth="6" />
              <path d="M36 74C36 98 164 98 164 74V178C164 204 36 204 36 178Z" fill={`var(--${label})`} stroke={K} strokeWidth="6" />
              <ellipse cx="100" cy="46" rx="64" ry="17" fill="#fff" stroke={K} strokeWidth="6" />
              <ellipse cx="100" cy="46" rx="48" ry="10" fill="none" stroke={K} strokeWidth="4" />
              <text x="100" y="126" textAnchor="middle" fontSize={size}>{one}</text>
              <text x="100" y={126 + size * 0.88} textAnchor="middle" fontSize={size}>{two}</text>
              <path d="M93 169v18l15-9z" fill={K} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
