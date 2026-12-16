"use client";

import { type ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { BlogBar, PostCard } from "@/components/v7/blog";
import type { BlogCard } from "@/components/v7/blog-data";

// The list of posts on /blog and on a category page, with the search box.
// Every post is in the server render, so the page reads the same without
// scripts; typing in the box narrows the list in the browser. A search opened
// from a post page arrives as /blog?q=... and is picked up on load.
export function BlogList({ posts, active, title, children }: {
  /** The banner, shown between the blog bar and the posts. */
  children?: ReactNode;
  posts: BlogCard[];
  /** "all" or a category slug. */
  active: string;
  /** Heading above the grid when nothing is being searched. */
  title: string;
}) {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    // Reading the address after load keeps the page itself static; nothing else sets this.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q) setQuery(q);
  }, []);

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const searching = terms.length > 0;
  const shown = searching ? posts.filter((p) => terms.every((t) => p.haystack.includes(t))) : posts;
  const [first, ...rest] = shown;
  const showFeature = !searching && active === "all" && first;

  return (
    <>
      <BlogBar
        active={active}
        query={query}
        onQuery={(e) => {
          const v = e.target.value;
          setQuery(v);
          const url = new URL(window.location.href);
          if (v.trim()) url.searchParams.set("q", v); else url.searchParams.delete("q");
          window.history.replaceState(null, "", url);
        }}
        onSubmit={(e) => e.preventDefault()}
      />
      {/* While searching, the banner steps aside so the results sit right under the box. */}
      {!searching && children}
      <section className="bposts" id="posts"><div className="wrap">
        {showFeature && (
          <>
            <p className="kicker">Start here</p>
            <PostCard post={first} featured heading="h2" />
          </>
        )}
        <div className="bhead">
          <h2 aria-live="polite">
            {searching
              ? `${shown.length} ${shown.length === 1 ? "post" : "posts"} for “${query.trim()}”`
              : title}
          </h2>
          {searching && <button type="button" className="bclear" onClick={() => { setQuery(""); window.history.replaceState(null, "", window.location.pathname); }}>Clear search</button>}
        </div>
        {shown.length === 0 ? (
          <div className="bempty">
            <p>Nothing matches that yet. Try a shorter word, such as &ldquo;reviews&rdquo;, &ldquo;calls&rdquo; or &ldquo;AI&rdquo;.</p>
            {active !== "all" && <p><Link href={`/blog?q=${encodeURIComponent(query.trim())}`}>Search every category</Link></p>}
          </div>
        ) : (
          <div className="bgrid">
            {(showFeature ? rest : shown).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        )}
      </div></section>
    </>
  );
}
