// Extra reader help for blog posts whose list items follow the pattern
// "what goes wrong. Fix: what to do." Per item, in the order of the post's
// list: a quick way to check your own company, and the service page that
// covers the fix. A post without an entry here keeps the plain card grid.

export type ItemExtra = { check: string; href: string; link: string };

export const POST_ITEM_EXTRAS: Record<string, ItemExtra[]> = {
  "marketing-mistakes": [
    { check: "Call your own number at 7 PM tonight and again on Saturday morning. Count the rings before anything answers.", href: "/services/ai-receptionist", link: "AI receptionist and call tracking" },
    { check: "Fill in your own website form from a personal email address. Time how long the first reply takes.", href: "/services/crm", link: "CRM with automatic follow-up" },
    { check: "Open your Google profile and count the reviews from the last three months.", href: "/services/review-management", link: "Review management" },
    { check: "Scroll through your last ten reviews. Count how many have a reply from you.", href: "/services/review-management", link: "Review management" },
    { check: "Ask your lead service how many other companies receive each lead you pay for.", href: "/services/lead-funnels", link: "Lead funnels you own" },
    { check: "Log in to your website, your ad accounts and your Google Business Profile yourself. If you cannot, you do not own them.", href: "/services/google-and-meta-ads", link: "Ads run in your own accounts" },
    { check: "Open your site on your phone, on mobile data. Can you tap to call without scrolling?", href: "/services/websites", link: "Websites built for phones" },
    { check: "Search your main service plus your city. See whether one of your pages is about exactly that.", href: "/services/local-seo-and-ai-search", link: "Local SEO and AI search" },
    { check: "Name the source of your last five booked jobs. If you have to guess, the tracking is missing.", href: "/services/ai-receptionist", link: "Call tracking by source" },
  ],
};

/** Splits "what goes wrong. Fix: what to do." into its two halves. */
export function splitFix(copy: string): [problem: string, fix: string] | null {
  const at = copy.indexOf(" Fix: ");
  if (at < 0) return null;
  const fix = copy.slice(at + 6);
  return [copy.slice(0, at), fix.charAt(0).toUpperCase() + fix.slice(1)];
}

/** Plain paragraphs for a post: an opening argument after the short answer, and a passage after the list. Facts here repeat the post's sourced numbers. */
/** `pull` repeats one line from the paragraphs, shown large beside them on wide screens. */
export type PostProse = { kicker: string; heading: string; paragraphs: string[]; pull: string };

export const POST_PROSE: Record<string, { opening: PostProse; closing: PostProse }> = {
  "marketing-mistakes": {
    opening: {
      kicker: "Why it matters",
      heading: "Most lost jobs are lost before the estimate",
      pull: "The job went to another company before anyone had a chance to quote it.",
      paragraphs: [
        "Ask an owner why a slow month was slow and the answer is usually the market, the season, or the competitor with the bigger ad budget. Sometimes that is true. More often the work was there. The phone rang, a form came in, somebody read the reviews, and the job went to another company before anyone had a chance to quote it.",
        "That is what makes these nine mistakes expensive. None of them is about being bad at the trade. A company can do excellent work and still lose the customer in the few minutes between the search and the phone call, because that is when the customer decides, and they decide with very little to go on: who picked up, who replied, and what the reviews say.",
        "The numbers back this up. About 27% of calls to home service businesses are never answered. In one test of 2,241 companies, the average reply to a web lead took 42 hours. Nearly half of consumers will not use a business with fewer than 20 reviews. Each of those is a customer who wanted to hire someone and was handed to a competitor.",
        "The good news is that none of the fixes below needs a bigger budget. Most are habits and settings. They are listed in the order we would fix them, because the first few pay back fastest. There is no point buying more leads while a quarter of the calls you already get go to voicemail.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "If nine feels like a lot, do three this week",
      pull: "Whatever you find, fix the phone first.",
      paragraphs: [
        "Call your own number after hours and see what a customer hears. Send yourself a lead through your own website and time the reply. Then open your Google profile and count the reviews from the last three months. Those three checks take about ten minutes and cover the mistakes that cost the most.",
        "Whatever you find, fix the phone first. Every other piece of marketing, from the website to the ads to the reviews, exists to make the phone ring. If the ring goes unanswered, the rest is money spent sending customers to someone else.",
      ],
    },
  },
};
