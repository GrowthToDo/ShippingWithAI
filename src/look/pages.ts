import type { Ink } from "./art";
import type { Obj } from "./objects";

// The four prints at the top of each inner page. SETUP guides are keys with a
// two-word label; guest and host pages are an object. set = the four wall inks.
type PageArt = { set: [Ink, Ink, Ink, Ink]; words?: [string, string]; obj?: Obj };
const s = (x: string) => [...x] as PageArt["set"];

export const pageArt = {
  "show-your-work": { set: s("abcd"), obj: "screen" },
  steps: { set: s("cfae"), obj: "steps" },
  topic: { set: s("bcda"), obj: "bulb" },
  schedule: { set: s("eabc"), obj: "calendar" },
  brief: { set: s("dcbe"), obj: "page" },
  record: { set: s("faec"), obj: "mic" },
  "session-checklist": { set: s("bdca"), obj: "headphones" },
  brand: { set: s("abcf"), words: ["Brand", "guide"] },
  unlisted: { set: s("cabd"), words: ["All", "pages"] },
  "ai-employee": { set: s("abcd"), words: ["AI", "employee"] },
  "run-your-life": { set: s("cbad"), words: ["Life", "AI"] },
  "getting-paid": { set: s("fcab"), words: ["Get", "paid"] },
  "real-margin": { set: s("bcea"), words: ["Real", "margin"] },
  "email-assistant": { set: s("dcba"), words: ["Email", "assistant"] },
  "bill-filing": { set: s("cdeb"), words: ["Bill", "filing"] },
  "costs-by-business": { set: s("ebca"), words: ["Costs", "sorted"] },
  "client-deck": { set: s("acfe"), words: ["Client", "deck"] },
  "warm-intros": { set: s("dabc"), words: ["Warm", "intros"] },
  "video-editing": { set: s("bafc"), words: ["Video", "editor"] },
  "content-system": { set: s("cdab"), words: ["Video", "topics"] },
  "daily-report": { set: s("fdce"), words: ["Daily", "report"] },
  "night-shift": { set: s("ebad"), words: ["Night", "shift"] },
} satisfies Record<string, PageArt>;
export type PageKey = keyof typeof pageArt;
export const artFor = (k: PageKey): PageArt => pageArt[k];
