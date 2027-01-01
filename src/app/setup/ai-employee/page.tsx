import { HostCards, PageHead, SignOff } from "@/look/ui";
import { pageMeta } from "../../_og/meta";

export const metadata = pageMeta("Turn your old laptop into an AI employee");

const WALKTHROUGH = "https://growthtodo.com/blog/how-to-run-your-own-ai-assistant-on-whatsapp-for-free";

const does: [string, string][] = [
  ["It drafts", "Ask for a reply to a client, a proposal or a document. It writes it in the right Google Doc and sends you the link on your phone. Suggest edits in the chat and it sends back the new version."],
  ["It remembers", "Every client, every project, what's due this week. Ask, and it answers from the notes it keeps about your business."],
  ["It helps you decide", "Stuck on a call? It lays out the options for you, right in the chat."],
  ["It files things", "Forward a photo of a bill or a PDF. It asks what it is, then saves it where you tell it to."],
  ["It runs your day", "At 7 every morning it sends the few things you picked for today. At night it logs what got done."],
  ["It never sleeps", "The laptop stays on at home, so it keeps working while you're out."],
];

const costs: [string, string, string][] = [
  ["The laptop", "Free", "One you already own. It just has to stay plugged in and online."],
  ["Telegram bot", "Free", "Made in two minutes through Telegram's own @BotFather."],
  ["WhatsApp number", "Free to start", "Meta gives you a free test number. Replies the bot sends within 24 hours of your message are free."],
  ["Public web address", "Free", "Only needed for WhatsApp. Tailscale's free plan covers it."],
  ["The AI", "Your subscription", "We use a Claude subscription. Nothing extra on top of it."],
];

const examples: [string, string][] = [
  ["Draft a reply to Priya saying we can start on the 1st, and keep it short.", "Here's the draft in your Client Emails doc: [link]. Want any changes?"],
  ["What's due this week?", "Three things: the proposal for the clinic on Wednesday, the invoice follow-up on Thursday, and the team review on Friday."],
  ["[a photo of a bill]", "Got 1 file. What is it about?"],
  ["Electricity bill for the office, save it in Bills.", "Saved in Bills as Office electricity, November."],
  ["I'm torn between hiring a part-time editor or using a freelancer. Lay it out.", "Here are both options, side by side, with the cost, the risk and what each means for your week."],
];

const steps: [string, string, string | null][] = [
  ["Prepare the laptop", "Clear it out, keep it plugged in, and turn off sleep so it stays on day and night. A Mac, Windows or Linux laptop all work.", null],
  ["Install the AI and sign in", "Install Claude Code on the laptop and sign in with your Claude subscription. Type a test question in the terminal. If it answers, the hardest part is done.", "https://claude.com/claude-code"],
  ["Give it a memory of your business", "Create a folder of plain notes. This is what makes it know your business (see the next section for what to put in it).", null],
  ["Connect Google", "Let it create and edit Google Docs, so every draft comes back to you as a link you can open on your phone.", null],
  ["Create your Telegram bot", "Open @BotFather in Telegram, send /newbot, pick a name, and copy the token it gives you. That's your bot.", "https://t.me/BotFather"],
  ["Connect the chat to the laptop", "A short script on the laptop passes your messages to the AI and sends the replies back. It answers only your account and ignores everyone else.", WALKTHROUGH],
  ["Add WhatsApp (optional)", "Create a free Meta developer app, take its test WhatsApp number, and give the laptop a public web address with Tailscale so WhatsApp can reach it. The full steps, including the one most guides miss, are in the walkthrough.", "https://developers.facebook.com"],
  ["Add the daily routines", "Schedule the 7 AM list and the end-of-day log, and make the script start by itself whenever the laptop restarts.", null],
  ["Set the ground rules", "Drafts only, never send. Only your number gets an answer. It changes only the folder you give it. You decide everything else it may touch.", null],
];

const memory: [string, string][] = [
  ["About my business", "What you sell, who you sell to, your prices, and how you like to work."],
  ["Clients", "One note per client: who they are, what you're doing for them, and where it stands."],
  ["Projects", "What's in progress, what's next, and any deadlines."],
  ["To-dos", "Everything on your plate. Each morning you pick the few that matter."],
  ["How I write", "A few of your own emails, and the words you never use. This is why its drafts sound like you."],
];

const faq: [string, string][] = [
  ["Do I need to know how to code?", "No for using it. For the setup, you copy a short script and paste a few commands. If that sounds like too much, that's exactly where we help."],
  ["Is it really free?", "Everything except the AI subscription you already pay for. One honest note: if you run it on a Claude subscription, check Anthropic's current terms for automated use. If you'd rather pay per use, Claude Code also works with an API key, and the cost is small for one person."],
  ["Telegram or WhatsApp?", "Start with Telegram. It takes minutes, needs no public web address, and it can message you first, which is how the 7 AM list arrives. WhatsApp only lets the bot reply within 24 hours of your last message, so add it later if it's where you live."],
  ["Is my data safe?", "Your notes live on your own laptop at home, not in a new app's cloud. The bot answers only your number, checks every message really came from WhatsApp or Telegram, and can never send an email on its own."],
  ["What if the laptop restarts or the power goes?", "Set the script to start by itself when the laptop boots. A cheap UPS keeps it running through short power cuts."],
  ["How long does it take?", "An afternoon for Telegram and your first notes. Add an hour or two for WhatsApp. The memory gets better every week you use it."],
];

export default function Setup() {
  return (
    <main className="page">

      <PageHead page="ai-employee" kicker="The SETUP guide" title={<>Turn your old laptop into an AI employee</>}>
        <p>
          This is the guide we promised in the video. An AI that knows your business, that you text on WhatsApp or Telegram from anywhere, running on a laptop you already own, for nothing more than an AI subscription. Below: what it does, what it costs, what you need, and every step. If you&apos;d rather not do it alone, we&apos;ll set it up with you.
        </p>
        <div className="acts">
          <a href="#steps" className="btn alt">
            Jump to the steps
          </a>
          <a href="#help" className="btn">
            Get help setting it up
          </a>
        </div>
      </PageHead>

      {/* What it does */}
      <section className="sec">
        <h2><span>What it does for you</span></h2>
        <div className="steps">
          {does.map(([title, body]) => (
            <div key={title} className="card">
              <p className="t">{title}</p>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <p>
          One thing it never does: send an email on its own. It drafts, you read it, you send it.
        </p>
      </section>

      {/* Examples */}
      <section className="sec">
        <h2><span>What it looks like in the chat</span></h2>
        <div className="chat">
          {examples.map(([you, it]) => (
            <div key={you}>
              <div className="you">
                <p>{you}</p>
              </div>
              <div className="it">
                <p>{it}</p>
              </div>
            </div>
          ))}
        </div>
        <p>
          Examples written to show the kind of reply you get. Names and details are made up.
        </p>
      </section>

      {/* Cost */}
      <section className="sec">
        <h2><span>What it costs</span></h2>
        <div className="rows">
          {costs.map(([item, price, note]) => (
            <div key={item} className="row">
              <p className="t">{item}</p>
              <p className="val">{price}</p>
              <p>{note}</p>
            </div>
          ))}
        </div>
        <p>
          No server, no cloud bill, no new app to learn.
        </p>
      </section>

      {/* Telegram vs WhatsApp */}
      <section className="sec">
        <h2><span>Telegram or WhatsApp?</span></h2>
        <div className="two">
          <div className="card">
            <p className="t">Telegram: start here</p>
            <ul className="list">
              <li>Set up in about two minutes with @BotFather</li>
              <li>No public web address needed</li>
              <li>It can message you first, so your 7 AM list arrives by itself</li>
              <li>Free</li>
            </ul>
          </div>
          <div className="card">
            <p className="t">WhatsApp: add it later</p>
            <ul className="list">
              <li>The app you already live in</li>
              <li>Needs a free Meta developer app and Tailscale</li>
              <li>It can only reply within 24 hours of your last message</li>
              <li>Free test number to start</li>
            </ul>
          </div>
        </div>
        <p>
          You can run both at once. They talk to the same AI and the same notes.
        </p>
      </section>

      {/* What you need */}
      <section className="sec">
        <h2><span>What you need</span></h2>
        <ul className="steps">
          {[
            ["An old laptop", "Mac, Windows or Linux, plugged in and online."],
            ["An AI subscription", "We use Claude. Claude Code is the part that does the thinking."],
            ["A Telegram account", "And, if you want it, a WhatsApp number of your own."],
            ["Your Google account", "So drafts land in Google Docs you can open from your phone."],
            ["One afternoon", "More if you add WhatsApp on the same day."],
          ].map(([title, body]) => (
            <li key={title} className="step">
              <span className="n">✓</span>
              <p><span className="b">{title}.</span> {body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Steps */}
      <section id="steps" className="sec">
        <h2><span>How to set it up</span></h2>
        <div className="steps">
          {steps.map(([title, body, link], i) => (
            <div key={title} className="step">
              <span className="n">
                {i + 1}
              </span>
              <div>
                <p className="t">{title}</p>
                <p>{body}</p>
                {link && (
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    {link === WALKTHROUGH ? "Full step-by-step walkthrough →" : `${link.replace("https://", "")} →`}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <p className="t">Want every command and the script?</p>
          <p>
            The complete technical walkthrough, with the script you can copy, the exact Meta settings and the fixes for what usually goes wrong, is here:{" "}
            <a href={WALKTHROUGH} target="_blank" rel="noopener noreferrer">How to run your own AI assistant on WhatsApp for free</a>.
          </p>
        </div>
        <p>
          Steps 1 to 5 are easy for most people. Steps 6 and 7 are the technical part, and that&apos;s where most people ask us for help.
        </p>
      </section>

      {/* Memory */}
      <section className="sec">
        <h2><span>What to put in its memory</span></h2>
        <p>
          This is what turns a chatbot into an employee who knows your business. Start with five plain notes. Short is fine; it gets better as you add to them.
        </p>
        <div className="steps">
          {memory.map(([title, body]) => (
            <div key={title} className="row def">
              <span className="t">{title}</span>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <p>
          Every time it gets something wrong, add one line to the right note. That is how it learns your business.
        </p>
      </section>

      {/* Safety */}
      <section className="sec">
        <h2><span>Ground rules that keep it safe</span></h2>
        <ul className="list">
          <li>It answers only your number. A stranger who finds the bot gets silence.</li>
          <li>It checks every message really came from Telegram or WhatsApp.</li>
          <li>It drafts emails and never sends them. Anything for another person comes to you first.</li>
          <li>It can change only the folder you give it.</li>
          <li>Your tokens and keys sit in private files on the laptop, never in a chat or a shared document.</li>
          <li>Each night it clears the conversation, so every morning starts fresh. Send /new to do it any time.</li>
        </ul>
      </section>

      {/* FAQ */}
      <section className="sec">
        <h2><span>Questions people ask</span></h2>
        <div className="steps">
          {faq.map(([q, a]) => (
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
          On a call, we&apos;ll:
        </p>
        <ul className="list">
          <li>get the AI running on your laptop</li>
          <li>connect your Telegram, and WhatsApp if you want it</li>
          <li>write the first version of its memory with you, from how your business actually works</li>
          <li>set the daily routines and the ground rules</li>
        </ul>
        <p>
          Message either of us and tell us a little about your business.
        </p>
        <HostCards />
      </section>

      <SignOff>Questions at any point, just message us.</SignOff>

    </main>
  );
}
