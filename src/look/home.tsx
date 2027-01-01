import { episodes, type Episode } from "@/data/episodes";
import { Print, type Ink } from "./art";
import { Shelf } from "./hero";
import { HostCards, Listen } from "./ui";
import { SUBSTACK } from "./links";
import type { Person } from "./people";

const out = { target: "_blank", rel: "noopener noreferrer" } as const;
const by = (id: string) => episodes.find((e) => e.youtubeId === id) as Episode;

const once = "AI looks complicated until you watch someone use it. Here, a real person builds the real thing on screen: the tools, the prompts, the decisions, the mistakes. The guests are builders; you don't have to be. If you can follow a screen share, you can copy the workflow. This is where AI goes from hype to implementation.";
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

// To feature an episode: video id, guest photo, short result, panel ink, three photo inks.
// Same colours must never touch: leave out the panel ink of this row, the row above and the row below.
const pulls: [string, Person, string, Ink, string][] = [
  ["WZW7n37quOI", "sherry", "7 figures raised", "c", "ebd"],
  ["tlbIptJtw5I", "sushant", "4 hours into 10 minutes", "a", "fed"],
  ["-GxELVga1wE", "melody", "8 years into 1 month", "b", "ecd"],
  ["C5TrZsZVqH8", "itamar", "3 staff who never quit", "f", "eac"],
  ["AhQVNA_9MRE", "natasha", "An inbox into a brief", "d", "bca"],
];

export function Homepage() {
  return (
    <>
      <div className="hero">
        <div className="pitch">
          <h1>Every episode is a workflow you can <b aria-label="steal.">{[..."steal."].map((c, i) => <i key={c} aria-hidden="true" style={{ background: `var(--${"acbfde"[i]})` }}>{c}</i>)}</b></h1>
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
              <div className="trio">{[...set].map((c) => <Print key={c} who={who} ink={c as Ink} />)}</div>
            </a>
          );
        })}
      </section>
      <section className="once"><div className="w"><h2>You just need to see it done once.</h2><p>{once}</p></div></section>
      <EpisodeList title="All the episodes" />
      <Hosts title="Rahul copied Gautham" />
      <Listen title="Get the next episode" />
      <Close />
    </>
  );
}
