import { episodes } from "@/data/episodes";
import { Key } from "./key";

// Homepage opening: workflows as keys on a keyboard, and one is already yours.
// Each key is a real episode and opens it: video id, two-word label, wall ink, key ink.
const keys: ([string, string, string, string, string] | null)[] = [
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

export function Shelf() {
  return (
    <div className="shelf">
      {keys.map((t) => {
        if (!t) {
          return (
            <div key="gone" className="gone" role="img" aria-label="An empty space: yours now">
              <Key one="Yours" two="now" gone />
            </div>
          );
        }
        const [id, one, two, wall, ink] = t;
        const e = episodes.find((x) => x.youtubeId === id)!;
        return (
          <a key={id} href={e.substackUrl} target="_blank" rel="noopener noreferrer" aria-label={`${e.title}, with ${e.guest}`} style={{ background: `var(--${wall})` }}>
            <Key one={one} two={two} ink={ink} />
          </a>
        );
      })}
    </div>
  );
}
