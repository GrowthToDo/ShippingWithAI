"use client";

import { useEffect, useRef, useState } from "react";
import { episodes } from "@/data/episodes";

const INK = "#101314", P = "#F1EDE2";
const inks: [string, string][] = [["#F5B700", INK], [P, INK], ["#FF4B1F", INK], [INK, P]];

// Look 8's opening: a wheel of real workflows. Each word is an episode:
// video id, then the job in one word (4 to 6 letters). Keep it at ten words:
// they go round twice, so only one of each is ever in view.
const jobs: [string, string][] = [
  ["NnatCI_rREA", "DEMOS"],
  ["AhQVNA_9MRE", "INBOX"],
  ["2BlVAtzeusE", "BOOKS"],
  ["WZW7n37quOI", "POSTS"],
  ["CfskZEj14uQ", "CHATS"],
  ["jTe5Eeh9I3E", "PITCH"],
  ["C5TrZsZVqH8", "STAFF"],
  ["tlbIptJtw5I", "LEADS"],
  ["7f2Ee8_PwZs", "INTERN"],
  ["-GxELVga1wE", "DRAFTS"],
];
const N = jobs.length;
const STEP = 360 / (N * 2);
const SPIN = 1700; // ms, same as the transition in look.css
const CX = 84, CY = 330, NEAR = 142, FAR = 800;
const EDGE = +(2600 * Math.tan(((STEP / 2 + 0.05) * Math.PI) / 180)).toFixed(1);

function Beam({ i }: { i: number }) {
  const word = jobs[i % N][1];
  const [fill, ink] = inks[i % inks.length];
  const q = Math.pow(FAR / NEAR, 1 / word.length);
  return (
    <>
      <path d={`M0 0L2600 ${-EDGE}V${EDGE}Z`} fill={fill} />
      <g className="word">
        {[...word].map((c, n) => {
          const r = NEAR * Math.pow(q, n), w = r * (q - 1), mid = r + w / 2, size = mid * 0.325;
          return <text key={n} transform={`translate(${mid.toFixed(1)} ${(size * 0.353).toFixed(1)}) scale(${(w / (size * 0.84)).toFixed(3)} 1)`} textAnchor="middle" fontSize={size.toFixed(1)} fill={ink}>{c}</text>;
        })}
      </g>
    </>
  );
}

export function Wheel({ children }: { children: React.ReactNode }) {
  const [turn, setTurn] = useState(0);
  const [landed, setLanded] = useState(0);
  const busy = useRef(false);

  const go = (steps: number) => {
    if (busy.current || !steps) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = turn + steps;
    busy.current = true;
    setTurn(next);
    setTimeout(() => { setLanded(next); busy.current = false; }, still ? 0 : SPIN);
  };
  // Never lands on the word it is already on: 11 to 19 notches.
  const spin = () => go(N + 1 + Math.floor(Math.random() * (N - 1)));

  // One spin on arrival, then it rests until someone spins it.
  useEffect(() => {
    const t = setTimeout(spin, 600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const at = ((landed % (N * 2)) + N * 2) % (N * 2);
  const e = episodes.find((x) => x.youtubeId === jobs[at % N][0])!;
  const moving = turn !== landed;

  return (
    <div className="hero">
      <div className="pitch">{children}</div>
      <svg className="mega wheel" viewBox="0 0 900 660" aria-hidden="true">
        <clipPath id="right"><rect x={CX} y="-2600" width="5000" height="6000" /></clipPath>
        <g clipPath="url(#right)">
          <g transform={`translate(${CX} ${CY})`}>
            <g className="turn" style={{ transform: `rotate(${-turn * STEP}deg)` }}>
              {Array.from({ length: N * 2 }, (_, i) => {
                // clicking a beam turns it to the front the short way round
                const away = ((i - turn) % (N * 2) + N * 3) % (N * 2) - N;
                return <g key={i} transform={`rotate(${i * STEP})`} className={!moving && i === at ? "on" : undefined} onClick={() => go(away)}><Beam i={i} /></g>;
              })}
            </g>
          </g>
        </g>
        <g className="play" onClick={spin}>
          <circle cx={CX} cy={CY} r="80" fill={INK} stroke={P} strokeWidth="7" />
          <path d={`M${CX - 23} ${CY - 40}v80l66-40z`} fill={P} />
        </g>
      </svg>
      <div className={`now${moving ? " moving" : ""}`}>
        <p className="t">{e.title}<small>{e.guest}, {e.company}</small></p>
        <div className="acts">
          <a className="btn" href={e.substackUrl} target="_blank" rel="noopener noreferrer">Steal this one</a>
          <button type="button" className="btn spin" onClick={spin}>Spin again</button>
        </div>
      </div>
    </div>
  );
}
