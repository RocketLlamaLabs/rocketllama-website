import Link from "next/link";
import { V7Nav } from "@/components/v7/nav";
import { V7Footer } from "@/components/v7/footer";
import { CoverImg } from "@/components/v7/blog";
import { BlogList } from "@/components/v7/blog-list";
import { type BlogCategory, BLOG_CARDS, BLOG_COVER } from "@/components/v7/blog-data";
import { BlogStructuredData } from "@/components/v7/blog-seo";

// The blog's front page (/blog) and its category pages (/blog/category/<slug>):
// a photo banner, the blog bar with categories and search, then the posts.
export function BlogIndexPage({ category }: { category?: BlogCategory }) {
  const posts = category ? BLOG_CARDS.filter((p) => p.category === category.slug) : BLOG_CARDS;
  return (
    <>
      <V7Nav />
      <main className="svcpage guidepage blogpage">
        <BlogStructuredData category={category} />
        <BlogList posts={posts} active={category?.slug ?? "all"} title={category ? `${category.name} posts` : "Latest posts"}>
          <header className="pagehead ghero bloghero" id="top">
            <CoverImg cover={BLOG_COVER} className="gherobg" sizes="100vw" eager />
            <div className="wrap in">
              <p className="bchip"><span>{category ? "Blog category" : "The Rocket Llama Labs blog"}</span></p>
              <h1>{category ? category.name : "Straight answers for home service owners"}</h1>
              <p className="lede">{category ? category.description : "How to get found, get the call and get the job. Every number comes with its source, and every post ends with something you can do this week."}</p>
            </div>
          </header>
          <div className="gbyline"><div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              {category
                ? <><Link href="/blog">Blog</Link><span aria-hidden="true">/</span><span aria-current="page">{category.name}</span></>
                : <span aria-current="page">Blog</span>}
            </nav>
          </div></div>
        </BlogList>

        <section id="next" className="inext"><div className="wrap">
          <h2>See how your own company measures up</h2>
          <p className="sub">The free audit checks your website, Google profile, reviews and how fast your leads get answered, and shows you what to fix first.</p>
          <div className="ctas"><a className="btn" href="/free-audit/start">Get a free audit</a></div>
        </div></section>
      </main>
      <V7Footer note={category ? `Version 7, blog category ${category.slug}` : "Version 7, blog"} />
    </>
  );
}
