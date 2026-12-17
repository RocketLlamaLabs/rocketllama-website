"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// Pictures and movement for the guide pages: numbers that count up, the chat
// over the llama photo, the "how an assistant picks" flow, four small charts
// and the outlook timeline. Everything is plain HTML, CSS and SVG. Movement
// starts when a block scrolls into view (the "on" class) and is switched off
// in v7.css for visitors who prefer reduced motion. All text is in the server
// render, so search engines and AI assistants read the same page with or
// without scripts.

/** Adds the class "on" the first time the block is in view. */
export function InView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setOn(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`${className ?? ""}${on ? " on" : ""}`}>{children}</div>;
}

/** A number such as "45%", "7x" or "1.2%" that counts up when it comes into view. Anything else is shown as written. */
export function CountUp({ value }: { value: string }) {
  const m = /^(\d+(?:\.\d+)?)(%|x)?$/.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!m || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(m[1]);
    const places = m[1].includes(".") ? m[1].split(".")[1].length : 0;
    const suffix = m[2] ?? "";
    let frame = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(`${(target * eased).toFixed(places)}${suffix}`);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
    // The value never changes for a rendered card.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref} aria-label={value}>{shown}</span>;
}

function Llama({ pose, size, className }: { pose: "desk" | "headset" | "whiteboard"; size: number; className?: string }) {
  // Decorative: the same llama as in the photos, cropped to the head.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`gllama ${className ?? ""}`} src={`/guides/llama-${pose}.webp`} alt="" width={size} height={size} loading="lazy" />;
}

/** The banner photo that sits behind the headline: the llama at the desk. */
export function AiHeroBg() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="gherobg" src="/v7/img/band-llama-1920.webp" srcSet="/v7/img/band-llama-800.webp 800w, /v7/img/band-llama-1280.webp 1280w, /v7/img/band-llama-1920.webp 1920w" sizes="100vw" alt="A man in sunglasses works at a laptop beside a llama in matching sunglasses, in a sunlit office" width={1920} height={1080} fetchPriority="high" />
  );
}

/** A homeowner's question and the assistant's answer, playing on a loop. */
export function AiChat() {
  return (
    <div className="aihero demo">
      <div className="chat" role="img" aria-label="Example: someone asks an AI assistant for the best plumber nearby who can come today, and the assistant recommends one company, citing its reviews and its website">
        <p className="q">Who&rsquo;s the best plumber near me that can come today?<span className="typing" aria-hidden="true"><i /><i /><i /></span></p>
        <div className="ans">
          <p className="aiwho"><Llama pose="desk" size={28} />AI assistant</p>
          <p className="say">I&rsquo;d call this one first:</p>
          <div className="co">
            <p className="n">Your Company Plumbing</p>
            <p className="s"><b>&#9733; 4.9</b> &middot; 212 reviews &middot; open now</p>
            <p className="tags"><span>Same-day service</span><span>Licensed</span><span>Answers 24/7</span></p>
          </div>
          <p className="why">Recent reviews mention fast water heater repairs, and their website lists your city.</p>
        </div>
      </div>
      <div className="side">
        <Llama pose="headset" size={96} className="bob" />
        <h3>This is what your customer sees</h3>
        <p>One question, one answer, one company to call. No list of ten links to compare.</p>
      </div>
    </div>
  );
}

const SOURCES: [string, string, string][] = [
  ["58%", "Your own website", "What you do, where, hours, license"],
  ["27%", "Mentions on other sites", "Local news, associations, suppliers"],
  ["15%", "Directories", "Listings with matching details"],
  ["+", "Your reviews", "What customers wrote, and how recently"],
];

/** How an assistant gets from a question to two or three names. */
export function AiFlow() {
  return (
    <InView className="aiflow">
      <div className="col ask">
        <p className="lab">1. A homeowner asks</p>
        <p className="bubble">&ldquo;Who fixes tankless water heaters in Gilbert?&rdquo;</p>
        <Llama pose="headset" size={120} className="bob" />
      </div>
      <div className="arrow" aria-hidden="true"><i /><i /><i /></div>
      <div className="col read">
        <p className="lab">2. The assistant reads</p>
        <ul>{SOURCES.map(([v, h, p]) => <li key={h}><b>{v}</b><span><strong>{h}</strong>{p}</span></li>)}</ul>
      </div>
      <div className="arrow" aria-hidden="true"><i /><i /><i /></div>
      <div className="col names">
        <p className="lab">3. It names two or three</p>
        <ol>
          <li className="you"><span>You</span>Clear pages, recent reviews, same details everywhere</li>
          <li><span>Company B</span></li>
          <li><span>Company C</span></li>
        </ol>
        <p className="rest">Everyone else is not mentioned.</p>
      </div>
    </InView>
  );
}

/** Four small charts of the headline numbers. Each repeats a statistic that is sourced in the cards below. */
export function AiCharts() {
  const dots = Array.from({ length: 250 }, (_, i) => i);
  const lit = new Set([37, 118, 201]); // 3 of 250 is 1.2%
  return (
    <InView className="aicharts">
      <figure className="chart bars">
        <div className="plot">
          <div className="bar a" style={{ ["--h" as string]: "13%" }}><b>6%</b></div>
          <div className="bar b" style={{ ["--h" as string]: "100%" }}><b>45%</b></div>
        </div>
        <div className="axis"><span>A year earlier</span><span>2026</span></div>
        <figcaption>Consumers using AI tools for local business recommendations</figcaption>
      </figure>
      <figure className="chart dotmap">
        <div className="dotgrid" aria-hidden="true">{dots.map((i) => <i key={i} className={lit.has(i) ? "lit" : undefined} />)}</div>
        <figcaption><b>1.2%</b> of local business locations are recommended by ChatGPT: 3 dots in 250</figcaption>
      </figure>
      <figure className="chart donut">
        <svg viewBox="0 0 120 120" role="img" aria-label="58% business websites, 27% mentions on other sites, 15% directories">
          <circle cx="60" cy="60" r="44" className="t" />
          <circle cx="60" cy="60" r="44" className="s1" pathLength={100} strokeDasharray="58 42" strokeDashoffset="0" />
          <circle cx="60" cy="60" r="44" className="s2" pathLength={100} strokeDasharray="27 73" strokeDashoffset="-58" />
          <circle cx="60" cy="60" r="44" className="s3" pathLength={100} strokeDasharray="15 85" strokeDashoffset="-85" />
          <text x="60" y="58" textAnchor="middle" className="big">58%</text>
          <text x="60" y="74" textAnchor="middle" className="small">websites</text>
        </svg>
        <ul className="key"><li className="k1">Business websites 58%</li><li className="k2">Mentions elsewhere 27%</li><li className="k3">Directories 15%</li></ul>
        <figcaption>Where ChatGPT&rsquo;s local sources come from</figcaption>
      </figure>
      <figure className="chart hbars">
        <div className="row"><span>No AI summary</span><div className="track"><div className="fill" style={{ ["--w" as string]: "100%" }} /></div><b>15%</b></div>
        <div className="row"><span>With AI summary</span><div className="track"><div className="fill hot" style={{ ["--w" as string]: "53%" }} /></div><b>8%</b></div>
        <figcaption>Google visits that end in a click on a normal result</figcaption>
      </figure>
    </InView>
  );
}

/** A full-width photo of the llama with a line over the empty part of the picture. */
export function LlamaPhotoBand({ scene, heading, line }: { scene: "headset" | "whiteboard"; heading: string; line: string }) {
  const stem = scene === "headset" ? "band-llama-call" : "evolve-llama";
  const alt = scene === "headset"
    ? "A llama in sunglasses and a headset takes a call at a desk beside a man holding a coffee mug"
    : "A llama in sunglasses watches a man draw a rocket and a flowchart on a whiteboard";
  return (
    <div className={`gband ${scene}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/v7/img/${stem}-1280.webp`} alt={alt} loading="lazy" width={1280} height={scene === "headset" ? 720 : 960} />
      <div className="wrap"><div className="txt"><h2>{heading}</h2><p>{line}</p></div></div>
    </div>
  );
}

const STAGES: [string, string, string, "desk" | "headset" | "whiteboard"][] = [
  ["Yesterday", "Ten blue links", "The homeowner searched, opened a few websites and picked one. Ranking first was the prize.", "whiteboard"],
  ["Today", "An answer with names", "The assistant reads the web and names two or three companies. Being in the answer is the prize.", "desk"],
  ["Next", "The assistant books it", "The assistant checks who is available and books the visit. A phone that is always answered and online booking are the prize.", "headset"],
];

/** Yesterday, today, next: how finding a contractor is changing. */
export function AiTimeline() {
  return (
    <InView className="aitime">
      {STAGES.map(([when, h, p, pose]) => (
        <div className="stage" key={when}>
          <Llama pose={pose} size={84} />
          <p className="when">{when}</p>
          <h3>{h}</h3>
          <p>{p}</p>
        </div>
      ))}
    </InView>
  );
}
