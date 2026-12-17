import type { ChangeEventHandler, FormEventHandler } from "react";
import Link from "next/link";
import { type BlogCard, type BlogCover, LIVE_CATEGORIES } from "@/components/v7/blog-data";

// The pieces the blog pages share: the photo, the bar with the categories and
// the search box, and a post's card. No state here, so the same pieces render
// on the server (post pages) and inside the search list in the browser
// (blog-list.tsx).

/* eslint-disable @next/next/no-img-element -- plain responsive images, as on the rest of version 7 */

export function CoverImg({ cover, className, sizes, eager = false }: { cover: BlogCover; className?: string; sizes: string; eager?: boolean }) {
  const largest = cover.sizes[cover.sizes.length - 1];
  return (
    <img
      className={`${className ?? ""} c-${cover.key}`.trim()}
      src={`/v7/img/${cover.name}-${largest}.webp`}
      srcSet={cover.sizes.map((w) => `/v7/img/${cover.name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

// Closes the phone category dropdown on a tap outside it or on one of its links.
const DROP_SCRIPT = "(function(){if(window.__bdrop)return;window.__bdrop=1;document.addEventListener('click',function(e){document.querySelectorAll('.v7 .bdrop[open]').forEach(function(d){if(!d.contains(e.target)||e.target.closest('a'))d.removeAttribute('open')})})})()";

// The blog's own navigation, under the site header on every blog page: the
// categories and the search box. Without `onQuery` the box is a plain form
// that opens /blog?q=... (post pages). With it, the list filters as you type.
export function BlogBar({ active, query, onQuery, onSubmit }: {
  /** "all", a category slug, or "" on a post page. */
  active: string;
  query?: string;
  onQuery?: ChangeEventHandler<HTMLInputElement>;
  onSubmit?: FormEventHandler<HTMLFormElement>;
}) {
  const links: [string, string, string][] = [["all", "All posts", "/blog"], ...LIVE_CATEGORIES.map((c) => [c.slug, c.name, `/blog/category/${c.slug}`] as [string, string, string])];
  const current = links.find(([slug]) => slug === active)?.[1] ?? "Categories";
  return (
    <div className="blogbar"><div className="wrap bbin">
      {/* Wider screens: the categories as a row of plain tabs. */}
      <nav className="bcats" aria-label="Blog categories">
        {links.map(([slug, name, href]) => (
          <Link key={slug} href={href} className={active === slug ? "on" : undefined} aria-current={active === slug ? "page" : undefined}>{name}</Link>
        ))}
      </nav>
      {/* Phones: the same links in a dropdown beside the search box, so nothing scrolls sideways. */}
      <details className="bdrop">
        <summary>{current}</summary>
        <nav className="bdmenu" aria-label="Blog categories">
          {links.map(([slug, name, href]) => (
            <Link key={slug} href={href} className={active === slug ? "on" : undefined} aria-current={active === slug ? "page" : undefined}>{name}</Link>
          ))}
        </nav>
      </details>
      <form className="bsearch" role="search" action="/blog" method="get" onSubmit={onSubmit}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <input type="search" name="q" placeholder="Search the blog" aria-label="Search the blog" autoComplete="off" {...(onQuery ? { value: query ?? "", onChange: onQuery } : { defaultValue: query })} />
      </form>
      <script dangerouslySetInnerHTML={{ __html: DROP_SCRIPT }} />
    </div></div>
  );
}

export function PostCard({ post, featured = false, heading = "h3" }: { post: BlogCard; featured?: boolean; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <article className={`bcard${featured ? " feat" : ""}`}>
      <Link className="bph" href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
        <CoverImg cover={post.cover} sizes={featured ? "(min-width:900px) 620px, 100vw" : "(min-width:1020px) 370px, (min-width:700px) 50vw, 100vw"} eager={featured} />
        {post.stat[0] && <span className="bstat"><b>{post.stat[0]}</b><span>{post.stat[1]}</span></span>}
      </Link>
      <div className="btxt">
        <p className="bmeta"><Link className="bcat" href={`/blog/category/${post.category}`}>{post.categoryName}</Link><span>{post.dateLabel}</span><span>{post.minutes} min read</span></p>
        <H><Link href={`/blog/${post.slug}`}>{post.title}</Link></H>
        <p className="bex">{post.excerpt}</p>
        <Link className="bmore" href={`/blog/${post.slug}`} aria-label={`Read: ${post.title}`}>Read the post <span aria-hidden="true">&rarr;</span></Link>
      </div>
    </article>
  );
}

/** A grid of post cards. A single post is shown as one wide card, so it never sits alone beside empty columns. */
export function PostGrid({ posts }: { posts: BlogCard[] }) {
  if (posts.length === 1) return <PostCard post={posts[0]} featured />;
  return <div className="bgrid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>;
}
