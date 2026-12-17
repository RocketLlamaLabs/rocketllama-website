import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/v7/guide-page";
import { GUIDE_BY_SLUG, GUIDES } from "@/components/v7/guides-data";
import { guideMeta } from "@/components/v7/page-seo";

// One page per blog post under /blog/<slug>: information pages for owners of
// home service companies, linked from the blog and from social posts.
// Copy lives in src/components/v7/guides-data.ts; category, date and card
// photo in src/components/v7/blog-data.ts.
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDE_BY_SLUG[slug];
  return guide ? guideMeta(guide) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDE_BY_SLUG[slug];
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
