import { PageHead, SignOff } from "@/look/ui";
import Link from "next/link";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Show your work");

// Pre-yes guest page: sent to prospective guests during outreach, before
// anything is confirmed. Once a guest says yes, they get /steps.
// Job: sell the double payoff (people benefit from your learnings, your
// brand grows) and show the distribution machine. Showcase: Sharath's
// Airbnb episode, the best-prepared walkthrough so far.

export default function ShowYourWork() {
  return (
    <main className="page">

      <PageHead page="show-your-work" kicker="For future guests" title={<>Show your work</>}>
        <p>
          You built something with AI that actually works. Right now, someone is doing that same job the slow way
          because nobody has shown them better.
        </p>
        <p>
          This show closes that gap. You spend thirty minutes showing what you already know. They walk away with a
          workflow they can use the same week. Your name goes on the best explanation of it on the internet.
        </p>
      </PageHead>

      <div className="secs">

        {/* Who's watching */}
        <section className="sec">
          <h2><span>Who&apos;s watching</span></h2>
          <p>
            People who want to put AI to work, not read about it: founders, operators, salespeople, consultants,
            investors. Technical or not. They&apos;re not here for AI commentary; they watch to copy something and use
            it the same week.
          </p>
          <p>
            The audience is deliberately small and exactly right: the kind of people who turn into customers, clients,
            and collaborators, not drive-by viewers.
          </p>
        </section>

        {/* The machine */}
        <section className="sec">
          <h2><span>What your thirty minutes becomes</span></h2>
          <ul className="list">
            {[
              "The full episode on YouTube, Substack, Spotify, and Apple Podcasts",
              "Clips cut from your episode, posted across Shorts, Reels, and TikTok through the week",
              "A share kit in your inbox, ready to post to your own audience",
              "Posts from both hosts tagging you on X and LinkedIn",
              "A permanent, searchable home for the best explanation of your workflow",
            ].map((item) => (
              <li key={item}>
                {item}
              </li>
            ))}
          </ul>
          <p>
            You talk. We do everything else.
          </p>
        </section>

        {/* What it takes */}
        <section className="sec">
          <h2><span>What it takes from you</span></h2>
          <p>
            One short conversation to lock the topic, then under thirty minutes on a recording call. Screen share, walk
            us through it, done. No prep decks, no scripts. If you can demo it to a colleague, you can do this.
          </p>
        </section>

        {/* Showcase */}
        <section className="sec">
          <h2><span>What a great episode looks like</span></h2>
          <p>
            Sharath runs an Airbnb in Goa. He put its bookkeeping in the hands of an AI agent, then came on and walked
            through exactly how. Real workflow, prepared walkthrough, every step on screen. That&apos;s the whole
            formula.
          </p>
          <div className="video">
            <iframe
              src="https://www.youtube.com/embed/2BlVAtzeusE"
              title="How an AI Agent Became My Airbnb Accountant"
              width="100%"
              height="100%"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="small">
            How an AI Agent Became My Airbnb Accountant · also on{" "}
            <a
              href="https://shippingwithai.substack.com/p/how-an-ai-agent-became-my-airbnb"
              target="_blank"
              rel="noopener noreferrer"
             
            >
              Substack
            </a>
          </p>
        </section>

        {/* CTA */}
        <section className="sec">
          <h2><span>Sound like you?</span></h2>
          <p>
            If someone sent you this link, they think your workflow is worth showing. Reply to them and say yes. Curious
            what happens after that? The whole process is four steps.
          </p>
          <Link
            href="/steps"
            className="btn"
          >
            See how it works →
          </Link>
        </section>

        <SignOff>Questions before you decide? Just ask.</SignOff>

      </div>
    </main>
  );
}
