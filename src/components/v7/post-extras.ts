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
