import { PageHead, SignOff } from "@/look/ui";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Your episode brief");

export default function Brief() {
  return (
    <main className="page">

      <PageHead page="brief" kicker="Step 2" title={<>Your episode brief</>}>
        <p>
          Here&apos;s everything you need to know about how the episode works before we record.
        </p>
      </PageHead>

      <div className="secs">

        {/* How we record */}
        <section className="sec">
          <h2><span>How we record</span></h2>
          <p>
            We record on <a href="https://riverside.fm" target="_blank" rel="noopener noreferrer">Riverside</a>. You&apos;ll get a link from us before the session. All you need to do is open it in your browser, no download required.
          </p>
          <p>
            The session runs under thirty minutes. The final episode is typically fifteen to twenty minutes once edited. We handle all of that.
          </p>
          <p>
            The core of the episode is a screen share walkthrough of your workflow. No slides or prep decks needed. If you can walk through it like you&apos;d explain it to a teammate, that&apos;s exactly what we&apos;re after.
          </p>
        </section>

        {/* How the episode flows */}
        <section className="sec">
          <h2><span>How the episode flows</span></h2>
          <div className="steps">
            {[
              {
                step: "1",
                label: "Who you are",
                desc: "A brief introduction. What you do, what you build, what world you operate in.",
              },
              {
                step: "2",
                label: "The why",
                desc: "What drove you to build this workflow. What problem were you sitting with, what broke, what frustrated you enough to find a better way.",
              },
              {
                step: "3",
                label: "The walkthrough",
                desc: "This is the core of the episode. Share your screen and walk us through exactly how it works, like you'd explain it to a teammate. The tools, the prompts, the decisions, all of it.",
              },
              {
                step: "4",
                label: "The payoff",
                desc: "What changed for you once this was working. Time saved, money made, something you'll never do manually again. And what someone watching could take from it and use tomorrow.",
              },
            ].map(({ step, label, desc }) => (
              <div key={step} className="step">
                <span className="n">
                  {step}
                </span>
                <div>
                  <p className="t">{label}</p>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p>
            Throughout all of this we&apos;ll ask follow-up questions as you go. The conversation stays live. Nothing is rigid.
          </p>
        </section>

        <SignOff>Any questions before we record, just reply and ask.</SignOff>

      </div>
    </main>
  );
}
