import type { MetadataRoute } from "next";
import { BLOG_POSTS, LIVE_CATEGORIES } from "@/components/v7/blog-data";
import { INDUSTRIES } from "@/components/v7/industries-data";
import { SERVICE_PAGES } from "@/components/v7/services-data";

// The pages worth indexing once the site goes public. Version 7 is the
// live site at the root; the earlier versions stay out of the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const site = "https://rocketllamalabs.com";
  return [
    { url: `${site}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/services`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICE_PAGES.map((p) => ({ url: `${site}/services/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site}/industries`, changeFrequency: "monthly", priority: 0.8 },
    ...INDUSTRIES.map((i) => ({ url: `${site}/${i.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/about/brian-greenberg`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/about/branson-cobb`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/about/madison-schantz`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...LIVE_CATEGORIES.map((c) => ({ url: `${site}/blog/category/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...BLOG_POSTS.map((p) => ({ url: `${site}/blog/${p.slug}`, lastModified: p.published, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site}/book`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site}/report`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${site}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site}/ai-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
