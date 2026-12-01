import Image from "next/image";
import { CopyButton } from "./copy-button";
import type { Workflow } from "./workflows";

const H2 = "text-2xl font-semibold font-[family-name:var(--font-space-grotesk)] tracking-tight text-[#1c1b1b] mb-6";
const P = "text-sm text-[#1c1b1b] leading-relaxed";
const CARD = "p-5 bg-[#f0ebe9] rounded-sm";
const A = "text-[#994200] underline underline-offset-2";

const BASE = "/setup/ai-employee";

// One SETUP page per workflow reel. Every workflow runs on the AI employee
// from /setup/ai-employee, so step 1 always points there.
export function WorkflowGuide({ w }: { w: Workflow }) {
  return (
    <main className="max-w-2xl mx-auto px-6 pt-16 pb-32">

      {/* Visual anchor */}
      <div className="mb-10 flex items-center gap-3">
        <Image src="/cover.png" alt="Shipping with AI" width={40} height={40} className="rounded-full object-cover" />
        <p className="text-sm font-semibold uppercase tracking-widest text-[#994200]">
          The SETUP guide
        </p>
      </div>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl sm:text-5xl font-semibold font-[family-name:var(--font-space-grotesk)] tracking-tight text-[#1c1b1b] mb-5">
          {w.title}
        </h1>
        <p className="text-lg text-[#1c1b1b] leading-relaxed">{w.intro}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <a href="#instruction" className="inline-block border border-[#994200] text-[#994200] px-5 py-3 font-bold text-sm hover:bg-[#994200] hover:text-white transition-colors">
            Jump to the instruction
          </a>
          <a href="#help" className="inline-block bg-[#994200] text-white px-5 py-3 font-bold text-sm hover:opacity-90 transition-opacity">
            Get help setting it up
          </a>
        </div>
      </div>

      <div className="border-t border-[#ddc1b3] mb-12" />

      {/* How it works */}
      <section className="mb-14">
        <h2 className={H2}>How it works</h2>
        <div className="space-y-4">
          {w.how.map(([title, body], i) => (
            <div key={title} className={`flex items-start gap-5 ${CARD}`}>
              <span className="text-2xl font-bold text-[#994200] tabular-nums leading-none shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#1c1b1b]">{title}</p>
                <p className={`${P} mt-1`}>{body}</p>
              </div>
            </div>
          ))}
        </div>
        {w.howNote && <p className={`${P} mt-5`}>{w.howNote}</p>}
      </section>

      {/* Extra section (example maths, report contents, etc.) */}
      {w.extra && (
        <section className="mb-14">
          <h2 className={H2}>{w.extra.heading}</h2>
          {w.extra.intro && <p className={`${P} mb-5`}>{w.extra.intro}</p>}
          <div className="divide-y divide-[#ddc1b3] border-y border-[#ddc1b3]">
            {w.extra.rows.map(([label, value]) => (
              <div key={label} className="py-3 grid grid-cols-[1fr_auto] gap-x-4">
                <p className="text-sm text-[#1c1b1b]">{label}</p>
                <p className="text-sm font-bold text-[#994200] text-right">{value}</p>
              </div>
            ))}
          </div>
          {w.extra.note && <p className={`${P} mt-5`}>{w.extra.note}</p>}
        </section>
      )}

      {/* What you need */}
      <section className="mb-14">
        <h2 className={H2}>What you need</h2>
        <ul className="space-y-4">
          <li className="flex gap-4">
            <span className="text-[#994200] font-bold shrink-0">✓</span>
            <p className={P}>
              <span className="font-semibold">Your AI employee, already running.</span> This workflow is one more job for it. If you don&apos;t have one yet,{" "}
              <a href={BASE} className={A}>start with the AI employee guide</a>.
            </p>
          </li>
          {w.needs.map(([title, body]) => (
            <li key={title} className="flex gap-4">
              <span className="text-[#994200] font-bold shrink-0">✓</span>
              <p className={P}><span className="font-semibold">{title}.</span> {body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Steps */}
      <section className="mb-14">
        <h2 className={H2}>How to set it up</h2>
        <div className="space-y-4">
          {[
            ["Set up your AI employee", "If it's not running yet, do this first. Everything below is a job you hand to it."] as [string, string],
            ...w.steps,
          ].map(([title, body], i) => (
            <div key={title} className={`flex items-start gap-5 ${CARD}`}>
              <span className="text-2xl font-bold text-[#994200] tabular-nums leading-none shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#1c1b1b]">{title}</p>
                <p className={`${P} mt-1`}>{body}</p>
                {i === 0 && (
                  <a href={BASE} className={`${A} text-sm inline-block mt-2`}>The AI employee guide →</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The instruction */}
      <section id="instruction" className="mb-14 scroll-mt-8">
        <h2 className={H2}>The instruction to give your AI</h2>
        <p className={`${P} mb-5`}>
          Open Claude Code on your AI employee&apos;s laptop, paste this in, and fill in the parts in [square brackets]. It builds the workflow, runs a test, and shows you the result before anything goes live.
        </p>
        <div className="border border-[#ddc1b3] rounded-sm">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#ddc1b3] bg-[#f0ebe9]">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#564339]">Copy and paste</p>
            <CopyButton text={w.prompt} />
          </div>
          <pre className="p-4 text-[13px] leading-relaxed text-[#1c1b1b] whitespace-pre-wrap break-words font-mono">{w.prompt}</pre>
        </div>
      </section>

      {/* Safety */}
      <section className="mb-14">
        <h2 className={H2}>Ground rules built in</h2>
        <ul className={`${P} space-y-2 list-disc pl-5`}>
          {w.rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>

      {/* FAQ */}
      <section className="mb-14">
        <h2 className={H2}>Questions people ask</h2>
        <div className="space-y-3">
          {w.faq.map(([q, a]) => (
            <details key={q} className={`${CARD} group`}>
              <summary className="text-sm font-semibold text-[#1c1b1b] cursor-pointer list-none flex justify-between gap-4">
                {q}
                <span className="text-[#994200] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className={`${P} mt-3`}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Help */}
      <section id="help" className="scroll-mt-8 p-6 border border-[#ddc1b3] rounded-sm mb-12">
        <h2 className="text-2xl font-semibold font-[family-name:var(--font-space-grotesk)] tracking-tight text-[#1c1b1b] mb-3">
          Want us to set it up with you?
        </h2>
        <p className={`${P} mb-6`}>
          On a call, we&apos;ll get your AI employee running if it isn&apos;t yet, set up this workflow for your business, and test it with you before it goes live. Message either of us and tell us a little about your business.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: "Gautham", photo: "/gautham.png", linkedin: "https://www.linkedin.com/in/mindcharting/", x: "https://x.com/MindCharting" },
            { name: "Rahul", photo: "/rahul.jpg", linkedin: "https://www.linkedin.com/in/rahulthayyalamkandy/", x: "https://x.com/rahul0720" },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-4 p-4 bg-[#f0ebe9] rounded-sm">
              <Image src={p.photo} alt={p.name} width={48} height={48} className="rounded-full object-cover object-top" />
              <div>
                <p className="text-sm font-semibold text-[#1c1b1b]">{p.name}</p>
                <div className="flex gap-3 mt-1 text-sm">
                  <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className={A}>LinkedIn</a>
                  <a href={p.x} target="_blank" rel="noopener noreferrer" className={A}>X</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sign-off */}
      <div className="flex items-center gap-4">
        <div className="flex -space-x-2">
          <Image src="/gautham.png" alt="Gautham" width={40} height={40} className="rounded-full object-cover object-top border-2 border-[#EBE2CF]" />
          <Image src="/rahul.jpg" alt="Rahul" width={40} height={40} className="rounded-full object-cover object-top border-2 border-[#EBE2CF]" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#1c1b1b]">
            Questions at any point, just message us.
          </p>
          <p className="text-sm text-[#994200] mt-0.5">Gautham &amp; Rahul</p>
        </div>
      </div>

    </main>
  );
}
