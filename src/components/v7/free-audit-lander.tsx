/* eslint-disable @next/next/no-img-element -- same plain img markup as the other funnel pages */

import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, PageStructuredData } from "@/components/v7/page-seo";
import { V7Footer } from "@/components/v7/footer";
import { BookFunnel } from "@/components/v2/book-funnel";
import { LanderCall } from "@/components/v7/lander-call";
import { LanderVideo } from "@/components/v7/lander-video";
import { SystemFlow } from "@/components/v7/system-flow";
import { TEAM } from "@/components/v7/team-data";

// The pages our Facebook ads send people to: /free-audit and its variations.
// All of them are kept out of search and the sitemap and have no site menu, so
// the only things to do are book the call or phone us.
//
// The number on the Call button: the "Facebook ads" line in the CRM (Settings,
// Phone), used nowhere else, so a call to it is a call from these pages. Both
// values change together.
export const LANDER_PHONE = { href: "tel:+16028448373", label: "(602) 844-8373" };

const DESCRIPTION = "Pick a time for your free audit call with Rocket Llama Labs. We review your website, your Google profile and how fast your leads get an answer, and you leave with a prioritized fix list.";

export type LanderVariant = {
  /** Page path, for the canonical link and structured data. */
  path: string;
  /** Lead source the CRM records for a booking made on this page. */
  source: string;
  kicker: string;
  headline: string;
  intro: string;
  /** What sits with the calendar: the 62 second overview video, the services diagram, or nothing. */
  media: "video" | "services" | "none";
  /**
   * standard: calendar first, media beside or under it.
   * video-first: the video sits in the banner, above the calendar.
   * call-first: the banner offers Call and Pick a time side by side.
   * short: headline, calendar and Call only, no boxes underneath.
   */
  layout?: "standard" | "video-first" | "call-first" | "short";
  /** Also show the services diagram under the calendar, on a page whose media is the video. */
  map?: boolean;
  /** Show the three people behind the audit under the boxes. */
  team?: boolean;
  /** False on the page the website's own buttons open: the visitor has not filled in an ad form, so the contact step asks for name and company too. */
  known?: boolean;
};

const GENERIC = {
  kicker: "For home service business owners",
  headline: "Book your free audit.",
  intro: "Pick a time below. On the call we go through how your company shows up online and how fast your leads get an answer, and you leave with a prioritized list of what to fix first.",
};

// One entry per page. The three angle pages repeat the headline of the ad that
// links to them, so the visitor lands on the question they just tapped.
export const LANDERS = {
  main: { path: "/free-audit", source: "Facebook ad", media: "video", ...GENERIC },
  noVideo: { path: "/free-audit/no-video", source: "Facebook ad (no video)", media: "none", ...GENERIC },
  missedCalls: {
    path: "/free-audit/missed-calls",
    source: "Facebook ad (missed calls)",
    media: "video",
    kicker: "For Arizona plumbing company owners",
    headline: "How many calls did you miss this week?",
    intro: "A caller who gets voicemail usually tries the next plumber. Pick a time below and we will show you how fast a new call or form reaches a person at your company today, and what to fix first.",
  },
  googleMaps: {
    path: "/free-audit/google-maps",
    source: "Facebook ad (Google Maps)",
    media: "video",
    map: true,
    kicker: "For Arizona plumbing company owners",
    headline: "Are you in the top 3 on Google Maps?",
    intro: "The three companies Google shows first get the first look. Pick a time below and we will show you where you rank on the map, who is ahead of you, and what it takes to move up.",
  },
  unevenCalendar: {
    path: "/free-audit/uneven-calendar",
    source: "Facebook ad (uneven calendar)",
    media: "video",
    map: true,
    kicker: "For Arizona plumbing company owners",
    headline: "Good plumber. Uneven calendar?",
    intro: "Slammed one week and slow the next usually means the leads arrive unevenly, not that the work is bad. Pick a time below and we will show you where your jobs come from online, where the gaps are, and what to fix first.",
  },
  servicesMap: { path: "/free-audit/services-map", source: "Facebook ad (services map)", media: "services", ...GENERIC },
  videoFirst: { path: "/free-audit/video-first", source: "Facebook ad (video first)", media: "video", layout: "video-first", ...GENERIC },
  callFirst: { path: "/free-audit/call-first", source: "Facebook ad (call first)", media: "none", layout: "call-first", ...GENERIC },
  short: { path: "/free-audit/short", source: "Facebook ad (short)", media: "none", layout: "short", ...GENERIC },
  // The page the "Get a free audit" buttons on the website open. Not an ad page: nobody arrives with a lead form filled in.
  website: { path: "/free-audit/start", source: "Rocket Llama Labs website (free audit)", media: "video", known: false, ...GENERIC, kicker: "Free audit" },
  team: { path: "/free-audit/team", source: "Facebook ad (team)", media: "video", team: true, ...GENERIC },
} satisfies Record<string, LanderVariant>;

export function landerMeta(v: LanderVariant): Metadata {
  return pageMeta(v.path, "Book your free audit", DESCRIPTION, { noindex: true });
}

function CallBox() {
  return (
    <div className="lcall">
      <p><b>Rather talk now?</b> Call us and we will set up your audit over the phone.</p>
      <LanderCall href={LANDER_PHONE.href} label={LANDER_PHONE.label} />
    </div>
  );
}

function TeamRow() {
  return (
    <div className="lteam">
      <p className="k">Who you will talk to</p>
      <ul>
        {TEAM.map((p) => (
          <li key={p.slug}><img src={p.photo} alt={p.alt} width={72} height={72} loading="lazy" /><span><b>{p.name}</b>{p.role}</span></li>
        ))}
      </ul>
    </div>
  );
}

export function FreeAuditLander({ variant: v }: { variant: LanderVariant }) {
  const layout = v.layout ?? "standard";
  const sideVideo = v.media === "video" && layout === "standard";
  const heroVideo = v.media === "video" && layout === "video-first";
  return (
    <>
<nav className="nav" aria-label="Main"><div className="wrap in">
  <Link className="wm" href="/" aria-label="Rocket Llama Labs home"><img src="/brand/logo-nav.svg" alt="Rocket Llama Labs" /></Link>
</div></nav>
<main>
<PageStructuredData path={v.path} name="Book your free audit" description={DESCRIPTION} />

<header className={heroVideo ? "fhero lhero-video" : "fhero"} id="top"><div className="wrap in">
  <div className="lhero-copy">
    <p className="kicker">{v.kicker}</p>
    <h1>{v.headline}</h1>
    <p>{v.intro}</p>
    {layout === "call-first" ? (
      <div className="lhero-ctas"><a className="btn" href="#book">Pick a time</a><LanderCall href={LANDER_PHONE.href} label={LANDER_PHONE.label} /></div>
    ) : null}
    <div className="meta"><span><b>30 minutes</b> on Google Meet</span><span><b>Free</b></span><span><b>No obligation</b></span></div>
  </div>
  {heroVideo ? <LanderVideo /> : null}
</div></header>

<section className={sideVideo ? "funnel lander has-video" : "funnel lander"} id="book"><div className="wrap in">
  <div className="qzcol">
    <BookFunnel tz="Arizona time" short source={v.source} known={v.known ?? true} more />
  </div>
  <div className="lside">
    {sideVideo ? (
      <div className="lwatch">
        <p className="k">See how it works in 62 seconds</p>
        <LanderVideo />
      </div>
    ) : null}
    <CallBox />
  </div>
  {v.media === "services" || v.map ? (
    <div className="lmap">
      <p className="k">What we look at, and how it connects</p>
      <h2>Everything points to a website you own. Everything lands in a CRM you own.</h2>
      <SystemFlow />
    </div>
  ) : null}
  {layout === "short" ? null : (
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
        <li><span><b>Answer a few quick questions.</b>One tap each. Optional, and they make the audit sharper.</span></li>
        <li><span><b>Meet on Google Meet.</b>We share the screen and walk through what we found.</span></li>
      </ol>
    </div>
    <div className="abox rule">
      <p className="k">No obligation</p>
      <p><b>The audit is yours either way.</b> You keep the fix list whether or not we ever work together.</p>
    </div>
  </aside>
  )}
  {v.team ? <TeamRow /> : null}
</div></section>
</main>
      <V7Footer note='Version 7, free audit landing' />
    </>
  );
}
