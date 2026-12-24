import { type GuideDetail, GUIDES, GUIDE_AUTHOR, GUIDE_PUBLISHED } from "@/components/v7/guides-data";

// The blog (/blog): its categories, and what each post adds on top of its
// copy. A post's copy lives in guides-data.ts and is laid out by
// guide-page.tsx; this file says which category it belongs to, when it was
// published, and which photo and number its card shows.
//
// To add a post: add its copy to GUIDES in guides-data.ts, then an entry here
// under the same slug with `live: true` once it is approved. A post without
// an entry, or with `live: false`, is hidden from every list and not indexed.

export type BlogCategory = { slug: string; name: string; description: string };

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "ai-search", name: "AI Search", description: "How people use ChatGPT, Gemini and Google's AI answers to choose who to hire, and how a business gets named." },
  { slug: "marketing", name: "Marketing", description: "What works, what wastes money, and what to fix first in your marketing." },
  { slug: "operations", name: "Operations", description: "Calls, follow-up, reviews and tracking: the habits that turn marketing into booked jobs." },
  { slug: "statistics", name: "Statistics", description: "Sourced numbers on calls, leads, reviews and search, with what each one means for your business." },
];
export const BLOG_CATEGORY_BY_SLUG: Record<string, BlogCategory> = Object.fromEntries(BLOG_CATEGORIES.map((c) => [c.slug, c]));

/** A photo under /public/v7/img. `sizes` lists the widths that exist as <name>-<width>.webp. `key` picks its crop in v7.css. */
export type BlogCover = { key: string; name: string; sizes: number[]; width: number; height: number; alt: string };

const COVERS = {
  desk: { key: "desk", name: "band-llama", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A man in sunglasses works at a laptop beside a llama in matching sunglasses, in a sunlit office" },
  headset: { key: "headset", name: "band-llama-call", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses and a phone headset sits at a laptop beside a man holding a coffee mug" },
  whiteboard: { key: "whiteboard", name: "evolve-llama", sizes: [1280], width: 1280, height: 960, alt: "A man in sunglasses draws a plan on a whiteboard while a llama in sunglasses looks on" },
  van: { key: "van", name: "band-van", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A technician takes a phone call in the driver's seat of a work van" },
  neighborhood: { key: "neighborhood", name: "band-neighborhood", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "An Arizona neighborhood at sunset with mountains behind it" },
  aisearch: { key: "aisearch", name: "blog-ai-search", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses sits at a laptop with one hoof on the keyboard and a magnifying glass beside it, while a man in sunglasses leans in with a coffee mug" },
  mistakes: { key: "mistakes", name: "blog-mistakes", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A man in sunglasses lunges across a desk for a ringing phone while a llama in sunglasses sits calmly beside it, sticky notes scattered on the desk" },
  habits: { key: "habits", name: "blog-habits", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses holds a clipboard with five ticked boxes in its mouth while a man in sunglasses gives a thumbs up" },
  stats: { key: "stats", name: "blog-stats", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses points a stick at a rising bar chart on a wall screen while a man in sunglasses looks on with a coffee mug" },
  lsa: { key: "lsa", name: "blog-lsa", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses holds a blank price tag in its mouth while a man in sunglasses takes a phone call" },
  budget: { key: "budget", name: "blog-budget", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses sits beside a glass jar of coins and a calculator while a man in sunglasses writes in a notebook" },
  leads: { key: "leads", name: "blog-leads", sizes: [800, 1280, 1920], width: 1920, height: 1080, alt: "A llama in sunglasses sits beside a tall stack of paper slips while a man in sunglasses holds one up and reads it" },
} satisfies Record<string, BlogCover>;

/** The banner photo on the blog's own pages. */
export const BLOG_COVER: BlogCover = COVERS.headset;

/** A subject a post covers, for its structured data. `main` marks what the post is about; the rest are mentions. */
export type PostTopic = { name: string; sameAs?: string; main?: boolean };
const W = "https://en.wikipedia.org/wiki/";
const T = {
  chatgpt: { name: "ChatGPT", sameAs: `${W}ChatGPT` },
  gemini: { name: "Google Gemini", sameAs: `${W}Gemini_(chatbot)` },
  perplexity: { name: "Perplexity AI", sameAs: `${W}Perplexity_AI` },
  bing: { name: "Microsoft Bing", sameAs: `${W}Microsoft_Bing` },
  geo: { name: "Generative engine optimization", sameAs: `${W}Generative_engine_optimization` },
  localSeo: { name: "Local SEO", sameAs: `${W}Local_search_engine_optimisation` },
  gbp: { name: "Google Business Profile", sameAs: `${W}Google_Business_Profile` },
  schema: { name: "Structured data (Schema.org)", sameAs: `${W}Schema.org` },
  reviews: { name: "Online reviews", sameAs: `${W}Review_site` },
  leads: { name: "Lead generation", sameAs: `${W}Lead_generation` },
  callTracking: { name: "Call tracking", sameAs: `${W}Call_tracking_software` },
  crm: { name: "Customer relationship management", sameAs: `${W}Customer_relationship_management` },
  localMarketing: { name: "Local business marketing" },
  lsa: { name: "Google Local Services Ads" },
  googleAds: { name: "Google Ads", sameAs: `${W}Google_Ads` },
  budget: { name: "Marketing budget" },
  angi: { name: "Angi", sameAs: `${W}Angi_(company)` },
  thumbtack: { name: "Thumbtack", sameAs: `${W}Thumbtack_(website)` },
  leadResponse: { name: "Lead response time" },
} satisfies Record<string, PostTopic>;
const main = (t: PostTopic): PostTopic => ({ ...t, main: true });

type PostExtra = {
  /** Approved to be public. A post that is not live is left out of the blog's lists, the author page, the sitemap and
   *  llms.txt, and its own page (still reachable by its address, for review) tells search engines not to index it. */
  live: boolean;
  /** Subjects for the structured data: what the post is about, then what it mentions. */
  topics: PostTopic[];
  category: string;
  /** ISO date. Posts are listed newest first, then in the order of this list. */
  published: string;
  cover: BlogCover;
  /** The number shown on the post's card, and what it measures. Taken from the post's own sourced statistics. */
  stat: [string, string];
};

const POSTS: Record<string, PostExtra> = {
  "rank-in-ai-search": { live: true, category: "ai-search", published: GUIDE_PUBLISHED, topics: [main(T.geo), main(T.localSeo), T.chatgpt, T.gemini, T.perplexity, T.bing, T.gbp, T.schema, T.reviews], cover: COVERS.aisearch, stat: ["45%", "of consumers ask AI who to hire"] },
  "home-service-marketing-statistics": { live: true, category: "statistics", published: GUIDE_PUBLISHED, topics: [main(T.localMarketing), main(T.reviews), T.leadResponse, T.leads, T.chatgpt, T.gemini], cover: COVERS.stats, stat: ["97%", "read reviews for local businesses"] },
  "marketing-mistakes": { live: true, category: "marketing", published: GUIDE_PUBLISHED, topics: [main(T.localMarketing), main(T.leads), T.leadResponse, T.reviews, T.callTracking, T.gbp], cover: COVERS.mistakes, stat: ["27%", "of calls are never answered"] },
  "what-top-companies-do": { live: true, category: "operations", published: GUIDE_PUBLISHED, topics: [main(T.localMarketing), T.leadResponse, T.reviews, T.gbp, T.geo, T.callTracking, T.crm], cover: COVERS.habits, stat: ["7x", "more likely to qualify a lead within the hour"] },
  // January 2027, first week. Hidden until each one is approved.
  "local-services-ads-cost": { live: false, category: "marketing", published: "2027-01-04", topics: [main(T.lsa), T.googleAds, T.leads, T.reviews, T.leadResponse, T.gbp], cover: COVERS.lsa, stat: ["$57", "average plumbing lead from Local Services Ads in one 2026 data set"] },
  "marketing-budget": { live: false, category: "marketing", published: "2027-01-06", topics: [main(T.budget), main(T.localMarketing), T.leads, T.callTracking, T.crm], cover: COVERS.budget, stat: ["7.7%", "of revenue goes to marketing at large companies"] },
  "angi-thumbtack-leads": { live: false, category: "marketing", published: "2027-01-08", topics: [main(T.leads), T.angi, T.thumbtack, T.leadResponse, T.crm, T.gbp], cover: COVERS.leads, stat: ["7x", "more likely to qualify a lead you answer within the hour"] },
};

const DEFAULT_EXTRA: PostExtra = { live: false, topics: [main(T.localMarketing)], category: "marketing", published: GUIDE_PUBLISHED, cover: COVERS.headset, stat: ["", ""] };

export type BlogPost = PostExtra & {
  slug: string;
  guide: GuideDetail;
  categoryName: string;
  /** "December 15, 2026" */
  dateLabel: string;
  /** Reading time in minutes, from the post's word count. */
  minutes: number;
  words: number;
};

function words(g: GuideDetail): number {
  const text = [
    g.h1, g.lede, g.summary, ...g.facts,
    ...g.stats.flatMap((s) => [s.text, s.meaning]),
    ...g.items.flat(),
    ...(g.extra ?? []).flatMap((x) => [x.heading, x.sub ?? "", ...(x.cards ?? []).flat(), ...(x.steps ?? []).flat()]),
    ...g.faq.flat(),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

function dateLabel(iso: string, month: "long" | "short" = "long"): string {
  // A calendar date, not an instant: format it in UTC so it never shifts a day.
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month, day: "numeric", timeZone: "UTC" });
}

const ORDER = Object.keys(POSTS);
function rank(slug: string): number {
  const i = ORDER.indexOf(slug);
  return i < 0 ? ORDER.length : i;
}

/** Every post, live or not. Use BLOG_POSTS for anything a visitor or a search engine sees as a list. */
export const ALL_BLOG_POSTS: BlogPost[] = GUIDES.map((guide) => {
  const extra = POSTS[guide.slug] ?? DEFAULT_EXTRA;
  return {
    ...extra,
    slug: guide.slug,
    guide,
    categoryName: BLOG_CATEGORY_BY_SLUG[extra.category]?.name ?? "Marketing",
    dateLabel: dateLabel(extra.published),
    minutes: Math.max(1, Math.round(words(guide) / 220)),
    words: words(guide),
  };
}).sort((a, b) => b.published.localeCompare(a.published) || rank(a.slug) - rank(b.slug));

/** The posts that are public. */
export const BLOG_POSTS: BlogPost[] = ALL_BLOG_POSTS.filter((p) => p.live);

/** Looks up any post, live or not, so a post awaiting approval can still be opened by its address. */
export const BLOG_POST_BY_SLUG: Record<string, BlogPost> = Object.fromEntries(ALL_BLOG_POSTS.map((p) => [p.slug, p]));

/** The categories that have at least one live post: the ones the blog's navigation and the sitemap show. */
export const LIVE_CATEGORIES: BlogCategory[] = BLOG_CATEGORIES.filter((c) => BLOG_POSTS.some((p) => p.category === c.slug));

/** What a post's card needs, small enough to hand to the search box in the browser. */
export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryName: string;
  /** "Dec 15, 2026" */
  dateLabel: string;
  minutes: number;
  cover: BlogCover;
  stat: [string, string];
  /** Lower-case text the search box looks through: title, summary, headings and questions. */
  haystack: string;
};

export function blogCard(p: BlogPost): BlogCard {
  const g = p.guide;
  return {
    slug: p.slug,
    title: g.title,
    excerpt: g.description,
    category: p.category,
    categoryName: p.categoryName,
    dateLabel: dateLabel(p.published, "short"),
    minutes: p.minutes,
    cover: p.cover,
    stat: p.stat,
    haystack: [g.title, g.name, g.description, g.summary, p.categoryName, ...g.facts, ...g.items.map(([, h]) => h), ...(g.extra ?? []).map((x) => x.heading), ...g.faq.map(([q]) => q)].join(" ").toLowerCase(),
  };
}

export const BLOG_CARDS: BlogCard[] = BLOG_POSTS.map(blogCard);

/** The posts to offer at the end of a post: same category first, then the newest others. */
export function relatedPosts(slug: string, count = 3): BlogCard[] {
  const self = BLOG_POST_BY_SLUG[slug];
  const others = BLOG_POSTS.filter((p) => p.slug !== slug);
  const sorted = [...others.filter((p) => p.category === self?.category), ...others.filter((p) => p.category !== self?.category)];
  return sorted.slice(0, count).map(blogCard);
}

/** The posts a person wrote, newest first. `author` is the person's slug under /about. Every post so far carries the one byline in guides-data.ts. */
export function postsByAuthor(author: string): BlogPost[] {
  return author === GUIDE_AUTHOR.id ? BLOG_POSTS : [];
}
