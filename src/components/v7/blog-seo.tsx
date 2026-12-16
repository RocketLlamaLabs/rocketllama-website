import type { Metadata } from "next";
import { ORG, SITE } from "@/components/v7/about-seo";
import { type BlogCategory, BLOG_POSTS } from "@/components/v7/blog-data";
import { JsonLd, pageMeta, webPage } from "@/components/v7/page-seo";

// Metadata and structured data for the blog's front page and category pages.
// A post's own metadata is guideMeta and GuideStructuredData in page-seo.tsx.
//
// DRAFT: the blog is awaiting approval, so these pages are marked noindex and
// left out of the sitemap, like the posts. On approval, drop the flag here and
// in guideMeta, and add /blog, the categories and the posts to src/app/sitemap.ts.
const BLOG_TITLE = "Blog: Marketing Answers for Home Service Companies";
const BLOG_DESCRIPTION = "Sourced, practical posts for owners of home service companies: AI search, missed calls, lead response, reviews and what the busiest companies do differently.";

export function blogMeta(category?: BlogCategory): Metadata {
  return category
    ? pageMeta(`/blog/category/${category.slug}`, `${category.name}: Blog for Home Service Companies`, category.description, { noindex: true })
    : pageMeta("/blog", BLOG_TITLE, BLOG_DESCRIPTION, { noindex: true });
}

export function BlogStructuredData({ category }: { category?: BlogCategory }) {
  const path = category ? `/blog/category/${category.slug}` : "/blog";
  const url = `${SITE}${path}`;
  const posts = category ? BLOG_POSTS.filter((p) => p.category === category.slug) : BLOG_POSTS;
  return (
    <JsonLd
      graph={[
        ORG,
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
            ...(category ? [{ "@type": "ListItem", position: 3, name: category.name, item: url }] : []),
          ],
        },
        webPage(path, category ? `${category.name} | Rocket Llama Labs blog` : `${BLOG_TITLE} | Rocket Llama Labs`, category ? category.description : BLOG_DESCRIPTION, {
          "@type": "CollectionPage",
          breadcrumb: { "@id": `${url}#breadcrumb` },
          mainEntity: { "@id": `${url}#posts` },
        }),
        {
          "@type": "Blog",
          "@id": `${SITE}/blog#blog`,
          url: `${SITE}/blog`,
          name: "Rocket Llama Labs blog",
          description: BLOG_DESCRIPTION,
          publisher: { "@id": `${SITE}/#organization` },
          inLanguage: "en-US",
        },
        {
          "@type": "ItemList",
          "@id": `${url}#posts`,
          numberOfItems: posts.length,
          itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/blog/${p.slug}`, name: p.guide.title })),
        },
      ]}
    />
  );
}
