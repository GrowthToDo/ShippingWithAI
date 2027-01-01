import { PageHead } from "@/look/ui";
import { pageMeta } from "../_og/meta";
import { CopyButton } from "../setup/_guide/copy-button";

export const metadata = pageMeta("Brand guide");

// For thumbnail makers and designers. Files live in public/brand; the scripts that
// draw them are in the SWAI/brand folder on Gautham's Mac.
const colours = [
  ["Pink", "#FF5DA8"], ["Teal", "#19C5C1"], ["Yellow", "#FFD91A"], ["Orange", "#FF7A2F"],
  ["Purple", "#9B7BFF"], ["Green", "#A8E05F"], ["Black", "#15101C"], ["White", "#FFFFFF"],
];

// Wall, key, then the four photo squares: top left, top right, bottom left, bottom right.
const mixes = ["Yellow Pink Teal Green Orange Purple", "Teal Orange Pink Yellow Green Purple", "Pink Yellow Teal Green Orange Purple", "Green Purple Pink Yellow Teal Orange", "Purple Green Pink Yellow Teal Orange", "Orange Teal Pink Yellow Green Purple"].map((m) => m.split(" "));
const hex = (n: string) => colours.find(([c]) => c === n)![1];

const parts = [
  ["The guest, four times", "The same photo in four squares on the left. Black and white, cut out, printed over the colour so the colour shows through. Whole face in every square, looking the same in each."],
  ["The wall", "One flat colour on the right, with nothing on it but the words and the key."],
  ["The words", "Two short lines in black that set up the result. Two to five words in total."],
  ["The key", "The result, printed on a wide keyboard key. A number if the episode has one: 10 min, $3k a month, 75% AI."],
  ["The empty corner", "YouTube puts the video length here. Keep it clear."],
];

const sizes = [
  ["Canvas", "1920 x 1080 px, JPG, under 2 MB"],
  ["Photo squares", "Left 900 px. Each one is 450 wide, 540 high"],
  ["Face", "Hair to chin fills about three quarters of a square"],
  ["Words", "Start 969 px from the left. Stop 66 px from the right edge"],
  ["Word size", "As big as fits that width, up to 225 px. Line height 95%"],
  ["Key", "909 px wide, 345 px high, 50 px under the words"],
  ["Empty corner", "Bottom right, 240 x 130 px"],
];

const Get = ({ file, children }: { file: string; children: string }) => <a href={`/brand/${file}`} download>{children}</a>;

export default function Brand() {
  return (
    <main className="page">

      <PageHead page="brand" kicker="For thumbnail makers and designers" title="Brand guide">
        <p>Everything you need to make something that looks like Shipping with AI: the logo, the colours, the typeface and how we build a thumbnail.</p>
        <p className="acts"><a className="btn" href="/brand/shipping-with-ai-brand.zip" download>Download all the files</a></p>
      </PageHead>

      <div className="secs">

        <section className="sec">
          <h2><span>The look in short</span></h2>
          <p>Shipping with AI is a podcast where real people share their screen and show an AI workflow they use. It&apos;s made for founders and operators who aren&apos;t technical. The idea behind the look: press a key and the work gets done.</p>
          <ul className="list">
            <li>Six bright, flat colours. We use all of them, and none of them is the main one.</li>
            <li>A keyboard key is our symbol.</li>
            <li>Big, heavy black words. Very few of them.</li>
            <li>Guests in black and white, printed over colour.</li>
          </ul>
        </section>

        <section className="sec">
          <h2><span>Logo</span></h2>
          <div className="plates wide">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="plate"><img src="/brand/logo.svg" alt="Logo on white" /></div>
              <p className="lk"><Get file="logo.svg">SVG</Get><Get file="logo.png">PNG</Get></p>
            </div>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="plate dark"><img src="/brand/logo-on-dark.svg" alt="Logo on black" /></div>
              <p className="lk"><Get file="logo-on-dark.svg">SVG</Get><Get file="logo-on-dark.png">PNG</Get></p>
            </div>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="plate sq"><img src="/brand/symbol.svg" alt="The key symbol" /></div>
              <p className="lk"><Get file="symbol.svg">SVG</Get><Get file="symbol.png">PNG</Get></p>
            </div>
          </div>
          <ul className="list">
            <li>Use the key alone where space is tight, like a profile picture or a corner.</li>
            <li>Leave empty space around it, at least a quarter of the key&apos;s width.</li>
            <li>Don&apos;t recolour it, tilt it, stretch it, or add a shadow or glow.</li>
            <li>Write the name as Shipping with AI. The website is shippingwith.ai.</li>
          </ul>
        </section>

        <section className="sec">
          <h2><span>Colours</span></h2>
          <ul className="inks wide">
            {colours.map(([n, h]) => <li key={n}><i style={{ background: h }} /><div><p className="t">{n}</p><code>{h}</code><CopyButton text={h} label="Copy" /></div></li>)}
          </ul>
          <ul className="list">
            <li>Always flat. No gradients, tints, textures or shadows.</li>
            <li>Words on a colour are always black. White words only go on black.</li>
            <li>Put different colours side by side with no gap and no line between them.</li>
            <li>Change the leading colour from one piece to the next, so no single colour becomes ours.</li>
          </ul>
        </section>

        <section className="sec">
          <h2><span>Typeface</span></h2>
          <p className="specimen wide">Watch it. Steal it.</p>
          <p>We use one typeface for everything: <a href="https://fonts.google.com/specimen/Bricolage+Grotesque" target="_blank" rel="noopener noreferrer">Bricolage Grotesque</a>. It&apos;s free on Google Fonts.</p>
          <div className="rows">
            <div className="row def"><p className="t">Headings</p><p>ExtraBold (800), letter spacing -4.5%, line height about 90 to 95%</p></div>
            <div className="row def"><p className="t">Reading text</p><p>Medium (500), normal spacing, line height 145%</p></div>
            <div className="row def"><p className="t">Capitals</p><p>Normal sentences. Never all capitals</p></div>
          </div>
        </section>

        <section className="sec">
          <h2><span>YouTube thumbnails</span></h2>
          <p>Every episode uses the same layout, so people can spot our videos in a busy list. Only the guest, the words and the colours change.</p>
          <div className="anat wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/thumbnail-melody.jpg" width={1280} height={720} alt="Thumbnail for Melody's episode, with its five parts numbered" />
            <span className="keep" />
            {[[23.4, 50], [72, 7], [46.9, 24], [46.9, 68], [83, 94]].map(([x, y], i) => <b key={i} style={{ left: `${x}%`, top: `${y}%` }}>{i + 1}</b>)}
          </div>
          <div className="steps">
            {parts.map(([t, d], i) => <div key={t} className="step"><span className="n">{i + 1}</span><div><p className="t">{t}</p><p>{d}</p></div></div>)}
          </div>
          <p className="acts"><a className="btn" href="/brand/thumbnail-template.svg" download>Download the template</a></p>
          <p>It opens in Figma or Illustrator. Install the typeface first. Delete the grey figures and the dashed box when you&apos;re done.</p>
        </section>

        <section className="sec">
          <h2><span>Thumbnail sizes</span></h2>
          <div className="rows">
            {sizes.map(([t, d]) => <div key={t} className="row def"><p className="t">{t}</p><p>{d}</p></div>)}
          </div>
        </section>

        <section className="sec">
          <h2><span>Thumbnail colours</span></h2>
          <p>Use one of these six mixes. All six colours appear in each. Pick a different one from the last video we published.</p>
          <ul className="mixes wide">
            {mixes.map(([wall, key, ...sq]) => (
              <li key={wall}>
                <svg viewBox="0 0 192 108" aria-hidden="true">
                  <path d="M0 0h192v108H0z" fill={hex(wall)} />
                  {sq.map((c, i) => <path key={c} d={`M${(i % 2) * 45} ${i > 1 ? 54 : 0}h45v54h-45z`} fill={hex(c)} />)}
                  <rect x="97" y="57" width="88" height="32" rx="6" fill={hex(key)} stroke="#15101c" strokeWidth="1.6" />
                  <rect x="100.5" y="58.5" width="81" height="22.5" rx="4" fill="#fff" stroke="#15101c" strokeWidth="1.6" />
                </svg>
                <p><span className="t">{wall} wall</span><br />{key} key</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec">
          <h2><span>Guest photos</span></h2>
          <ul className="list">
            <li>Use the photo we send you. Head and shoulders, face sharp, looking at the camera.</li>
            <li>Cut the background out cleanly, hair included. No leftover edge or halo.</li>
            <li>Make it black and white with strong contrast, then set the layer to Multiply over the colour.</li>
            <li>Keep the guest looking like themselves. Don&apos;t reshape the face, change the expression or use AI to make a new photo of them.</li>
          </ul>
        </section>

        <section className="sec">
          <h2><span>Words on a thumbnail</span></h2>
          <div className="rows">
            <div className="row def"><p className="t">Say</p><p>Sales research in <b className="t">10 min</b></p></div>
            <div className="row def"><p className="t">Not</p><p>How this founder automated his whole sales research process with AI</p></div>
          </div>
          <ul className="list">
            <li>Lead with what the guest got: time saved, money made, work that no longer needs them.</li>
            <li>Only use a number the guest says in the episode. Never round it up.</li>
            <li>Use everyday words. Say AI agent, not bot. Leave out the names of tools most people won&apos;t know.</li>
            <li>Don&apos;t repeat the video title word for word. The two sit next to each other.</li>
          </ul>
        </section>

        <section className="sec">
          <h2><span>Examples</span></h2>
          <div className="shots wide">
            {["sushant", "itamar", "sherry", "arjun", "sharath", "melody"].map((n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={`/brand/thumbnail-${n}.jpg`} width={1280} height={720} alt={`Thumbnail for ${n[0].toUpperCase() + n.slice(1)}'s episode`} loading="lazy" />
            ))}
          </div>
        </section>

        <section className="sec">
          <h2><span>Cover and channel art</span></h2>
          <div className="shots wide">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="shot"><img src="/brand/podcast-cover-small.jpg" width={900} height={900} alt="Podcast cover" loading="lazy" /></div>
              <p className="lk"><Get file="podcast-cover.jpg">Podcast cover, 3000 x 3000</Get></p>
            </div>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="shot"><img src="/brand/youtube-banner-small.jpg" width={900} height={506} alt="YouTube banner" loading="lazy" /></div>
              <p className="lk"><Get file="youtube-banner.jpg">YouTube banner, 2560 x 1440</Get></p>
              <p className="lk"><Get file="channel-picture.png">Profile picture, 1080 x 1080</Get></p>
            </div>
          </div>
        </section>

        <section className="sec">
          <h2><span>Before you send it</span></h2>
          <ul className="list">
            <li>Shrink the thumbnail to 170 px wide. Can you still read every word and recognise the guest?</li>
            <li>Is the bottom right corner empty?</li>
            <li>Is every word black, and in Bricolage Grotesque?</li>
            <li>Are all six colours there, and is the wall different from the last video?</li>
            <li>Are the guest&apos;s photo and the number correct?</li>
          </ul>
          <p>Send us the JPG and the file you made it in, so we can change a word later.</p>
        </section>

      </div>
    </main>
  );
}
