import { HostCards, PageHead, SignOff } from "@/look/ui";
import type { PageKey } from "@/look/pages";
import { CopyButton } from "./copy-button";
import type { Workflow } from "./workflows";

const BASE = "/setup/ai-employee";

// One SETUP page per workflow reel. Every workflow runs on the AI employee
// from /setup/ai-employee, so step 1 always points there.
export function WorkflowGuide({ w }: { w: Workflow }) {
  return (
    <main className="page">

      <PageHead page={w.slug as PageKey} kicker="The SETUP guide" title={<>{w.title}</>}>
        <p>{w.intro}</p>
        <div className="acts">
          <a href="#instruction" className="btn alt">
            Jump to the instruction
          </a>
          <a href="#help" className="btn">
            Get help setting it up
          </a>
        </div>
      </PageHead>

      {/* How it works */}
      <section className="sec">
        <h2><span>How it works</span></h2>
        <div className="steps">
          {w.how.map(([title, body], i) => (
            <div key={title} className="step">
              <span className="n">
                {i + 1}
              </span>
              <div>
                <p className="t">{title}</p>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
        {w.howNote && <p>{w.howNote}</p>}
      </section>

      {/* Extra section (example maths, report contents, etc.) */}
      {w.extra && (
        <section className="sec">
          <h2><span>{w.extra.heading}</span></h2>
          {w.extra.intro && <p>{w.extra.intro}</p>}
          <div className="rows">
            {w.extra.rows.map(([label, value]) => (
              <div key={label} className="row">
                <p>{label}</p>
                <p className="val">{value}</p>
              </div>
            ))}
          </div>
          {w.extra.note && <p>{w.extra.note}</p>}
        </section>
      )}

      {/* What you need */}
      <section className="sec">
        <h2><span>What you need</span></h2>
        <ul className="steps">
          <li className="step">
            <span className="n">✓</span>
            <p>
              <span className="b">Your AI employee, already running.</span> This workflow is one more job for it. If you don&apos;t have one yet,{" "}
              <a href={BASE}>start with the AI employee guide</a>.
            </p>
          </li>
          {w.needs.map(([title, body]) => (
            <li key={title} className="step">
              <span className="n">✓</span>
              <p><span className="b">{title}.</span> {body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Steps */}
      <section className="sec">
        <h2><span>How to set it up</span></h2>
        <div className="steps">
          {[
            ["Set up your AI employee", "If it's not running yet, do this first. Everything below is a job you hand to it."] as [string, string],
            ...w.steps,
          ].map(([title, body], i) => (
            <div key={title} className="step">
              <span className="n">
                {i + 1}
              </span>
              <div>
                <p className="t">{title}</p>
                <p>{body}</p>
                {i === 0 && (
                  <a href={BASE}>The AI employee guide →</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The instruction */}
      <section id="instruction" className="sec">
        <h2><span>The instruction to give your AI</span></h2>
        <p>
          Open Claude Code on your AI employee&apos;s laptop, paste this in, and fill in the parts in [square brackets]. It builds the workflow, runs a test, and shows you the result before anything goes live.
        </p>
        <div className="code">
          <div className="codebar">
            <p className="t">Copy and paste</p>
            <CopyButton text={w.prompt} />
          </div>
          <pre>{w.prompt}</pre>
        </div>
      </section>

      {/* Safety */}
      <section className="sec">
        <h2><span>Ground rules built in</span></h2>
        <ul className="list">
          {w.rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>

      {/* FAQ */}
      <section className="sec">
        <h2><span>Questions people ask</span></h2>
        <div className="steps">
          {w.faq.map(([q, a]) => (
            <details key={q} className="faq">
              <summary className="t">
                {q}
                <span className="plus">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Help */}
      <section id="help" className="sec">
        <h2><span>Want us to set it up with you?</span></h2>
        <p>
          On a call, we&apos;ll get your AI employee running if it isn&apos;t yet, set up this workflow for your business, and test it with you before it goes live. Message either of us and tell us a little about your business.
        </p>
        <HostCards />
      </section>

      <SignOff>Questions at any point, just message us.</SignOff>

    </main>
  );
}
