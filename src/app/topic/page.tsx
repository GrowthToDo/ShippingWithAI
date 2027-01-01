import { PageHead, SignOff } from "@/look/ui";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Let's think through the topic");

export default function ThinkingThroughTopic() {
  return (
    <main className="page">

      <PageHead page="topic" kicker="Step 1" title={<>Let&apos;s think through the topic</>}>
        <p>
          Before we book a time and hit record, we do one thing first: lock in the topic together.
        </p>
        <p>
          Our whole show is built on one promise: the viewer walks away able to <em>implement</em> something, not just nod along. Getting the topic right up front is what makes that happen.
        </p>
        <p>
          Read through this, have a think, and we&apos;ll take it from there over email.
        </p>
      </PageHead>

      <div className="secs">

        {/* What to bring */}
        <section className="sec">
          <h2><span>How to choose a topic</span></h2>
          <p>Some examples of what that could look like:</p>
          <ul className="list">
            {[
              "Something that saved you a significant amount of time",
              "A process you fully automated",
              "Output quality that jumped noticeably",
              "A workflow that made or recovered real money",
              "Something manual you just don't do by hand anymore",
            ].map((item) => (
              <li key={item}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            One thing to keep in mind: the people watching are founders and operators of small businesses and agencies,
            smart but not necessarily technical. The best episodes show something genuinely impressive in a way that
            makes the first step feel doable. You don&apos;t need to dumb it down. Just bring them in.
          </p>
          <p>
            If you&apos;re deciding between a few options, go with the one that changed something real for you and that someone could realistically start using the same week.
          </p>
        </section>

        {/* What we're looking for */}
        <section className="sec">
          <h2><span>What we&apos;re looking for</span></h2>
          <p>
            Before we lock the direction, we need clarity on a few things: who this episode is for, what changes for them after watching, and why you&apos;re the right person to show it.
          </p>
          <p>
            Things like: who&apos;s watching, what they can do after the episode that they couldn&apos;t before, what makes you the right person to show this, and the one bold claim the episode opens with. Have a think about these before we talk.
          </p>
        </section>

        <SignOff>We&apos;ll follow up by email to align on the direction and book the recording.</SignOff>

      </div>
    </main>
  );
}
