"use client";

import { Print, type Ink } from "@/look/art";
import { Key } from "@/look/key";
import type { Person } from "@/look/people";
import { useCallback, useEffect, useRef, useState } from "react";

// Fixed 16:9 canvas, scaled to fit the viewport. Arrow keys / space / click
// to move, F for full screen. Covers the site header so the deck is all
// that's on screen while recording.
const W = 1600;
const H = 900;

// Guest wall: Gautham's pick of seven episodes (26 Oct 2026). Listed here
// rather than looked up because Binh and Max are not in data/episodes.ts yet.
const wall: { guest: string; company: string; who: Person }[] = [
  { guest: "Natasha Lee", company: "AI Consultant", who: "natasha" },
  { guest: "Itamar Novick", company: "Recursive Ventures", who: "itamar" },
  { guest: "Bhanu Teja", company: "SiteGPT.ai", who: "bhanu" },
  { guest: "Melody Koh", company: "NextView Ventures", who: "melody" },
  { guest: "Binh Tran", company: "Ascend Vietnam Ventures", who: "binh" },
  { guest: "Tiago Costa Alves", company: "Librarian", who: "tiago" },
  { guest: "Max Del Vita", company: "Symplehost.ai", who: "max" },
];

const display = "font-extrabold tracking-[-0.045em]";

// Screen recorders put the camera bubble bottom-right, so every slide keeps
// the right-hand strip clear. Press C to see the guide circle while rehearsing.
const CAM = 400;
// Literal class so Tailwind generates it (CAM + 60).
const pad = "pl-32 pr-[460px]";

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-[30px] font-extrabold  text-[#15101c] mb-10">{children}</p>;
}

const slides: React.ReactNode[] = [
  // 1. Title
  <div key="title" className={`w-full h-full flex flex-col items-start justify-center text-left ${pad}`} style={{ background: "var(--c)" }}>
    <div className="flex gap-0 mb-12">{([["Sales", "demo", "a", "c"], ["Daily", "brief", "b", "d"], ["AI", "intern", "e", "f"]] as const).map(([o, t, wall, l]) => <div key={o} className="w-[190px] p-5" style={{ background: `var(--${wall})` }}><Key one={o} two={t} ink={l} /></div>)}</div>
    <h1 className={`${display} text-[84px] leading-[1.05] max-w-[1300px] [text-wrap:balance]`}>
      Real AI workflows, shown on screen by the people who built them.
    </h1>
    <p className="text-[30px]  mt-10">Shipping with AI · Every episode is a workflow you can <span className="italic">steal.</span></p>
  </div>,

  // 2. What the show is
  <div key="show" className={`w-full h-full flex flex-col justify-center ${pad}`} style={{ background: "var(--b)" }}>
    <Kicker>The show</Kicker>
    <h2 className={`${display} text-[72px] leading-[1.08] text-[#15101c] max-w-[1300px]`}>
      Start to finish, every step visible. No theory, no commentary.
    </h2>
    <p className="text-[32px] text-[#15101c] mt-10 max-w-[1100px] leading-[1.5]">
      A builder shares their screen and walks through the workflow the way they run it every day. The viewer leaves with something to use that week.
    </p>
  </div>,

  // 3. Guest wall
  <div key="guests" className={`w-full h-full flex flex-col justify-center ${pad}`} style={{ background: "#fff" }}>
    <Kicker>Who has come on</Kicker>
    <div className="grid grid-cols-4 gap-x-0 gap-y-3 w-[880px]">
      {wall.map((ep, i) => (
        <div key={ep.who}>
          <div className="[&_.ink]:!aspect-square [&_.ink]:!flex [&_.ink]:!items-end [&_.ink]:overflow-hidden [&_img]:!w-full [&_img]:!h-[92%] [&_img]:!object-cover [&_img]:!object-top"><Print who={ep.who} ink={"abcdefa"[i] as Ink} /></div>
          <div className="px-4 py-3">
            <p className={`${display} text-[19px] text-[#15101c] leading-snug`}>{ep.guest}</p>
            <p className="text-[15px] text-[#15101c] mt-0.5">{ep.company}</p>
          </div>
        </div>
      ))}
      <div className="flex items-center px-4">
        <p className={`${display} text-[22px] text-[#15101c] leading-snug`}>and more at shippingwith.ai</p>
      </div>
    </div>
  </div>,

  // 4. Who watches
  <div key="audience" className={`w-full h-full flex flex-col justify-center ${pad}`} style={{ background: "var(--a)" }}>
    <Kicker>Who is watching</Kicker>
    <h2 className={`${display} text-[72px] leading-[1.08] text-[#15101c] max-w-[1300px]`}>
      People who want to put AI to work, not read about it.
    </h2>
    <p className="text-[32px] text-[#15101c] mt-10 max-w-[1000px] leading-[1.5]">
      Founders, operators, salespeople, consultants, investors. Technical or not. They watch to copy something
      and use it the same week.
    </p>
  </div>,

  // 5. What your thirty minutes becomes
  <div key="machine" className={`w-full h-full flex flex-col justify-center ${pad}`} style={{ background: "#fff" }}>
    <Kicker>What your thirty minutes becomes</Kicker>
    <h2 className={`${display} text-[60px] leading-[1.08] text-[#15101c] max-w-[1000px] mb-10`}>
      The best explanation of how you work, with your name on it.
    </h2>
    <ul className="space-y-4">
      {[
        "Full episode on YouTube, Substack, Spotify and Apple",
        "Six to eight clips, cut and posted through the week",
        "A share kit in your inbox, plus posts from both hosts tagging you",
        "Yours to use anywhere: your site, your audience, the next person who asks how you do that",
      ].map((item) => (
        <li key={item} className="flex items-start gap-5 text-[27px] text-[#15101c] leading-snug">
          <span className="mt-[13px] w-4 h-4 bg-[#ff5da8] shrink-0" />
          {item}
        </li>
      ))}
    </ul>
    <p className={`${display} text-[36px] text-[#15101c] mt-10`}>You talk. We do everything else.</p>
  </div>,

  // 6. What it takes
  <div key="takes" className={`w-full h-full flex flex-col justify-center ${pad}`} style={{ background: "#fff" }}>
    <Kicker>What it takes from you</Kicker>
    <div className="grid grid-cols-3">
      {[
        ["01", "One short call", "Fifteen minutes to lock the topic and check it is a fit, both ways."],
        ["02", "Under thirty minutes recording", "Screen share and walk us through it, the way you would for a colleague."],
        ["03", "That is it", "No prep deck, no script. We edit, publish, cut the clips and send you the kit."],
      ].map(([n, h, p]) => (
        <div key={n} className="p-8" style={{ background: { "01": "var(--a)", "02": "var(--b)", "03": "var(--c)" }[n] }}>
          <p className="text-[40px] font-bold text-[#15101c] tabular-nums leading-none mb-5">{n}</p>
          <p className={`${display} text-[28px] text-[#15101c] leading-tight mb-3`}>{h}</p>
          <p className="text-[21px] text-[#15101c] leading-[1.5]">{p}</p>
        </div>
      ))}
    </div>
  </div>,

  // 7. The ask
  <div key="ask" className={`w-full h-full flex flex-col items-start justify-center text-left ${pad}`} style={{ background: "var(--c)" }}>
    <h2 className={`${display} text-[84px] leading-[1.08] max-w-[1200px] [text-wrap:balance]`}>
      Fifteen minutes to see if it is a fit?
    </h2>
    <p className="text-[32px]  mt-12 max-w-[1000px] leading-[1.5]">
      Reply with a day that works. Everything about the show is at{" "}
      <span className={`${display}  text-[44px] block mt-3`}>shippingwith.ai/show-your-work</span>
    </p>
    <div className="flex items-center gap-6 mt-14">
      <div className="flex w-[260px] [&>*]:flex-1"><Print who="gautham" ink="d" alt="Gautham" /><Print who="rahul" ink="b" alt="Rahul" /></div>
      <p className="text-[30px] font-extrabold">Gautham &amp; Rahul</p>
    </div>
  </div>,
];

export default function Deck() {
  const [i, setI] = useState(0);
  const [scale, setScale] = useState(1);
  const [guide, setGuide] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = slides.length;

  const go = useCallback((d: number) => setI((c) => Math.min(n - 1, Math.max(0, c + d))), [n]);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener("resize", fit);
    // #3 opens slide 3, so a slide can be linked to directly.
    const fromHash = parseInt(window.location.hash.slice(1), 10);
    if (fromHash >= 1 && fromHash <= n) setI(fromHash - 1);
    // ?guide shows the camera circle from the first paint, for screenshots.
    if (window.location.search.includes("guide")) setGuide(true);
    return () => window.removeEventListener("resize", fit);
  }, [n]);

  useEffect(() => {
    window.history.replaceState(null, "", `#${i + 1}`);
  }, [i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go(1); }
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go(-1); }
      else if (e.key === "Home") setI(0);
      else if (e.key === "End") setI(n - 1);
      else if (e.key.toLowerCase() === "c") setGuide((g) => !g);
      else if (e.key.toLowerCase() === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else root.current?.requestFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, n]);

  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    go(e.clientX < window.innerWidth / 2 ? -1 : 1);
  };

  return (
    <div ref={root} onClick={onClick} className="fixed inset-0 z-[60] bg-[#15101c] select-none cursor-pointer overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 bg-white overflow-hidden"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {slides[i]}
        {guide && (
          <div
            className="absolute rounded-full border-4 border-dashed border-black/50 bg-black/15 flex items-center justify-center text-black/60 text-[30px] font-extrabold"
            style={{ width: CAM, height: CAM, right: 40, bottom: 40 }}
          >
            camera
          </div>
        )}
      </div>
    </div>
  );
}
