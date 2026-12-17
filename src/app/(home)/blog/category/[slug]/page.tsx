import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndexPage } from "@/components/v7/blog-page";
import { BLOG_CATEGORIES, BLOG_CATEGORY_BY_SLUG } from "@/components/v7/blog-data";
import { blogMeta } from "@/components/v7/blog-seo";

// One page per blog category under /blog/category/<slug>.
export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = BLOG_CATEGORY_BY_SLUG[slug];
  return category ? blogMeta(category) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = BLOG_CATEGORY_BY_SLUG[slug];
  if (!category) notFound();
  return <BlogIndexPage category={category} />;
}
