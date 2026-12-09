import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, PricingStructuredData } from "@/components/v7/page-seo";
import { V7Nav } from "@/components/v7/nav";
import { V7Footer } from "@/components/v7/footer";
import { CUSTOM_PLAN, PLANS, PRICING_FACTS, PRICING_FAQ, PRICING_SUMMARY, SERVICE_GROUPS } from "@/components/v7/pricing-data";

const DESCRIPTION = "Rocket Llama Labs pricing for home service companies: monthly fees from $980 to $2,980 by annual revenue, a one-time setup fee, no contract, and every service in the system listed.";

export const metadata: Metadata = pageMeta("/pricing", "Pricing for Home Service Marketing", DESCRIPTION);

// The pricing page: the plans by annual revenue, then every service a plan
// covers. All numbers and service lines come from pricing-data.ts.
export default function Page() {
  return (
    <>
      <V7Nav />
      <main className="svcpage pricing">
        <PricingStructuredData description={DESCRIPTION} />

        <header className="pagehead" id="top"><div className="wrap in">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Pricing</span>
          </nav>
          <h1>One monthly fee for the whole system.</h1>
          <p className="lede">Your plan is set by the size of your company. It covers every service we run, with no contract.</p>
          <div className="ctas"><a className="btn" href="/book">Schedule a call</a></div>
        </div></header>

        <section id="summary" className="isum"><div className="wrap">
          <div className="box">
            <div>
              <p className="kicker">Summary</p>
              <h2>Pricing, in short</h2>
              <p className="answer">{PRICING_SUMMARY}</p>
            </div>
            <ul>{PRICING_FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div></section>

        <section id="plans"><div className="wrap">
          <p className="kicker">Plans</p>
          <h2>Priced by the size of your company.</h2>
          <p className="sub">Find your annual revenue. That sets your monthly fee and your one-time setup fee. Every plan covers the same system and none has a contract.</p>
          <div className="plans">
            {PLANS.map((p) => (
              <div className="card plan" key={p.revenue}>
                <span className="k">Annual revenue</span>
                <h3>{p.revenue}</h3>
                <p className="price">{p.monthly}<span> a month</span></p>
                <dl>
                  <div><dt>One-time setup fee</dt><dd>{p.setup}</dd></div>
                  <div><dt>Contract</dt><dd>None</dd></div>
                  <div><dt>Monthly marketing budget we plan around</dt><dd>{p.budget}</dd></div>
                </dl>
              </div>
            ))}
            <div className="card plan custom">
              <span className="k">{CUSTOM_PLAN.revenue}</span>
              <h3>Custom</h3>
              <p className="price">Quoted<span> after a review</span></p>
              <dl>
                <div><dt>One-time setup fee</dt><dd>{CUSTOM_PLAN.setup}</dd></div>
                <div><dt>Contract</dt><dd>None</dd></div>
              </dl>
              <p className="cta"><a className="btn sm" href="/book">Schedule a call</a></p>
            </div>
          </div>
          <p className="fine">The marketing budget is about 10% of annual revenue. Ad spend is paid to Google and Meta on your card and is not part of the monthly fee.</p>
        </div></section>

        <section id="included" className="feature"><div className="wrap">
          <p className="kicker">What&rsquo;s included</p>
          <h2>Every service, in every plan.</h2>
          <p className="sub">One team runs all of it in your company&rsquo;s name. See <Link href="/services">how the services fit together</Link>.</p>
          <div className="svc">
            {SERVICE_GROUPS.map((g) => (
              <div className="card" key={g.label}>
                <span className="k">{g.label}</span>
                <h3>{g.heading}</h3>
                <ul className="inc">
                  {g.items.map(([name, detail, href]) => (
                    <li key={name}><b>{href ? <Link href={href}>{name}</Link> : name}</b><span>{detail}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div></section>

        <section id="faq"><div className="wrap">
          <p className="kicker">Questions</p>
          <h2>Pricing questions</h2>
          <div className="faq">
            {PRICING_FAQ.map(([q, a]) => <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
        </div></section>

        <section id="next" className="inext"><div className="wrap">
          <h2>See your plan before you pay for anything.</h2>
          <p className="sub">On the first call we review your company and how it shows up online, and write a marketing plan with a number on it. You keep the plan either way.</p>
          <div className="ctas"><a className="btn" href="/book">Schedule a call</a></div>
        </div></section>
      </main>
      <V7Footer note="Version 7, pricing page" />
    </>
  );
}
