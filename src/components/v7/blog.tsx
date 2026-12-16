import type { ChangeEventHandler, FormEventHandler } from "react";
import Link from "next/link";
import { type BlogCard, type BlogCover, BLOG_CATEGORIES } from "@/components/v7/blog-data";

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
  return (
    <div className="blogbar"><div className="wrap bbin">
      <nav className="bcats" aria-label="Blog categories">
        <Link href="/blog" className={active === "all" ? "on" : undefined} aria-current={active === "all" ? "page" : undefined}>All posts</Link>
        {BLOG_CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/blog/category/${c.slug}`} className={active === c.slug ? "on" : undefined} aria-current={active === c.slug ? "page" : undefined}>{c.name}</Link>
        ))}
      </nav>
      <form className="bsearch" role="search" action="/blog" method="get" onSubmit={onSubmit}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <input type="search" name="q" placeholder="Search the blog" aria-label="Search the blog" autoComplete="off" {...(onQuery ? { value: query ?? "", onChange: onQuery } : { defaultValue: query })} />
      </form>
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
