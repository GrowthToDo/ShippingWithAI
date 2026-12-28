import { SUBSTACK } from "./links";
import { Print } from "./art";

const out = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Header() {
  return (
    <header className="top">
      <nav className="w">
        <a href="#">Shipping with AI</a>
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
        <p className="lk"><a href={SUBSTACK} {...out}>Substack</a><a href="https://www.youtube.com/@shippingwithai" {...out}>YouTube</a></p>
        <p>© MMXXVI Shipping with AI</p>
      </div>
    </footer>
  );
}

export function HostCards() {
  return (
    <div className="hostcards">
      {[
        { name: "Gautham", who: "gautham" as const, ink: "d", linkedin: "https://www.linkedin.com/in/mindcharting/", x: "https://x.com/MindCharting" },
        { name: "Rahul", who: "rahul" as const, ink: "b", linkedin: "https://www.linkedin.com/in/rahulthayyalamkandy/", x: "https://x.com/rahul0720" },
      ].map((p) => (
        <div key={p.name} className="hostcard">
          <Print who={p.who} ink={p.ink} alt={p.name} />
          <div>
            <p className="t">{p.name}</p>
            <p className="lk"><a href={p.linkedin} {...out}>LinkedIn</a><a href={p.x} {...out}>X</a></p>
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
            <p className="acts"><a className="btn" href={SUBSTACK} {...out}>Substack</a><a className="btn" href="https://www.youtube.com/@shippingwithai" {...out}>YouTube</a></p>
            {links.map(([label, ls]) => (
              <div key={label}><p className="t">{label}</p><p className="lk">{ls.map(([t, u]) => <a key={t} href={u} {...out}>{t}</a>)}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
