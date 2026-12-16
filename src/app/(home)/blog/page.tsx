import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/v7/blog-page";
import { blogMeta } from "@/components/v7/blog-seo";

// The blog's front page: every post, the categories and the search box.
export const metadata: Metadata = blogMeta();

export default function Page() {
  return <BlogIndexPage />;
}
