import { PageHead, SignOff } from "@/look/ui";
import Link from "next/link";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Here's how it works");

export default function Steps() {
  return (
    <main className="page">

      <PageHead page="steps" kicker="Guest Process" title={<>Here&apos;s how it works</>}>
        <p>
          Four steps from here to a published episode. Each one is straightforward and we&apos;ll be with you through all of it.
        </p>
      </PageHead>

      <section className="sec">
      <h2><span>The four steps</span></h2>
      <div className="steps">

        <Link href="/topic" className="step go">
          <span className="n">1</span>
          <div>
            <p className="t">Lock in on a topic</p>
            <p>
              Work through a short template to nail the angle for your episode before we book anything.
            </p>
          </div>
          <span className="arrow">→</span>
        </Link>

        <Link href="/schedule" className="step go">
          <span className="n">2</span>
          <div>
            <p className="t">Pick a time to record</p>
            <p>
              Book a slot that works for you. Sessions run under thirty minutes.
            </p>
          </div>
          <span className="arrow">→</span>
        </Link>

        <div className="step">
          <span className="n">3</span>
          <div>
            <p className="t">Get your episode brief</p>
            <p>
              The day before the recording, we&apos;ll send you the questions we&apos;ll ask. Everything else you need to know is <Link href="/brief">here</Link>.
            </p>
          </div>
        </div>

        <Link href="/record" className="step go">
          <span className="n">4</span>
          <div>
            <p className="t">Run through the pre-recording checklist</p>
            <p>
              Go through the checklist ideally the day before. Mic, camera, lighting, internet. Everything so recording day runs smoothly.
            </p>
          </div>
          <span className="arrow">→</span>
        </Link>

      </div>

      </section>

      <SignOff>Any questions at any point, just reply and ask.</SignOff>

    </main>
  );
}
