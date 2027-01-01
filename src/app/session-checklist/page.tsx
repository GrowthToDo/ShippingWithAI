import { PageHead, SignOff } from "@/look/ui";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Session checklist");

export default function SessionChecklist() {
  return (
    <main className="page">

      <PageHead page="session-checklist" kicker={<>While We&apos;re Recording</>} title={<>Session checklist</>}>
        <p>
          A few things to keep an eye on once we&apos;re live, since we&apos;re all in the same Riverside room together.
        </p>
      </PageHead>

      <div className="secs">

        {/* Double-check section */}
        <section className="sec">
          <h2><span>Quick double-check before we roll</span></h2>
          <p>
            The guest already went through <a href="/record">the pre-recording checklist</a>, but a few of those items aren&apos;t visible on camera, so it&apos;s worth a quick spoken confirmation the moment we&apos;re live.
          </p>
          <div className="steps">

            <div className="step">
              <span className="n">1</span>
              <div>
                <p className="t">Phone on silent</p>
                <p>
                  Ask: is your phone on silent and face down? A buzz or a notification banner mid-recording is obvious on playback even when it barely registers live.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">2</span>
              <div>
                <p className="t">Door closed, people around them know</p>
                <p>
                  Ask: is the door closed, and do the people around them know they&apos;re recording for the next thirty minutes? Someone walking in or a conversation in the background is hard to edit around.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">3</span>
              <div>
                <p className="t">Headphones, not speakers</p>
                <p>
                  Confirm they&apos;re on headphones. If they&apos;re on speakers, the audio bleeds across mics and it can&apos;t be fixed in editing, so catch it before we&apos;re rolling for real.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">4</span>
              <div>
                <p className="t">Proprietary data swapped out</p>
                <p>
                  Ask: is there anything on screen they need to swap for dummy data before we start, client details, customer data, anything under an NDA? Easier to catch now than after it&apos;s in the recording.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">5</span>
              <div>
                <p className="t">Notification apps closed</p>
                <p>
                  Ask: is WhatsApp, Slack, or anything else that pings closed or muted on the laptop? Even on headphones, a message sound lands mid-sentence and pulls you out of the flow. Quitting those apps for thirty minutes keeps the recording, and your head, clean.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">6</span>
              <div>
                <p className="t">Close the windows you don&apos;t need</p>
                <p>
                  Ask: are there extra windows and tabs open beyond what the demo needs? A screen share with twenty windows behind it looks messy on playback, and there&apos;s always a risk something personal ends up on camera. Close everything except what we&apos;re going to show.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">7</span>
              <div>
                <p className="t">Water within reach</p>
                <p>
                  Thirty minutes of talking is more than people expect. A quick check that they have water nearby saves an awkward pause later.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* How we'll start */}
        <section className="sec">
          <h2><span>How we&apos;ll start</span></h2>
          <div className="step">
            <span className="n">1</span>
            <div>
              <p className="t">3, 2, 1, and straight into the first question</p>
              <p>
                There&apos;s no intro and no hi-and-welcome on the recording. We&apos;ll say the recording is starting, count 3, 2, 1, and ask the first question directly. The episode intro gets made afterwards: we take the transcript, write an intro script from it, and one of us records it separately. So don&apos;t wait for a warm-up, the first thing you say is already the episode.
              </p>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <section className="sec">
          <h2><span>While we&apos;re recording</span></h2>
          <div className="steps">

            <div className="step">
              <span className="n">1</span>
              <div>
                <p className="t">Keep your framing tight</p>
                <p>
                  Since it&apos;s three of us on screen at once, try not to leave too much space above your head. Frame yourself the way you would for a normal video call, eyes roughly in the upper third of the frame, not centered with a lot of headroom.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">2</span>
              <div>
                <p className="t">Close Riverside&apos;s floating window when you screen share</p>
                <p>
                  When you start sharing your screen, Riverside pops up a small floating window with everyone&apos;s cameras on top of whatever you&apos;re sharing. Close or minimize it once you&apos;re sharing, so the recording captures your screen cleanly.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">3</span>
              <div>
                <p className="t">Show it, don&apos;t just describe it</p>
                <p>
                  If you&apos;re talking about a step in your workflow, put it on screen. The show-and-tell is what makes an episode useful, so whatever you&apos;re describing, make sure it&apos;s actually visible.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* When we're done */}
        <section className="sec">
          <h2><span>When we&apos;re done</span></h2>
          <div className="step">
            <span className="n">1</span>
            <div>
              <p className="t">Don&apos;t exit Riverside right away</p>
              <p>
                Riverside records locally on your machine and uploads the files in the background. When we wrap, keep the tab open until it says the upload is complete. Closing it early can lose the high-quality local recording, and that&apos;s the one we edit from.
              </p>
            </div>
          </div>
          <p className="small">This list is still growing. More items to come.</p>
        </section>

        <SignOff>None of this is strict. Just things that make the edit easier.</SignOff>

      </div>
    </main>
  );
}
