import { episodes, type Episode } from "@/data/episodes";
import { Megaphone, Print } from "./art";
import { Shelf } from "./hero";
import { Wheel } from "./wheel";
import { HostCards, Listen } from "./ui";
import { SUBSTACK } from "./links";
import type { Person } from "./people";

const out = { target: "_blank", rel: "noopener noreferrer" } as const;
const by = (id: string) => episodes.find((e) => e.youtubeId === id) as Episode;

const once = "Most people assume AI is complicated, something meant for engineers. Then they watch a real person build the real thing on screen: the tools, the prompts, the decisions, the mistakes. The guests are builders; you don't have to be. If you can follow a screen share, you can copy the workflow. This is where AI goes from hype to implementation.";
const story = [
  "Gautham got Rahul started. One tool, one workflow, one real demonstration and that was enough to change how Rahul worked entirely.",
  "That's the show. If you could do that for one person, you could do it for thousands. Every episode is us trying to give someone else that same moment and learning something new in the process ourselves.",
];
const about = "Real builders share their screen and walk through an AI workflow they actually run, end to end. Made for non-technical founders and operators who'd rather ship with AI than study it.";

function EpisodeList({ title }: { title: string }) {
  return (
    <section className="eps">
      <div className="w">
        <h2>{title}</h2>
        <ul>{episodes.map((e) => <li key={e.youtubeId}><a href={e.substackUrl} {...out}>{e.title}<small>{e.guest}, {e.company}</small></a></li>)}</ul>
      </div>
    </section>
  );
}

function Hosts({ title }: { title: string }) {
  return (
    <section className="hosts">
      <div className="w">
        <div><h2>{title}</h2>{story.map((p) => <p key={p}>{p}</p>)}</div>
        <HostCards />
      </div>
    </section>
  );
}

function Close() {
  return (
    <section className="close">
      <div className="w">
        <h2>Watch one. Steal it. Ship it this week.</h2>
        <a className="btn" href={SUBSTACK} {...out}>Pick an episode to steal</a>
      </div>
    </section>
  );
}

// Look 8. To feature an episode: video id, guest photo, one word (4 to 6 letters), colour scheme.
const shouts: [string, Person, string, number][] = [
  ["WZW7n37quOI", "sherry", "SALES", 4],
  ["aHIzuZObWHM", "binh", "DEALS", 1],
  ["7s78wPJnKB0", "tiago", "HOMES", 2],
  ["NnatCI_rREA", "bhanu", "DEMO", 3],
  ["7f2Ee8_PwZs", "manas", "INTERN", 6],
  ["CfskZEj14uQ", "arjun", "CHATS", 5],
];

export function HomeShout() {
  return (
    <>
      <Wheel>
        <h1>Every episode is a workflow you can <b>steal</b></h1>
        <p>{about}</p>
      </Wheel>
      <section className="pass w" id="episodes">
        <h2>Pass it on</h2>
        <div className="cards">
          {shouts.map(([id, who, word, scheme]) => {
            const e = by(id);
            return <a key={id} href={e.substackUrl} {...out}><Megaphone word={word} who={who} scheme={scheme} /><p className="t">{e.title}<small>{e.guest}, {e.company}</small></p></a>;
          })}
        </div>
      </section>
      <section className="once"><div className="w"><h2>You just need to see it done once</h2><p>{once}</p></div></section>
      <EpisodeList title="Every episode" />
      <Hosts title="Gautham told Rahul" />
      <Listen title="Hear the next one" />
      <Close />
    </>
  );
}

// Look 10. To feature an episode: video id, guest photo, short result, panel ink, three photo inks.
const pulls: [string, Person, string, string, string][] = [
  ["WZW7n37quOI", "sherry", "7 figures raised", "c", "aeb"],
  ["tlbIptJtw5I", "sushant", "4 hours into 10 minutes", "a", "cfd"],
  ["-GxELVga1wE", "melody", "8 years into 1 month", "b", "dca"],
  ["C5TrZsZVqH8", "itamar", "3 staff who never quit", "f", "ebc"],
  ["AhQVNA_9MRE", "natasha", "An inbox into a brief", "d", "cba"],
];

export function HomePrints() {
  return (
    <>
      <div className="hero">
        <div className="pitch">
          <h1>Every episode is a workflow you can <b>steal.</b></h1>
          <p>{about}</p>
          <a className="btn" href="#episodes">Pick an episode to steal</a>
        </div>
        <Shelf />
      </div>
      <section className="pulls" id="episodes" aria-label="Start with one of these">
        {pulls.map(([id, who, line, ink, set]) => {
          const e = by(id);
          return (
            <a key={id} href={e.substackUrl} {...out}>
              <div className="panel" style={{ background: `var(--${ink})` }}><h2>{line}</h2><p>{e.title}<br />{e.guest}, {e.company}</p></div>
              <div className="trio">{[...set].map((c) => <Print key={c} who={who} ink={c} />)}</div>
            </a>
          );
        })}
      </section>
      <section className="once"><div className="w"><h2>You just need to see it done once.</h2><p>{once}</p></div></section>
      <EpisodeList title="The full edition" />
      <Hosts title="Rahul copied Gautham" />
      <Listen title="Get the next print" />
      <Close />
    </>
  );
}
