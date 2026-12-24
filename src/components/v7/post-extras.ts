// Extra reader help for blog posts, which turns a post's list into an
// article. Per item, in the order of the post's list: a quick way to check
// your own company, and the page that covers it. The box inside each item
// holds either the half of the item's copy after " Fix: " or, when the copy
// has no such half, the item's `how` text here. A post without an entry keeps
// the plain card grid.

import { JAN_2027_ITEM_EXTRAS, JAN_2027_LAYOUT, JAN_2027_PROSE } from "@/components/v7/posts-2027-01";

export type ItemExtra = { check: string; href: string; link: string; how?: string };

/** How an article post is laid out. Only the mistakes post has the calculator. */
export type PostLayout = {
  /** Heading of the box inside each item. */
  box: string;
  /** Number cards under the graphic, grouped under sub-headings. Cards are matched by their number ("27%"). Without groups an article post shows no number cards. */
  groups?: { heading: string; intro: string; values: string[]; graphic?: "clock" | "listing"; next?: { href: string; title: string; text: string } }[];
  calculator?: boolean;
  /** A tick list of the post's items with a count and a line of advice. `verdicts` are [highest count, advice], lowest first. */
  selfCheck?: { heading: string; verdicts: [number, string][] };
};

export const POST_LAYOUT: Record<string, PostLayout> = {
  ...JAN_2027_LAYOUT,
  "marketing-mistakes": {
    box: "The fix",
    calculator: true,
    selfCheck: {
      heading: "How many of the nine are you making?",
      verdicts: [
        [0, "Tick any that sound like your company. Nobody sees this but you."],
        [2, "You are ahead of most companies. Fix these and there is little left leaking."],
        [5, "Typical, and fixable. Start with the phone and the reply time. They pay back fastest."],
        [99, "Most of your marketing budget is leaking before anyone quotes a job. The good news is that these are the cheapest fixes there are."],
      ],
    },
  },
  "what-top-companies-do": {
    box: "How to copy it",
    selfCheck: {
      heading: "How many of the eight do you already do?",
      verdicts: [
        [0, "Tick the habits your company runs every time, not most of the time. Nobody sees this but you."],
        [3, "There is room to grow without spending more on ads. Start with the phone and the reply time."],
        [6, "A solid base. The habits you have not ticked are where the next jobs are."],
        [99, "You run a tight ship. Keep it that way in your busiest week and you will stay ahead."],
      ],
    },
  },
  "home-service-marketing-statistics": {
    box: "How to do it",
    groups: [
      { heading: "Calls and lead response", intro: "About a quarter of calls reach nobody, and web leads wait far longer than a customer will. The lead response figures come from a 2011 Harvard Business Review study of companies in many industries, which is still the most cited research on the subject.", values: ["27%", "7x", "42 hours", "23%"], graphic: "clock" },
      { heading: "Reviews", intro: "Almost every customer reads reviews before calling, and they have clear cut-offs: enough reviews, recent ones, a high rating and an owner who replies. These figures come from BrightLocal's 2026 survey of 1,002 US adults.", values: ["97%", "41%", "31%", "47%", "74%", "89%"], graphic: "listing" },
      { heading: "AI search", intro: "Asking an AI assistant who to hire went from rare to common in a single year.", values: ["45%"], next: { href: "/blog/rank-in-ai-search", title: "How to rank your local business in AI search", text: "Nine more numbers on AI search, how an assistant picks who to recommend, and twelve ways to be one of the names." } },
    ],
  },
};

export const POST_ITEM_EXTRAS: Record<string, ItemExtra[]> = {
  ...JAN_2027_ITEM_EXTRAS,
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
  "what-top-companies-do": [
    { how: "Decide who answers at each hour of the week, nights and weekends included, and put an AI receptionist or an answering service behind the hours nobody covers. Go through the missed-call list every morning and call each one back.", check: "Open last week's call log. Count the calls that reached no one.", href: "/services/ai-receptionist", link: "AI receptionist and call tracking" },
    { how: "Set an automatic text and email that goes out the moment a form, text or missed call arrives, then have a person call within the hour. Write that first message once, so it never depends on who is in the office.", check: "Find your last five web leads. Note the minutes between each lead and the first reply.", href: "/services/crm", link: "CRM with automatic follow-up" },
    { how: "Tie the request to the moment the job is marked done, so it goes out by text with a direct link to your Google profile. Nobody on the crew should have to decide when to ask.", check: "Compare last month's finished jobs with last month's new reviews. The gap is the requests that never went out.", href: "/services/review-management", link: "Review management" },
    { how: "Put fifteen minutes on the calendar each week for replies. Thank the good ones by name. Answer the bad ones with what happened and what you did about it, and never argue.", check: "Open your profile and find the oldest review without a reply.", href: "/services/review-management", link: "Review management" },
    { how: "Add photos from real jobs every month, list every service you want to be found for, and check your hours before each holiday. Answer the questions customers leave on the profile.", check: "Search your company name on your phone. Check the hours, the date of the newest photo and whether every service is listed.", href: "/services/google-business-profile", link: "Google Business Profile" },
    { how: "Give each service and each city its own page that says plainly what you do and where. Add the questions customers really ask, with direct answers, and structured data so a machine can read it.", check: "Ask ChatGPT or Gemini for the best company for your main service in your city. See whether you are named.", href: "/blog/rank-in-ai-search", link: "How to rank in AI search" },
    { how: "List every account the business depends on: domain, website, Google profile, ad accounts, phone numbers and customer list. Make the company the owner of each one and give outside help manager access only.", check: "Try to log in to each of those as the owner. Any you cannot open belongs to someone else.", href: "/services/google-and-meta-ads", link: "Ads run in your own accounts" },
    { how: "Give each source its own tracked phone number and record the source on every job in the CRM. Once a month, put cost and booked revenue for each source side by side and move budget toward what paid.", check: "Name where your last ten booked jobs came from, and what each of those sources cost you last month.", href: "/services/crm", link: "CRM that tracks every job" },
  ],
  "home-service-marketing-statistics": [
    { how: "Cover every hour with a person or an AI receptionist, and call back every missed call the same day.", check: "Pull last week's call log and divide the answered calls by the total.", href: "/services/ai-receptionist", link: "AI receptionist and call tracking" },
    { how: "Send an automatic text and email the moment a lead arrives, then follow with a call inside the hour.", check: "Time the first reply to each of your last five web leads.", href: "/services/crm", link: "CRM with automatic follow-up" },
    { how: "Send a review request by text when each job is marked done, and reply to every review within the week.", check: "Count your reviews from the last three months and note your star rating.", href: "/services/review-management", link: "Review management" },
    { how: "Give each service and city its own clear page, answer common questions directly, and add structured data.", check: "Ask an AI assistant who to hire for your main service in your city.", href: "/blog/rank-in-ai-search", link: "How to rank in AI search" },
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
  ...JAN_2027_PROSE,
  "rank-in-ai-search": {
    opening: {
      kicker: "Why it matters",
      heading: "The list of ten became a list of three",
      pull: "Everyone else was simply not mentioned.",
      paragraphs: [
        "For twenty years, getting found meant getting onto the first page of Google. A customer typed what they needed, saw ten links and a map, and picked from the list. Being fifth was not ideal, but fifth still got calls.",
        "An AI assistant does not hand over a list. Ask ChatGPT or Gemini who to call about a leaking water heater and it names two or three companies, says a sentence about each, and stops. In one study of more than 350,000 business locations, ChatGPT recommended about 1.2% of them. Everyone else was simply not mentioned.",
        "This is no longer a niche habit. 45% of consumers now use AI tools for local business recommendations, up from 6% a year earlier. Those customers arrive having already been told who to call.",
        "The encouraging part is what the assistant reads to make its choice. Most of it is material you control: your own website, your Google profile and your reviews. The twelve methods below are about making that material clear enough to be quoted.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "Start with what the assistant reads first",
      pull: "If you are not named, look at who is.",
      paragraphs: [
        "Twelve methods is a long list. If you do only one thing this month, make your website say plainly what you do and where you do it, with a page for each service and each city. In tests of local searches, most of the sources ChatGPT showed were the businesses' own websites, so that is where clarity pays first.",
        "Then ask an assistant the question your customers ask, and read the answer the way a customer would. If you are not named, look at who is. What the assistant says about them is usually a fair summary of what your own pages and reviews are missing.",
      ],
    },
  },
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
  "what-top-companies-do": {
    opening: {
      kicker: "Why it matters",
      heading: "Full calendars come from habits, not budgets",
      pull: "A system does it, and nobody has to remember.",
      paragraphs: [
        "It is easy to assume the busiest company in town is the one spending the most. Look closer and the difference is usually smaller and less glamorous. They pick up the phone. They reply while the customer is still looking. They ask for the review. None of it would make an advertisement, and all of it adds up.",
        "Customers cannot see your skill until after they hire you. Before that they see three things: whether someone answered, how quickly you got back to them, and what other people said. 97% of consumers read reviews for local businesses, and 89% expect the owner to reply to them. A company that gets those small moments right every time looks safer than a better tradesman who gets them right some of the time.",
        "That is the point of the eight habits below. Each one is simple enough to do once. The companies with full calendars are the ones where it also happens on the busiest Tuesday of the year. A system does it, and nobody has to remember.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "Pick one habit and make it automatic",
      pull: "If it depends on someone remembering, it is a good intention.",
      paragraphs: [
        "Trying to adopt all eight at once is how none of them stick. Pick the one that costs you the most today, which for most companies is the phone or the reply time, and set it up so it runs without anyone deciding to do it. Then move to the next.",
        "A useful test for each habit: would it still happen in your busiest week of the year, with two people out sick? If the answer is yes, it is a habit. If it depends on someone remembering, it is a good intention.",
      ],
    },
  },
  "home-service-marketing-statistics": {
    opening: {
      kicker: "Why it matters",
      heading: "The decision is made before you hear about it",
      pull: "Then they hire whoever responds first.",
      paragraphs: [
        "Most owners judge their marketing by how many leads came in. These numbers describe what happens around that moment: the call that was never answered, the form that waited until tomorrow, the reviews a customer read before deciding whether to call at all. Very little of it shows up in a monthly report.",
        "Read together, the eleven numbers tell one story. A customer needs something, looks at two or three companies, checks what other people said, and contacts the ones that look safest. Then they hire whoever responds first. Price comes up later, if it comes up at all.",
        "Every number below has its source beside it, grouped by the three moments that decide the job: the call, the reviews, and the search that now often starts with an AI assistant.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "Measure your own three numbers",
      pull: "The industry figures matter less than your own.",
      paragraphs: [
        "The industry figures matter less than your own. Three are worth knowing by heart: the share of calls you answer, the minutes it takes to reply to a new lead, and the number of reviews you earned in the last three months.",
        "If you do not know them, that is the first finding. Most phone systems and CRMs can report all three, and the first month of looking usually shows where the jobs are going.",
      ],
    },
  },
};
