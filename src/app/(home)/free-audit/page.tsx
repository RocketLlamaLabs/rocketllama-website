/* eslint-disable @next/next/no-img-element -- same plain img markup as the other funnel pages */

import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, PageStructuredData } from "@/components/v7/page-seo";
import { V7Footer } from "@/components/v7/footer";
import { BookFunnel } from "@/components/v2/book-funnel";

const DESCRIPTION = "Pick a time for your free audit call with Rocket Llama Labs. We review your website, your Google profile and how fast your leads get an answer, and you leave with a prioritized fix list.";

// The page our ads send people to. Kept out of search and the sitemap, with no
// site menu, so the only thing to do here is book the call.
export const metadata: Metadata = pageMeta("/free-audit", "Book your free audit", DESCRIPTION, { noindex: true });

export default function Page() {
  return (
    <>
<nav className="nav" aria-label="Main"><div className="wrap in">
  <Link className="wm" href="/" aria-label="Rocket Llama Labs home"><img src="/brand/logo-nav.svg" alt="Rocket Llama Labs" /></Link>
</div></nav>
<main>
<PageStructuredData path="/free-audit" name="Book your free audit" description={DESCRIPTION} />

<header className="fhero" id="top"><div className="wrap in">
  <p className="kicker">For home service business owners</p>
  <h1>Book your free audit.</h1>
  <p>Pick a time below. On the call we go through how your company shows up online and how fast your leads get an answer, and you leave with a prioritized list of what to fix first.</p>
  <div className="meta"><span><b>30 minutes</b> on Google Meet</span><span><b>Free</b></span><span><b>No obligation</b></span></div>
</div></header>

<section className="funnel"><div className="wrap in">
  <div className="qzcol">
    <BookFunnel tz="Arizona time" short source="Facebook ad" />
  </div>
  <aside className="aside">
    <div className="abox">
      <p className="k">What we review</p>
      <ul className="checks">
        <li>Your website: speed on a phone, what a search engine and an AI can read, and whether a lead can book</li>
        <li>Your Google Business Profile: completeness, photos, posts, and where you rank on the map</li>
        <li>Your reviews: count, pace and replies, against the top company in your trade</li>
        <li>Your lead response: how long a new call or form takes to reach a person</li>
      </ul>
    </div>
    <div className="abox">
      <p className="k">What you leave with</p>
      <ul className="checks">
        <li>A prioritized fix list, most valuable first</li>
        <li>A look at who is winning your trade in your area, and how</li>
        <li>A straight answer on whether we are a fit</li>
      </ul>
    </div>
    <div className="abox">
      <p className="k">How it works</p>
      <ol className="steps">
        <li><span><b>Pick a time.</b>Two taps, then where to send the confirmation.</span></li>
        <li><span><b>Answer four quick questions.</b>Optional, and they make the audit sharper.</span></li>
        <li><span><b>Meet on Google Meet.</b>We share the screen and walk through what we found.</span></li>
      </ol>
    </div>
    <div className="abox rule">
      <p className="k">No obligation</p>
      <p><b>The audit is yours either way.</b> You keep the fix list whether or not we ever work together.</p>
    </div>
  </aside>
</div></section>
</main>
      <V7Footer note='Version 7, free audit landing' />
    </>
  );
}
