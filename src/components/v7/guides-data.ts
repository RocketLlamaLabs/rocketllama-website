// Copy for the guide pages (/guides/<slug>): information pages for owners of
// home service companies, linked from social posts. One entry per guide. The
// page template is guide-page.tsx and the structured data is built from the
// same entries in page-seo.tsx, so what search engines and AI assistants read
// is what the visitor sees. Every statistic names its source and year and
// links to it; a number we cannot trace to a source is left out.

import { JAN_2027_GUIDES } from "@/components/v7/posts-2027-01";

export type GuideStat = {
  value: string;
  /** What the number measures, as a full sentence fragment after the value. */
  text: string;
  /** What an owner should take from it. */
  meaning: string;
  source: string;
  url: string;
};

export type GuideDetail = {
  slug: string;
  /** Short name, as in breadcrumbs. */
  name: string;
  /** Title tag, without the brand suffix. */
  title: string;
  description: string;
  h1: string;
  lede: string;
  summary: string;
  facts: string[];
  statsHeading: string;
  stats: GuideStat[];
  itemsKicker: string;
  itemsHeading: string;
  /** label, heading, copy */
  items: [string, string, string][];
  /** closing heading and line */
  cta: [string, string];
  faqHeading: string;
  faq: [string, string][];
  /** Extra pictures and movement from guide-visuals.tsx. "ai": the llama photos, the chat, the flow, charts and timeline. */
  visuals?: "ai";
  /** Wide picture shown under the page heading, under /public/guides. */
  banner?: { src: string; alt: string; width: number; height: number };
  /** Further sections after the main list: cards, or numbered steps. */
  extra?: { id: string; kicker: string; heading: string; sub?: string; cards?: [string, string][]; steps?: [string, string][] }[];
  /** Share picture under /public/guides, 1200 by 630. */
  image: string;
  imageAlt: string;
};

/** Author and dates used in the structured data and the visible byline. */
export const GUIDE_AUTHOR = { name: "Brian Greenberg", role: "Chief Strategy Officer, Rocket Llama Labs", id: "brian-greenberg" };
export const GUIDE_PUBLISHED = "2026-12-15";
export const GUIDE_UPDATED = "2026-12-15";
export const GUIDE_UPDATED_LABEL = "December 15, 2026";

const BRIGHTLOCAL = { source: "BrightLocal, Local Consumer Review Survey 2026", url: "https://www.brightlocal.com/research/local-consumer-review-survey/" };
const INVOCA = { source: "Invoca, 2024", url: "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses" };
const HBR = { source: "Harvard Business Review, The Short Life of Online Sales Leads, 2011", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" };

const BL_SOURCES = { source: "BrightLocal, Uncovering ChatGPT Search Sources", url: "https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/" };
const PEW = { source: "Pew Research Center, 2025", url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" };
const SOCI = { source: "SOCi, 2026 Local Visibility Index", url: "https://natlawreview.com/press-releases/ai-search-recommends-only-12-local-businesses-rest-are-invisible" };
const GEO = { source: "Aggarwal et al., GEO: Generative Engine Optimization, KDD 2024", url: "https://arxiv.org/abs/2311.09735" };
const AHREFS = { source: "Ahrefs, 2025", url: "https://ahrefs.com/blog/ai-overviews-reduce-clicks/" };

const S = {
  unanswered: { value: "27%", text: "of calls to home service businesses are not answered.", meaning: "Roughly one call in four goes nowhere. Most of those callers needed something today.", ...INVOCA },
  sevenTimes: { value: "7x", text: "more likely to qualify a lead when a company responds within an hour instead of an hour later.", meaning: "Speed beats price. The first company to have a real conversation usually wins the job.", ...HBR },
  neverRespond: { value: "23%", text: "of companies in a test of 2,241 US businesses never responded to a web lead at all.", meaning: "Answering every form is still enough to beat almost a quarter of the field.", ...HBR },
  fortyTwoHours: { value: "42 hours", text: "was the average time companies took to respond to a web lead, among those that responded.", meaning: "A homeowner with a leak has hired someone else long before hour 42.", ...HBR },
  readReviews: { value: "97%", text: "of consumers read online reviews when they look at local businesses.", meaning: "Your reviews are read before your website is. Treat them as the front door.", ...BRIGHTLOCAL },
  alwaysRead: { value: "41%", text: "of consumers always read reviews, up from 29% a year earlier.", meaning: "Checking reviews has gone from common to automatic.", ...BRIGHTLOCAL },
  fourFive: { value: "31%", text: "of consumers will only use a business rated 4.5 stars or higher.", meaning: "A 4.2 quietly removes you from almost a third of buyers before they ever call.", ...BRIGHTLOCAL },
  twentyReviews: { value: "47%", text: "of consumers will not use a business with fewer than 20 reviews.", meaning: "Twenty is the floor. A new or quiet profile loses nearly half its chances.", ...BRIGHTLOCAL },
  recent: { value: "74%", text: "of consumers look for reviews written in the last three months.", meaning: "Fifty great reviews from 2023 count for less than five from this fall.", ...BRIGHTLOCAL },
  respond: { value: "89%", text: "of consumers expect business owners to respond to reviews.", meaning: "An unanswered review, good or bad, reads as nobody home.", ...BRIGHTLOCAL },
  aiSearch: { value: "45%", text: "of consumers now use AI tools such as ChatGPT and Gemini for local business recommendations, up from 6% a year earlier.", meaning: "AI assistants are now the third most used way to find a local business. They read your site, your profile and your reviews.", ...BRIGHTLOCAL },
  aiTrust: { value: "42%", text: "of consumers trust AI platforms as much as traditional reviews for business recommendations.", meaning: "A recommendation from an assistant already carries about the weight of a page of reviews.", ...BRIGHTLOCAL },
  aiSummaries: { value: "82%", text: "of consumers read the AI-written summaries of reviews that Google and others now show.", meaning: "Most buyers meet your reviews through an AI summary first. What the reviews say in detail shapes that summary.", ...BRIGHTLOCAL },
  onePointTwo: { value: "1.2%", text: "of local business locations are recommended by ChatGPT, in a study of more than 350,000 locations.", meaning: "An assistant names two or three companies, not ten. Almost everyone is left out, so being named is worth a great deal.", ...SOCI },
  overlap: { value: "45%", text: "overlap between brands that do well in traditional local search and brands that appear in AI recommendations.", meaning: "Ranking on Google does not carry over on its own. AI search needs its own attention.", ...SOCI },
  websites: { value: "58%", text: "of the sources ChatGPT showed for local business searches were the businesses' own websites, across 800 test searches.", meaning: "Your website is the main thing the assistant reads about you. Mentions on other sites were 27% and directories 15%.", ...BL_SOURCES },
  halfClicks: { value: "8% vs 15%", text: "of Google visits ended in a click on a normal result when an AI summary was shown, against 15% when it was not.", meaning: "When the AI answers on the page, about half as many people click through. Being inside the answer is what counts.", ...PEW },
  ctr: { value: "34.5%", text: "lower click rate for the top-ranked page when a Google AI Overview appears, across 300,000 keywords.", meaning: "First place on Google is worth less than it was. The answer above it takes the attention.", ...AHREFS },
  geo: { value: "Up to 40%", text: "more visibility in AI answers for pages rewritten with sources, statistics and quotations, in a Princeton-led study.", meaning: "Assistants favor pages that state facts plainly and back them up. Vague sales copy gets skipped.", ...GEO },
} satisfies Record<string, GuideStat>;

export const GUIDES: GuideDetail[] = [
  {
    slug: "marketing-mistakes",
    name: "Marketing mistakes to avoid",
    title: "9 Marketing Mistakes That Cost Home Service Companies Jobs",
    description: "The nine most common marketing mistakes home service companies make, what each one costs, and the fix for each. With current statistics and sources.",
    h1: "9 marketing mistakes that cost home service companies jobs",
    lede: "Good plumbers, roofers and HVAC companies lose work every week to worse companies that simply answer faster and look better online. These are the nine mistakes we see most, and how to fix each one.",
    summary: "The most expensive marketing mistakes in home services are not about ads. They are missed calls, slow replies to web leads, a thin or stale review profile, and renting leads and accounts you should own. Fix those four and most companies get more booked jobs from the marketing they already pay for.",
    facts: [
      "27% of calls to home service businesses go unanswered",
      "47% of consumers skip a business with fewer than 20 reviews",
      "Responding within an hour makes a lead about 7 times more likely to qualify",
      "Own your website, ad accounts, phone numbers and customer list",
    ],
    statsHeading: "What the mistakes cost, in numbers",
    stats: [S.unanswered, S.sevenTimes, S.twentyReviews],
    itemsKicker: "Things to avoid",
    itemsHeading: "The nine mistakes, and the fix for each",
    items: [
      ["Mistake 1", "Letting calls go to voicemail", "About one in four calls to home service businesses is never answered. A homeowner with water on the floor does not leave a message. They call the next company on the list. Fix: make sure every call is answered by a person or an AI receptionist, including nights, weekends and while you are on a job."],
      ["Mistake 2", "Answering web leads tomorrow", "In a test of 2,241 US companies, the average reply to a web lead took 42 hours and 23% never replied. Fix: reply to every form, text and message within minutes, automatically if you have to, and follow with a real call."],
      ["Mistake 3", "Treating reviews as a someday project", "Nearly half of consumers will not use a business with fewer than 20 reviews, and most only care about reviews from the last three months. Fix: ask for a review after every finished job, every time, by text."],
      ["Mistake 4", "Leaving reviews unanswered", "89% of consumers expect the owner to respond. Silence under a bad review looks like agreement, and silence under a good one looks like nobody is there. Fix: answer every review within a few days, in your own voice."],
      ["Mistake 5", "Buying shared leads", "A lead marketplace sells the same homeowner to several contractors at once, so you pay to enter a race to the bottom on price. Fix: put the money into your own website, your Google Business Profile and ads in your own name, where every lead is yours alone."],
      ["Mistake 6", "Letting an agency own your accounts", "If the website, the ad accounts or the phone numbers are in someone else's name, you start over the day you leave. Fix: everything in your company's name, on your card, with the agency added as a manager."],
      ["Mistake 7", "A website built for a desk, not a driveway", "Most homeowners look you up on a phone, often standing next to the problem. A slow page, a buried phone number or a long form sends them back to the search results. Fix: fast on a phone, tap-to-call at the top, reviews on every page."],
      ["Mistake 8", "One page for everything you do", "Google and AI assistants match a page to a question. One services page cannot rank for water heater repair in Mesa and drain cleaning in Chandler. Fix: a page per service and per city you actually serve, each with real detail."],
      ["Mistake 9", "Not knowing which marketing made the phone ring", "If you cannot say what last month's ad spend produced in booked jobs, you are guessing. Fix: a tracked phone number per source and a CRM that records where each job came from and what it was worth."],
    ],
    cta: ["See which of the nine you are making", "The free audit checks your website, Google profile, reviews and how fast your leads get answered, and shows you where jobs are leaking."],
    faqHeading: "Questions about home service marketing mistakes",
    faq: [
      ["What is the biggest marketing mistake home service companies make?", "Not answering the phone. Research from Invoca found that 27% of calls to home service businesses go unanswered. Marketing that makes the phone ring is wasted if the call reaches voicemail, because most urgent callers move on to the next company instead of leaving a message."],
      ["How fast should a contractor respond to a new lead?", "Within minutes. A Harvard Business Review study of 1.25 million sales leads found that companies responding within an hour were nearly seven times as likely to qualify the lead as those responding an hour later, and more than 60 times as likely as those that waited a day or more."],
      ["How many Google reviews does a home service company need?", "At least 20, and recent ones. BrightLocal's 2026 survey found that 47% of consumers will not use a business with fewer than 20 reviews, 74% look for reviews from the last three months, and 31% will only use a business rated 4.5 stars or higher."],
      ["Are shared lead services worth it for contractors?", "They can fill a gap, but they are an expensive habit. The same homeowner is sold to several contractors, so you compete on speed and price for a lead you do not own. Leads from your own website, Google Business Profile and ads belong only to you and keep coming after the month ends."],
      ["Who should own a contractor's website and ad accounts?", "The contractor. The website, domain, ad accounts, phone numbers and customer list should all be in your company's name and on your card. An agency should be a manager on those accounts, never the owner, so you keep everything if you change providers."],
      ["How do I know which marketing is working?", "Give every source its own tracked phone number and record each lead and job in a CRM. Then you can see booked jobs, job value and cost by source each month, instead of judging by how busy the phone felt."],
    ],
    image: "marketing-mistakes.png",
    imageAlt: "A llama in sunglasses beside the headline: 9 marketing mistakes that cost home service companies jobs",
  },
  {
    slug: "what-top-companies-do",
    name: "What top companies do differently",
    title: "What the Best-Run Home Service Companies Do Differently",
    description: "Eight habits that the busiest home service companies share: how they answer, follow up, earn reviews, get found on Google and AI search, and track every job.",
    h1: "What the best-run home service companies do differently",
    lede: "The companies with full calendars are rarely the cheapest or the biggest spenders. They run a few simple habits without exception. Here are the eight that matter most, and how to copy them.",
    summary: "The best-run home service companies answer every call, reply to every lead in minutes, ask every customer for a review, answer every review, own all of their accounts, and know what each marketing dollar produced. None of it is complicated. What sets them apart is that it happens every time, because it is built into a system instead of left to memory.",
    facts: [
      "Every call answered, day or night",
      "Every lead gets a reply in minutes",
      "A review request after every finished job",
      "Booked jobs tracked back to the source that produced them",
    ],
    statsHeading: "Why these habits pay",
    stats: [S.readReviews, S.respond, S.aiSearch],
    itemsKicker: "What the pros do",
    itemsHeading: "Eight habits of companies with full calendars",
    items: [
      ["Habit 1", "They answer every call", "A person or an AI receptionist picks up on the first few rings, at 2 PM and at 2 AM, and books the job or takes a proper message. Across the industry about one call in four goes unanswered, so this habit alone puts a company ahead."],
      ["Habit 2", "They reply in minutes, not hours", "Every form, text and missed call gets an immediate text or email, then a call. Companies that respond within the hour are about seven times more likely to turn a lead into a real conversation."],
      ["Habit 3", "They ask for the review every single time", "The request goes out by text when the job is marked done, not when someone remembers. That is how a profile stays above 20 reviews with a steady supply from the last three months, which is what buyers look for."],
      ["Habit 4", "They answer every review", "A thank-you under the good ones and a calm, specific reply under the bad ones. 89% of consumers expect it, and future customers read the replies as closely as the reviews."],
      ["Habit 5", "They treat the Google Business Profile like a storefront", "Current hours, real photos from real jobs, every service listed, questions answered. For a local company the profile is seen far more often than the website."],
      ["Habit 6", "They write for AI search as well as Google", "45% of consumers now use AI tools to find local businesses. The pros publish clear pages per service and per city, with plain answers to common questions and structured data, so ChatGPT, Gemini and Google can read and recommend them."],
      ["Habit 7", "They own everything", "Website, domain, ad accounts, phone numbers and customer list are in the company's name. Agencies and freelancers are managers on those accounts. Changing a provider never means starting over."],
      ["Habit 8", "They know their numbers", "Each source has its own tracked phone number, and the CRM records where every job came from and what it was worth. Budget goes up where the return is and down where it is not, month by month."],
    ],
    cta: ["Find out how many of the eight you already do", "The free audit scores your website, Google profile, reviews and lead response against these habits and shows you what to fix first."],
    faqHeading: "Questions about how top home service companies market",
    faq: [
      ["What do successful home service companies do differently?", "They are consistent. They answer every call, reply to every lead within minutes, request a review after every job, respond to every review, keep their Google Business Profile current, own their accounts and track every job back to its source. The habits are simple; the difference is that they happen every time."],
      ["Do the best contractors spend more on advertising?", "Not necessarily. Many spend about the same and get more from it, because fewer leads are lost to voicemail, slow replies and weak reviews. Fixing how leads are handled usually pays back before raising the ad budget does."],
      ["How do top companies get so many reviews?", "They ask every customer, automatically, right after the job, usually by text with a direct link. BrightLocal's 2026 survey found 74% of consumers look for reviews from the last three months, so a steady flow matters more than a large old total."],
      ["Should a home service company respond to every review?", "Yes. 89% of consumers expect business owners to respond to reviews, according to BrightLocal's 2026 survey. A short thank-you on positive reviews and a calm, factual reply on negative ones both show future customers that someone is paying attention."],
      ["How do home service companies show up in ChatGPT and other AI search?", "AI assistants draw on your website, your Google Business Profile and your reviews. Clear pages for each service and city, direct answers to common questions, accurate business details and structured data make it easier for them to understand and recommend a company."],
      ["What should a home service company track every month?", "Calls and leads by source, how many were answered, how fast leads were contacted, booked jobs, the value of those jobs and what each source cost. Those few numbers show where to add budget and where to cut."],
    ],
    image: "what-top-companies-do.png",
    imageAlt: "A llama in sunglasses beside the headline: What the best-run home service companies do differently",
  },
  {
    slug: "home-service-marketing-statistics",
    name: "Home service marketing statistics",
    title: "Home Service Marketing Statistics for 2027: Calls, Leads, Reviews and AI Search",
    description: "Eleven sourced statistics every home service business owner should know for 2027: missed calls, lead response time, online reviews and AI search, with what each one means.",
    h1: "Home service marketing statistics for 2027",
    lede: "Eleven numbers about calls, leads, reviews and AI search, each with its source and what it means for a company that sends trucks to homes. No guesses and no numbers without a source.",
    summary: "Three things decide most home service jobs before price comes up: whether the call was answered, how fast the lead got a reply, and what the reviews look like. About 27% of calls to home service businesses go unanswered, a reply within an hour makes a lead about seven times more likely to qualify, and 97% of consumers read reviews for local businesses. AI assistants are now a mainstream way to find a local company.",
    facts: [
      "27% of calls to home service businesses are not answered",
      "97% of consumers read reviews for local businesses",
      "47% will not use a business with fewer than 20 reviews",
      "45% now use AI tools for local recommendations, up from 6%",
    ],
    statsHeading: "The eleven numbers",
    stats: [S.unanswered, S.sevenTimes, S.fortyTwoHours, S.neverRespond, S.readReviews, S.alwaysRead, S.fourFive, S.twentyReviews, S.recent, S.respond, S.aiSearch],
    itemsKicker: "What to do with them",
    itemsHeading: "Four moves the numbers point to",
    items: [
      ["Phones", "Answer every call", "With about one call in four unanswered across the industry, simply picking up, with a person or an AI receptionist, is the cheapest growth available."],
      ["Speed", "Reply in minutes", "The gap between a reply within the hour and a reply the next day is the gap between a conversation and a lost lead. Automate the first reply."],
      ["Reviews", "Stay above 20, recent, and 4.5", "Ask after every job and answer every review. Those three thresholds are where buyers draw the line."],
      ["AI search", "Be readable by machines", "Clear service and city pages, direct answers to common questions, and structured data help AI assistants find and recommend you."],
    ],
    cta: ["See your own numbers", "The free audit shows how your company measures up on calls, lead response, reviews and search, next to the benchmarks on this page."],
    faqHeading: "Questions about home service marketing statistics",
    faq: [
      ["What percentage of calls do home service businesses miss?", "Invoca's research found that 27% of calls to home service businesses are not answered. Other benchmarks vary with how a missed call is defined, but all of them show a meaningful share of callers never reaching anyone."],
      ["How quickly do companies respond to online leads?", "Slowly. A Harvard Business Review audit of 2,241 US companies found 37% responded to a web lead within an hour, 23% never responded, and the average response time among those that did was 42 hours. The study dates from 2011 and remains the most cited research on lead response time."],
      ["What percentage of consumers read online reviews for local businesses?", "97%, according to BrightLocal's Local Consumer Review Survey 2026. 41% say they always read reviews, up from 29% the year before."],
      ["What star rating do customers expect from a local business?", "BrightLocal's 2026 survey found 31% of consumers will only use a business with 4.5 stars or more. It also found 47% will not use a business with fewer than 20 reviews."],
      ["Are people using AI to find local businesses?", "Yes. BrightLocal's 2026 survey found 45% of consumers use AI tools such as ChatGPT and Gemini for local business recommendations, up from 6% a year earlier, which makes AI the third most used source."],
      ["Where do these statistics come from?", "Every number on this page links to its source: BrightLocal's Local Consumer Review Survey 2026 (1,002 US adults), Invoca's research on home service calls, and the Harvard Business Review study The Short Life of Online Sales Leads. The page is reviewed and updated when new editions are published."],
    ],
    image: "home-service-marketing-statistics.png",
    imageAlt: "A llama in a lab coat beside the headline: Home service marketing statistics for 2027",
  },
  {
    slug: "rank-in-ai-search",
    name: "Ranking in AI search",
    title: "How to Rank Your Local Business in AI Search (ChatGPT, Gemini, Google AI)",
    description: "How a local business gets recommended by ChatGPT, Gemini, Perplexity and Google's AI answers. Twelve methods for local home service businesses, the research behind them, and where AI search is heading.",
    h1: "How to rank your local business in AI search",
    lede: "Homeowners have started asking ChatGPT, Gemini and Google's AI who to hire, and the assistant answers with two or three names. This guide is for local business owners, written with local home service businesses in mind. It covers how those names get picked, twelve things that put your company among them, and what the research says about where this is going.",
    summary: "To rank in AI search, a local business needs a website that states plainly what it does and where, a page for each service and city, direct answers to common questions, structured data, a steady flow of recent reviews, consistent business details across the web, and mentions on trusted local sites. AI assistants read those sources, and research shows they recommend only a small share of local businesses, so the local businesses that do this work early take most of the recommendations. The same steps apply to any local business, and they matter most for local home service businesses, where the customer needs someone today.",
    facts: [
      "45% of consumers now use AI tools for local business recommendations, up from 6% a year earlier",
      "ChatGPT recommends about 1.2% of local business locations",
      "58% of ChatGPT's local sources are the businesses' own websites",
      "Pages with sources and statistics can gain up to 40% more visibility in AI answers",
    ],
    statsHeading: "AI search for local businesses, in numbers",
    stats: [S.aiSearch, S.aiTrust, S.onePointTwo, S.overlap, S.websites, S.aiSummaries, S.halfClicks, S.ctr, S.geo],
    itemsKicker: "The methods",
    itemsHeading: "Twelve ways to rank your local business in AI search",
    items: [
      ["Method 1", "Make your website the source of truth", "In BrightLocal's test of 800 local searches, 58% of the sources ChatGPT showed were the businesses' own websites. Say on the site, in plain text, what you do, where you do it, your hours, your license and how to reach you. An assistant cannot recommend what it cannot read."],
      ["Method 2", "Give every service and every city its own page", "People ask assistants specific things: who fixes tankless water heaters in Gilbert, who does same-day AC repair in Mesa. A page that answers exactly that question gets used. One general services page does not."],
      ["Method 3", "Answer real questions, answer first", "Write the questions customers actually ask and put a direct answer in the first sentence, then the detail. Cost ranges, how long a job takes, repair or replace, what counts as an emergency. Assistants lift clear answers almost word for word."],
      ["Method 4", "Add structured data", "Structured data is a label on the page, invisible to visitors, that tells a machine this is a business, these are its services, this is its service area, and these are its questions and answers. It removes the guessing."],
      ["Method 5", "Back up what you say", "A Princeton-led study found that adding sources, statistics and quotations raised a page's visibility in AI answers by up to 40%. Use real numbers: years in business, jobs completed, response time, warranty length, license number."],
      ["Method 6", "Earn reviews steadily, and ask for detail", "82% of consumers read the AI summaries of reviews. Those summaries are built from what reviewers wrote, so a review that names the job, the city and the technician teaches the assistant what you are good at. Recent reviews matter most."],
      ["Method 7", "Complete your Google Business Profile", "Google's AI answers draw on Google's own business listings. Fill in every service, service area, hours and photo, and keep them current. An incomplete profile gives the AI less to say about you."],
      ["Method 8", "Keep your details identical everywhere", "Name, address, phone number and hours should match exactly on your site, Google, Bing, Yelp, Facebook and every directory. When sources disagree, an assistant has less reason to trust any of them."],
      ["Method 9", "Get mentioned on other trusted sites", "In the same BrightLocal test, 27% of ChatGPT's local sources were mentions on other sites and 15% were directories. Local news, trade associations, supplier dealer pages, the chamber of commerce and good directories all count."],
      ["Method 10", "Do not forget Bing", "ChatGPT's web search has leaned on Bing's index, and most contractors have never claimed their Bing Places listing. It is free and takes a few minutes."],
      ["Method 11", "Let AI read the site, and keep it fast", "Make sure your site does not block AI crawlers, loads quickly, and has its important content as real text, not inside images or videos. If the phone number only exists in a picture, a machine may never find it."],
      ["Method 12", "Check what the assistants say about you", "Once a month, ask ChatGPT, Gemini, Perplexity and Google the questions your customers ask, and note who gets named and what is said about you. Fix what is wrong at the source it came from."],
    ],
    extra: [
      {
        id: "why",
        kicker: "Why it pays",
        heading: "What ranking in AI search is worth to a local business",
        sub: "Being named by an assistant is different from ranking on a results page.",
        cards: [
          ["A short list, not a long page", "A results page shows ten links and a map. An assistant names two or three companies. In SOCi's study ChatGPT recommended about 1.2% of local business locations, so a recommendation puts you in very small company."],
          ["It arrives with trust attached", "42% of consumers trust AI platforms as much as traditional reviews. A homeowner who is told to call you has already been given the reasons."],
          ["It replaces clicks you are losing", "When Google shows an AI summary, about half as many searchers click a normal result, according to Pew Research Center. The traffic that used to come from ranking first is moving into the answer."],
          ["Google rankings do not carry over", "SOCi found only a 45% overlap between brands that do well in local search and brands that appear in AI recommendations. A competitor who ranks below you today can be the one the assistant names."],
          ["Early work compounds", "Reviews, mentions and useful pages take months to build and are hard to copy quickly. Companies that start now are setting the answers that assistants repeat."],
          ["It helps regular search too", "Clear pages, direct answers, structured data, reviews and consistent listings are also what Google's ordinary results reward. Nothing here is wasted if AI search grows more slowly than expected."],
        ],
      },
      {
        id: "outlook",
        kicker: "Where this is going",
        heading: "The outlook for AI search, as we read it",
        sub: "The numbers above are measured. This section is our view of what they point to.",
        cards: [
          ["More answers, fewer clicks", "Use of AI tools for local recommendations went from 6% to 45% of consumers in a year. We expect AI answers on a growing share of local searches, and fewer visits to websites as a result."],
          ["From recommending to booking", "Assistants are starting to act for people, not only answer them. The next step is an assistant that checks availability and books the visit. Companies with online booking and a phone that is always answered will be the ones it can book."],
          ["Reviews read by machines", "Buyers increasingly meet reviews as an AI summary. Detailed, recent, honest reviews will matter more, and a star rating alone will matter less."],
          ["The basics do not change", "Whatever the assistant, it will still need to know who you are, what you do, where, and whether customers were happy. A company that is clear, consistent and well reviewed is ready for the next tool too."],
        ],
      },
    ],
    cta: ["See what AI says about your company", "The free audit checks how your company shows up in Google and in AI assistants, what they can and cannot read about you, and what to fix first."],
    faqHeading: "Questions about ranking a local business in AI search",
    faq: [
      ["How do I rank my local business in AI search?", "Give the assistants clear material to read. Publish a page for each service and city you serve, answer common customer questions directly, add structured data, keep your name, address and phone identical across the web, earn recent detailed reviews, and get mentioned on trusted local sites and directories. BrightLocal found 58% of ChatGPT's local sources were business websites, so start with your own site."],
      ["Do people really use AI search to find a local business?", "Yes. BrightLocal's Local Consumer Review Survey 2026 found 45% of consumers use AI tools such as ChatGPT for local business recommendations, up from 6% a year earlier. That makes AI the third most used source, behind Google and Facebook."],
      ["Is ranking in AI search different from local SEO?", "It builds on the same foundation but it is not the same. SOCi's 2026 study found only a 45% overlap between brands that perform well in traditional local search and those that appear in AI recommendations. AI assistants weigh clear answers, facts, reviews and mentions across the web more heavily than classic ranking signals alone."],
      ["What is generative engine optimization?", "Generative engine optimization, often shortened to GEO, is the practice of making content easy for AI assistants to find, understand and cite. A study presented at KDD 2024 found that adding sources, statistics and quotations could raise a page's visibility in AI answers by up to 40%."],
      ["Does structured data help with AI search?", "It helps machines understand a page without guessing. Structured data labels your business details, services, service area, reviews and questions and answers. It is not a guarantee of being recommended, but it removes a common reason for being misunderstood or skipped."],
      ["Do reviews affect what AI says about my local business?", "Yes. Assistants and Google's AI summaries draw on review text. BrightLocal found 82% of consumers read AI summaries of reviews. Reviews that mention the specific job, the city and the experience give the AI more accurate things to say."],
      ["How long does it take a local business to show up in AI answers?", "It varies. Fixes to your website and listings can be picked up within weeks, because assistants that search the web read current pages. Reviews and mentions on other sites build over months. There is no way to pay an assistant for a recommendation."],
      ["Does this work for a local home service business like plumbing, HVAC or roofing?", "Yes, and it matters most there. Home service customers often need someone the same day, so they act on the first two or three names an assistant gives. A local home service business with a page for each service and city, recent detailed reviews and consistent listings gives the assistant what it needs to name it."],
      ["How do I check whether AI recommends my company?", "Ask. Put the questions your customers would ask into ChatGPT, Gemini, Perplexity and Google, for example the best company for your service in your city, and see who is named and what is said. Repeat monthly, because answers change."],
    ],
    visuals: "ai",
    banner: { src: "rank-in-ai-search-banner.png", alt: "A phone-style chat where someone asks an AI assistant for a plumber and the assistant recommends one company, beside a llama in a lab coat", width: 1600, height: 800 },
    image: "rank-in-ai-search.png",
    imageAlt: "A llama in a lab coat beside a chat where an AI assistant recommends a plumber, with the headline: Your next customer just asked AI for a plumber",
  },
  ...JAN_2027_GUIDES,
];

export const GUIDE_BY_SLUG: Record<string, GuideDetail> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));
