import Link from "next/link";
import { V7Nav } from "@/components/v7/nav";
import { V7Footer } from "@/components/v7/footer";
import { GuideStructuredData } from "@/components/v7/page-seo";
import { AiCharts, AiFlow, AiHeroBg, AiChat, AiTimeline, CountUp, LlamaPhotoBand } from "@/components/v7/guide-visuals";
import { type GuideDetail, GUIDE_AUTHOR, GUIDE_UPDATED_LABEL } from "@/components/v7/guides-data";
import { BlogBar, CoverImg, PostCard } from "@/components/v7/blog";
import { PostGraphics, StatPicture } from "@/components/v7/post-visuals";
import { POST_ITEM_EXTRAS, POST_PROSE, type PostProse, splitFix } from "@/components/v7/post-extras";
import { MissedCallCalculator, SelfCheck } from "@/components/v7/post-tools";
import { BLOG_POST_BY_SLUG, relatedPosts } from "@/components/v7/blog-data";
import { TEAM } from "@/components/v7/team-data";

// One blog post (/blog/marketing-mistakes, ...). Laid out like the service
// pages (service-page.tsx): the blog bar, a photo banner, the author line and
// breadcrumb under it, then summary, the numbers with their sources, the list,
// FAQ, and more posts. Copy comes from guides-data.ts; category, date and
// banner photo from blog-data.ts.
export function GuidePage({ guide }: { guide: GuideDetail }) {
  const sources = [...new Map(guide.stats.map((s) => [s.url, s.source])).entries()];
  const ai = guide.visuals === "ai";
  const post = BLOG_POST_BY_SLUG[guide.slug];
  const related = relatedPosts(guide.slug);
  const author = TEAM.find((t) => t.slug === GUIDE_AUTHOR.id);
  // Posts with "check yours" notes read as an article: one column, the fix
  // in its own box, then the tools. Their number cards are left out because
  // the graphic and the text already carry those numbers.
  const extras = POST_ITEM_EXTRAS[guide.slug];
  const article = !ai && !!extras && guide.items.every(([, , copy]) => splitFix(copy));
  const prose = ai ? undefined : POST_PROSE[guide.slug];
  const toc: [string, string][] = [
    ["summary", "The short answer"],
    ...(prose ? [["why", prose.opening.kicker] as [string, string]] : []),
    ...(ai ? [["how-ai-picks", "How it works"] as [string, string]] : []),
    ["numbers", "The numbers"],
    ["list", guide.itemsKicker],
    ...(guide.extra ?? []).map((x) => [x.id, x.kicker] as [string, string]),
    ...(article ? [["tools", "Work it out"] as [string, string]] : []),
    ["faq", "Questions"],
    ["sources", "Sources"],
  ];
  return (
    <>
      <V7Nav />
      <main className={`svcpage guidepage${ai ? " ai" : ""}`}>
        <GuideStructuredData guide={guide} />

        <header className="pagehead ghero" id="top">{!post ? <AiHeroBg /> : <CoverImg cover={post.cover} className="gherobg" sizes="100vw" eager />}<div className="wrap in">
          {post && <p className="bchip"><Link href={`/blog/category/${post.category}`}>{post.categoryName}</Link></p>}
          <h1>{guide.h1}</h1>
          <p className="lede">{guide.lede}</p>
          <div className="ctas"><a className="btn" href="/free-audit/start">Get a free audit</a></div>
        </div></header>
        <BlogBar active="" />
        <div className="gbyline"><div className="wrap">
          <p className="byline">By <Link href={`/about/${GUIDE_AUTHOR.id}`}>{GUIDE_AUTHOR.name}</Link>, {GUIDE_AUTHOR.role}. Updated {GUIDE_UPDATED_LABEL}.{post && <span className="bread"> {post.minutes} min read.</span>}</p>
        </div></div>
        <nav className="btoc" aria-label="On this page"><div className="wrap">
          <span>On this page</span>
          {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div></nav>
        <div className="gcrumbs"><div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link><span aria-hidden="true">/</span>{post && <><Link href={`/blog/category/${post.category}`}>{post.categoryName}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{guide.name}</span>
          </nav>
        </div></div>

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

        {prose && <Prose id="why" prose={prose.opening} />}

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
          {!ai && <PostGraphics slug={guide.slug} />}
          {!article && <div className="gstats">
            {guide.stats.map((s) => (
              <div className="card" key={s.value + s.text}>
                <p className="v"><CountUp value={s.value} /></p>
                {!ai && <StatPicture stat={s} />}
                <p className="t">{s.text}</p>
                <p className="m">{s.meaning}</p>
                <p className="src">Source: <a href={s.url} target="_blank" rel="noopener">{s.source}</a></p>
              </div>
            ))}
          </div>}
        </div></section>

        {ai && <LlamaPhotoBand scene="whiteboard" heading="The llama mapped it out." line="Twelve steps, in the order we would do them." />}

        <section id="list" className={ai ? undefined : "feature"}><div className="wrap">
          <p className="kicker">{guide.itemsKicker}</p>
          <h2>{guide.itemsHeading}</h2>
          {article ? (
            <ol className="pa-list">
              {guide.items.map(([k, h, p], i) => {
                const [problem, fix] = splitFix(p) ?? [p, ""];
                const x = extras[i];
                return (
                  <li className="pa-item" key={k} id={`item-${i + 1}`}>
                    <span className="pa-n" aria-hidden="true">{i + 1}</span>
                    <div>
                      <h3>{h}</h3>
                      <p>{problem}</p>
                      <div className="pa-fix"><strong>The fix</strong><p>{fix}</p></div>
                      {x && <p className="pa-check"><strong>Check yours in two minutes.</strong> {x.check}</p>}
                      {x && <p className="pa-more"><Link href={x.href}>{x.link} <span aria-hidden="true">→</span></Link></p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className="svc">
              {guide.items.map(([k, h, p]) => <div className="card" key={k}><span className="k">{k}</span><h3>{h}</h3><p>{p}</p></div>)}
            </div>
          )}
        </div></section>

        {prose && <Prose id="start" prose={prose.closing} />}

        {article && (
          <section id="tools"><div className="wrap">
            <p className="kicker">Work it out</p>
            <h2>What are missed calls costing you?</h2>
            <p className="sub">Put in your own numbers. The first mistake is usually the most expensive one.</p>
            <MissedCallCalculator />
            <h2 className="pt-h2">How many of the {guide.items.length} are you making?</h2>
            <SelfCheck items={guide.items.map(([, h]) => h)} />
          </div></section>
        )}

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

        {author && (
          <section id="author" className="bauthor"><div className="wrap">
            <div className="bauthorbox">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={author.photo} alt={author.alt} width={120} height={120} loading="lazy" />
              <div>
                <p className="kicker">Written by</p>
                <h2><Link href={`/about/${author.slug}`}>{author.name}</Link></h2>
                <p className="brole">{author.role}, Rocket Llama Labs</p>
                <p className="bbio">{author.description}</p>
                <p className="blinks"><Link href={`/about/${author.slug}`}>About {author.name.split(" ")[0]} <span aria-hidden="true">&rarr;</span></Link><Link href={`/about/${author.slug}#posts`}>All posts by {author.name.split(" ")[0]} <span aria-hidden="true">&rarr;</span></Link></p>
              </div>
            </div>
          </div></section>
        )}

        <section id="next" className="inext"><div className="wrap">
          <h2>{guide.cta[0]}</h2>
          <p className="sub">{guide.cta[1]}</p>
          <div className="ctas"><a className="btn" href="/free-audit/start">Get a free audit</a></div>
        </div></section>

        <section id="more" className="bposts brel"><div className="wrap">
          <div className="bhead"><h2>Keep reading</h2><Link className="bmore" href="/blog">All posts <span aria-hidden="true">&rarr;</span></Link></div>
          <div className="bgrid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div></section>
      </main>
      <V7Footer note={`Version 7, blog post ${guide.slug}`} />
    </>
  );
}

function Prose({ id, prose }: { id: string; prose: PostProse }) {
  return (
    <section id={id} className="pa-prose"><div className="wrap">
      <div className="pa-col">
        <p className="kicker">{prose.kicker}</p>
        <h2>{prose.heading}</h2>
        {prose.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      </div>
      <p className="pa-pull" aria-hidden="true">{prose.pull}</p>
    </div></section>
  );
}
