import { SUBSTACK } from "./links";
import Link from "next/link";
import type { ReactNode } from "react";
import { Print } from "./art";
import { ObjArt } from "./objects";
import { artFor, type PageKey } from "./pages";
import { Key, Mark } from "./key";
import { SiteLink } from "./site-link";

const out = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Header() {
  return (
    <header className="top">
      <nav className="w">
        <Link href="/" className="logo"><Mark />Shipping with AI</Link>
        <a href={SUBSTACK} {...out}>Subscribe</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="w">
        <p className="mark">Shipping with AI</p>
        <p>A new workflow every week. Watch it. Use it.</p>
        <p className="lk"><SiteLink name="Substack" href={SUBSTACK} /><SiteLink name="YouTube" href="https://www.youtube.com/@shippingwithai" /></p>
        <p>© MMXXVII Shipping with AI</p>
      </div>
    </footer>
  );
}

// Top of every inner page: one thing printed four times, then the title.
export function PageHead({ page, kicker, title, children }: { page: PageKey; kicker: ReactNode; title: ReactNode; children?: ReactNode }) {
  const { set, words, obj } = artFor(page);
  return (
    <div className="head">
      <div className="strip" aria-hidden="true">
        {set.map((wall, i) => {
          const ink = set[(i + 1) % 4];
          return <div key={wall} style={{ background: `var(--${wall})` }}>{words ? <Key one={words[0]} two={words[1]} ink={ink} /> : obj && <ObjArt name={obj} ink={ink} />}</div>;
        })}
      </div>
      <div className="w headtext">
        <div><p className="kick">{kicker}</p><h1>{title}</h1></div>
        <div className="intro">{children}</div>
      </div>
    </div>
  );
}

// Closes every inner page.
export function SignOff({ children }: { children?: ReactNode }) {
  return (
    <div className="sign">
      <Print who="gautham" ink="d" alt="Gautham" />
      <Print who="rahul" ink="b" alt="Rahul" />
      <div>{children && <p className="say">{children}</p>}<p>Gautham &amp; Rahul</p></div>
    </div>
  );
}

export function HostCards() {
  return (
    <div className="hostcards">
      {[
        { name: "Gautham", who: "gautham" as const, ink: "d" as const, linkedin: "https://www.linkedin.com/in/mindcharting/", x: "https://x.com/MindCharting" },
        { name: "Rahul", who: "rahul" as const, ink: "b" as const, linkedin: "https://www.linkedin.com/in/rahulthayyalamkandy/", x: "https://x.com/rahul0720" },
      ].map((p) => (
        <div key={p.name} className="hostcard">
          <Print who={p.who} ink={p.ink} alt={p.name} />
          <div>
            <p className="t">{p.name}</p>
            <p className="lk"><SiteLink name="LinkedIn" href={p.linkedin} /><SiteLink name="X" href={p.x} /></p>
          </div>
        </div>
      ))}
    </div>
  );
}

const links: [string, [string, string][]][] = [
  ["Audio only", [["Apple Podcasts", "https://podcasts.apple.com/in/podcast/shipping-with-ai/id1896728829"], ["Spotify", "https://open.spotify.com/show/033eT5uCcMCsbVtv2iczAA"]]],
  ["Clips & shorts", [["YouTube Shorts", "https://www.youtube.com/@shippingwithai/shorts"], ["Instagram", "https://www.instagram.com/shippingwithai/"], ["X", "https://x.com/shippingwithai"], ["TikTok", "https://www.tiktok.com/@shippingwithai"]]],
];

// Sign-up box and every place to watch or listen. Homepage only.
export function Listen({ title }: { title: string }) {
  return (
    <section className="listen">
      <div className="w">
        <h2>{title}</h2>
        <div className="listengrid">
          <iframe src={`${SUBSTACK}/embed`} width="100%" height="320" title="Subscribe to Shipping with AI on Substack" loading="lazy" />
          <div>
            <p className="t">Watch &amp; subscribe</p>
            <p className="acts"><SiteLink className="btn" name="Substack" href={SUBSTACK} /><SiteLink className="btn" name="YouTube" href="https://www.youtube.com/@shippingwithai" /></p>
            {links.map(([label, ls]) => (
              <div key={label}><p className="t">{label}</p><p className="lk">{ls.map(([t, u]) => <SiteLink key={t} name={t} href={u} />)}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
