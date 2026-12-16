import Link from "next/link";
import { V7Nav } from "@/components/v7/nav";
import { V7Footer } from "@/components/v7/footer";
import { GuideStructuredData } from "@/components/v7/page-seo";
import { AiCharts, AiFlow, AiHeroBg, AiChat, AiTimeline, CountUp, LlamaPhotoBand } from "@/components/v7/guide-visuals";
import { type GuideDetail, GUIDE_AUTHOR, GUIDE_UPDATED_LABEL, GUIDES } from "@/components/v7/guides-data";

// One guide page (/guides/marketing-mistakes, ...). Laid out like the service
// pages (service-page.tsx): summary, the numbers with their sources, the list,
// FAQ, and the other guides. All copy comes from guides-data.ts.
export function GuidePage({ guide }: { guide: GuideDetail }) {
  const sources = [...new Map(guide.stats.map((s) => [s.url, s.source])).entries()];
  const others = GUIDES.filter((g) => g.slug !== guide.slug);
  const ai = guide.visuals === "ai";
  return (
    <>
      <V7Nav />
      <main className={`svcpage guidepage${ai ? " ai" : ""}`}>
        <GuideStructuredData guide={guide} />

        <header className={`pagehead${ai ? " ghero" : ""}`} id="top">{ai && <AiHeroBg />}<div className="wrap in">
          {!ai && (
            <>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Guides</span><span aria-hidden="true">/</span><span aria-current="page">{guide.name}</span>
          </nav>
            </>
          )}
          <h1>{guide.h1}</h1>
          <p className="lede">{guide.lede}</p>
          {!ai && (
            <p className="byline">By <Link href={`/about/${GUIDE_AUTHOR.id}`}>{GUIDE_AUTHOR.name}</Link>, {GUIDE_AUTHOR.role}. Updated {GUIDE_UPDATED_LABEL}.</p>
          )}
          <div className="ctas"><a className="btn" href="/free-audit/start">Get a free audit</a></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {!ai && guide.banner && <img className="gbanner" src={`/guides/${guide.banner.src}`} alt={guide.banner.alt} width={guide.banner.width} height={guide.banner.height} />}
        </div></header>
        {ai && (
          <div className="gbyline"><div className="wrap">
            <p className="byline">By <Link href={`/about/${GUIDE_AUTHOR.id}`}>{GUIDE_AUTHOR.name}</Link>, {GUIDE_AUTHOR.role}. Updated {GUIDE_UPDATED_LABEL}.</p>
            <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Guides</span><span aria-hidden="true">/</span><span aria-current="page">{guide.name}</span>
            </nav>
          </div></div>
        )}

        <section id="summary" className="isum"><div className="wrap">
          <div className="box">
            <div>
              <p className="kicker">The short answer</p>
              <h2>{guide.name}, in short</h2>
              <p className="answer">{guide.summary}</p>
            </div>
            <ul>{guide.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div></section>

        {ai && (
          <section id="how-ai-picks"><div className="wrap">
            <p className="kicker">How it works</p>
            <h2>How an AI assistant picks who to recommend</h2>
            <p className="sub">It does not have a list of favorites. It reads what the web says about you, then names the few companies it can describe with confidence.</p>
            <AiChat />
            <AiFlow />
          </div></section>
        )}

        <section id="numbers" className={ai ? "feature" : undefined}><div className="wrap">
          <p className="kicker">The numbers</p>
          <h2>{guide.statsHeading}</h2>
          {ai && <AiCharts />}
          <div className="gstats">
            {guide.stats.map((s) => (
              <div className="card" key={s.value + s.text}>
                <p className="v"><CountUp value={s.value} /></p>
                <p className="t">{s.text}</p>
                <p className="m">{s.meaning}</p>
                <p className="src">Source: <a href={s.url} target="_blank" rel="noopener">{s.source}</a></p>
              </div>
            ))}
          </div>
        </div></section>

        {ai && <LlamaPhotoBand scene="whiteboard" heading="The llama mapped it out." line="Twelve steps, in the order we would do them." />}

        <section id="list" className={ai ? undefined : "feature"}><div className="wrap">
          <p className="kicker">{guide.itemsKicker}</p>
          <h2>{guide.itemsHeading}</h2>
          <div className="svc">
            {guide.items.map(([k, h, p]) => <div className="card" key={k}><span className="k">{k}</span><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div></section>

        {ai && <LlamaPhotoBand scene="headset" heading="An assistant names two or three companies." line="Be one of them, and be the one that picks up." />}

        {guide.extra?.map((x, i) => (
          <section id={x.id} key={x.id} className={i % 2 ? "feature" : undefined}><div className="wrap">
            <p className="kicker">{x.kicker}</p>
            <h2>{x.heading}</h2>
            {x.sub && <p className="sub">{x.sub}</p>}
            {ai && x.id === "outlook" && <AiTimeline />}
            {x.cards && <div className="grid c3">{x.cards.map(([h, p]) => <div className="card" key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>}
            {x.steps && <ol className="isteps">{x.steps.map(([h, p], n) => <li key={h}><span className="n">{n + 1}</span><h3>{h}</h3><p>{p}</p></li>)}</ol>}
          </div></section>
        ))}

        <section id="faq"><div className="wrap">
          <p className="kicker">Questions</p>
          <h2>{guide.faqHeading}</h2>
          <div className="faq">
            {guide.faq.map(([q, a]) => <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
          </div>
        </div></section>

        <section id="sources" className="feature gsources"><div className="wrap">
          <p className="kicker">Sources</p>
          <h2>Where the numbers come from</h2>
          <ul>{sources.map(([url, name]) => <li key={url}><a href={url} target="_blank" rel="noopener">{name}</a></li>)}</ul>
        </div></section>

        <section id="next" className="inext"><div className="wrap">
          <h2>{guide.cta[0]}</h2>
          <p className="sub">{guide.cta[1]}</p>
          <div className="ctas"><a className="btn" href="/free-audit/start">Get a free audit</a></div>
          <p className="rel">More guides: {others.map((g, i) => <span key={g.slug}>{i > 0 ? ", " : ""}<Link href={`/guides/${g.slug}`}>{g.name}</Link></span>)}, or see <Link href="/services">what we do</Link>.</p>
        </div></section>
      </main>
      <V7Footer note={`Version 7, guide ${guide.slug}`} />
    </>
  );
}
