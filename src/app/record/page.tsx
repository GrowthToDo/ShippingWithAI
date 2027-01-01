import { PageHead, SignOff } from "@/look/ui";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Before we hit record");

export default function BeforeWeRecord() {
  return (
    <main className="page">

      <PageHead page="record" kicker="Step 3" title={<>Before we hit record</>}>
        <p>
          A few things to sort before we start. None of them take long, but they make a real difference to how the episode turns out.
        </p>
      </PageHead>

      <div className="secs">

        {/* Checklist */}
        <section className="sec">
          <h2><span>The checklist</span></h2>
          <div className="steps">

            <div className="step">
              <span className="n">1</span>
              <div>
                <p className="t">Use headphones, not speakers</p>
                <p>
                  This is the single most important thing on this list. When you use speakers, your microphone picks up the other person&apos;s voice and it bleeds into your audio track. It ruins the recording and can&apos;t be fixed in editing. Any headphones work, earbuds are fine.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">2</span>
              <div>
                <p className="t">Use a good microphone if you have one</p>
                <p>
                  A dedicated USB or XLR mic makes a noticeable difference to how you sound on the episode. If you have one, use it. If not, the built-in mic on a modern laptop is fine as long as you&apos;re using headphones. On a Mac, go to System Settings &rarr; Sound &rarr; Input and make sure the input volume is turned up. Speak at your normal level and watch the meter. It should be moving clearly.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">3</span>
              <div>
                <p className="t">Use a good camera if you have one</p>
                <p>
                  If you have an external webcam or can use your phone as a camera, it&apos;s worth setting up. Built-in laptop cameras are fine, but a better camera at eye level makes a real difference. Whatever you&apos;re using, make sure it&apos;s in frame and at roughly eye level. Propping your laptop up on a few books already helps.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">4</span>
              <div>
                <p className="t">Sort your lighting</p>
                <p>
                  Your face should be clearly visible and evenly lit. Sit facing a window or a light source, not with it behind you. A bright window behind you means you&apos;ll come out as a silhouette. Move so the light is in front of you.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">5</span>
              <div>
                <p className="t">Test everything before we start</p>
                <p>
                  Join Riverside a few minutes early and check that your mic, camera, and screen share are all working. We want to start recording on time, not spend the first ten minutes troubleshooting. If something looks off, it&apos;s much easier to fix before we&apos;re live.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">6</span>
              <div>
                <p className="t">Turn on Do Not Disturb</p>
                <p>
                  On your laptop, turn on Do Not Disturb before we start. On your phone, put it on silent and face down. Notification sounds and banners mid-recording are distracting and hard to edit around.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">7</span>
              <div>
                <p className="t">Have your workflow open and ready</p>
                <p>
                  Before we start, open everything you&apos;ll need for the walkthrough and close any tabs or apps you won&apos;t be using. A clean screen share is easier to follow.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">8</span>
              <div>
                <p className="t">Keep proprietary data off screen</p>
                <p>
                  Everything you share on screen ends up in the recording, so check it before we go live. If your real workflow has client data, customer details, or anything covered by GDPR or an NDA, swap it out for dummy data or a mock setup before we start. The walkthrough should show how it works, not expose anything you or your clients wouldn&apos;t want public.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">9</span>
              <div>
                <p className="t">Stable internet</p>
                <p>
                  Close anything that might be eating your bandwidth: large downloads, streaming, other video calls running in the background. A wired connection is better than Wi-Fi if you have the option.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">10</span>
              <div>
                <p className="t">Clean background</p>
                <p>
                  You don&apos;t need a studio setup. A plain wall or a tidy space behind you is all it takes. The background shouldn&apos;t pull attention away from you.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">11</span>
              <div>
                <p className="t">Keep water nearby</p>
                <p>
                  Thirty minutes of talking is more than you think. Have a glass of water within reach before we start.
                </p>
              </div>
            </div>

            <div className="step">
              <span className="n">12</span>
              <div>
                <p className="t">Close the door</p>
                <p>
                  Let the people around you know you&apos;re recording for the next thirty minutes. Background noise like a conversation, a door opening, or someone walking in is the kind of thing that&apos;s obvious on a recording even when it barely registers in the room.
                </p>
              </div>
            </div>

          </div>
        </section>

        <SignOff>See you on the other side.</SignOff>

      </div>
    </main>
  );
}
