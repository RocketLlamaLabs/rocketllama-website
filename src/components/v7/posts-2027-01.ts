// Blog posts for the first week of January 2027: their copy, and the reader
// help that turns each list into an article. guides-data.ts and
// post-extras.ts merge these in, so the template and structured data treat
// them like every other post. Every statistic names its source and links to
// it. Where a figure comes from one company's own campaigns, the copy says so.

import type { GuideDetail, GuideStat } from "@/components/v7/guides-data";
import type { ItemExtra, PostLayout, PostProse } from "@/components/v7/post-extras";

const CALLS99 = { source: "99 Calls, Local Services Ads cost per lead by industry, Q1 2026", url: "https://99calls.com/blog/lsa-cost-per-lead-by-industry-for-service-contractors" };
const GOOGLE_LEADS = { source: "Google, Local Services Help: How leads work", url: "https://support.google.com/localservices/answer/7195435?hl=en" };
const GOOGLE_CREDITS = { source: "Google, Local Services Help: About automated lead credits", url: "https://support.google.com/localservices/answer/15100654?hl=en" };
const GARTNER = { source: "Gartner, 2025 CMO Spend Survey", url: "https://www.gartner.com/en/newsroom/press-releases/2025-05-12-gartner-2025-cmo-spend-survey-reveals-marketing-budgets-have-flatlined-at-seven-percent-of-overall-company-revenue" };
const CALLRAIL = { source: "CallRail, Home services marketing statistics, 2026", url: "https://www.callrail.com/blog/home-services-marketing-statistics" };
const HOOK = { source: "Hook Agency, Marketing budget calculator", url: "https://hookagency.com/marketing-budget-allocation-suggestions-calculator/" };
const FTC = { source: "Federal Trade Commission, January 23, 2023", url: "https://www.ftc.gov/news-events/news/press-releases/2023/01/ftc-order-requires-homeadvisor-pay-72-million-stop-deceptively-marketing-its-leads-home-improvement" };
const HBR = { source: "Harvard Business Review, The Short Life of Online Sales Leads, 2011", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" };
const INVOCA = { source: "Invoca, 2024", url: "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses" };

const lsaLead = (value: string, trade: string, meaning: string): GuideStat => ({
  value,
  text: `was the average cost of ${/^(e|HVAC)/.test(trade) ? "an" : "a"} ${trade} lead from Local Services Ads in one lead company's US campaigns, January to March 2026.`,
  meaning,
  ...CALLS99,
});

export const JAN_2027_GUIDES: GuideDetail[] = [
  {
    slug: "local-services-ads-cost",
    name: "Local Services Ads cost",
    title: "Google Local Services Ads Cost: What a Lead Costs and How to Rank Higher",
    description: "What a Google Local Services Ads lead costs by trade, exactly what Google charges you for, and eight ways to rank higher and pay less per booked job. With sources.",
    h1: "Google Local Services Ads: what a lead costs and how to rank higher",
    lede: "Local Services Ads are the listings at the very top of Google with a badge and a phone number. You pay for each lead, not each click. Here is what a lead costs, what counts as one, and how to get more of them for less.",
    summary: "With Local Services Ads you pay per lead. In one lead company's 2026 campaigns the average was about $36 for an electrical lead, $57 for plumbing, $66 for roofing and $76 for HVAC. Your own price depends on your area, the job type, the kind of lead and how you bid. Google ranks the ads by an auction that weighs your bid and the quality of your profile: your rating, your number of reviews, how fast you respond and your photos. The cheapest way up the list is to answer every call.",
    facts: [
      "You pay per lead, not per click",
      "About $57 for a plumbing lead and $76 for HVAC in one set of 2026 campaigns",
      "A missed call counts as a lead if the caller waits more than 20 seconds",
      "Rating, review count, response time and photos all affect your rank",
    ],
    statsHeading: "What a lead costs, and what counts as one",
    stats: [
      lsaLead("$35.70", "electrical", "Electrical was the cheapest of the main trades in this data."),
      lsaLead("$56.90", "plumbing", "If one lead in three becomes a job, that is about $170 of advertising per booked plumbing job."),
      lsaLead("$65.80", "roofing", "Roofing leads cost more, and one job is worth far more."),
      lsaLead("$76.45", "HVAC", "The highest of the four. It only makes sense if someone answers every one."),
      { value: "20 seconds", text: "is how long a caller must stay on the line for a call you miss during business hours to be charged as a lead.", meaning: "A call you miss can still be a call you pay for.", ...GOOGLE_LEADS },
      { value: "15 days", text: "is the window in which a repeat contact from the same customer is not charged again.", meaning: "A customer who calls back the next day is still one lead, not two.", ...GOOGLE_LEADS },
      { value: "30 days", text: "is how long Google says it usually takes for a lead credit to reach your account balance.", meaning: "Credits are automatic now. You cannot dispute a lead by hand, so set your services and areas carefully.", ...GOOGLE_CREDITS },
    ],
    itemsKicker: "How to rank higher",
    itemsHeading: "Eight ways to rank higher and pay less per job",
    items: [
      ["Step 1", "Answer every call", "Google says missed calls may hurt your responsiveness, which is part of how the ads are ranked. A missed call can also be charged as a lead if the caller waits more than 20 seconds. Fix: cover every hour your ad runs with a person or an AI receptionist, and set your ad hours to the hours you can answer."],
      ["Step 2", "Reply to messages in minutes", "Average response time is one of the profile qualities Google names. Message leads are usually cheaper than phone leads, so a fast reply here is the best value in the account. Fix: turn on notifications for the Local Services app and decide who replies within five minutes."],
      ["Step 3", "Ask for a review after every job", "Your rating and your number of reviews are both named by Google as ranking factors. Reviews also decide whether a customer picks you over the two ads beside yours. Fix: send the review link by text when each job is marked done."],
      ["Step 4", "Add real photos", "Google says profiles with high-quality images may rank higher. A profile with no photos also looks unfinished beside one with a crew and a truck. Fix: add photos of your team, your trucks and finished jobs, and refresh them every few months."],
      ["Step 5", "List only the jobs and areas you want", "Google no longer gives credits for leads you mark as a job type or an area you do not serve. Anything ticked in your profile is a lead you will pay for. Fix: go through the job types and service areas line by line and untick what you would turn down."],
      ["Step 6", "Set a bid you can afford", "Your bid is the most you are willing to pay for a lead, and the price also moves with your area, the job type and the kind of lead. Fix: work out what a booked job is worth to you, then set the bid and the monthly budget from that number instead of guessing."],
      ["Step 7", "Pause instead of ignoring leads", "When the schedule is full, unanswered leads cost money and hurt your responsiveness at the same time. Google lets you pause the ad whenever you are too busy. Fix: pause on the days you cannot take new work and switch back on when you can."],
      ["Step 8", "Track booked jobs, not leads", "A $40 lead that never books is expensive. A $90 lead that turns into a $6,000 job is cheap. Fix: record every lead in a CRM with its source and its outcome, and judge the ads each month by cost per booked job."],
    ],
    cta: ["See what your leads really cost", "The free audit looks at your Google profile, your reviews and how fast your calls and messages get answered, which are the same things Google ranks your ads on."],
    faqHeading: "Questions about Local Services Ads",
    faq: [
      ["How much do Google Local Services Ads cost?", "You pay per lead, and the price varies. Google says lead prices depend on your location, the job type, the type of lead and how you bid. As a guide, one lead company's US campaigns from January to March 2026 averaged $35.70 per electrical lead, $56.90 for plumbing, $65.80 for roofing and $76.45 for HVAC."],
      ["What counts as a lead that Google charges for?", "According to Google's help pages, you are charged when you answer a call or call the customer back and speak with them, when you receive a text message, email or voicemail, when you receive a booking request, and when you miss a call during business hours and the caller stays on the line for more than 20 seconds."],
      ["Can I dispute a bad lead?", "Not by hand. Google now reviews leads automatically and credits the ones it judges invalid or low quality, usually within 30 days. It no longer credits leads for a job type or an area you do not serve, so the settings in your profile matter more than they used to."],
      ["How does Google decide which Local Services Ad shows first?", "By an auction. Google says it considers your bid and the overall quality of your profile, including your rating, your number of reviews, your average response time and your photos. It also looks at the customer's search: the service they asked for, the time and their location."],
      ["Is Google Guaranteed still a thing?", "Google has replaced its earlier badges with a single Google Verified badge for all Local Services advertisers. It has also ended the money-back guarantee that came with the old Google Guaranteed badge. Customers could only request reimbursement for services booked before December 7, 2025."],
      ["Are Local Services Ads better than regular Google Ads?", "They do different jobs. Local Services Ads charge per lead and sit at the top of the page with your reviews showing, which suits urgent work. Regular search ads charge per click and let you choose keywords and send people to your own website. Most companies start with Local Services Ads and add search ads once their calls are answered and tracked."],
      ["Do Local Services Ads work without many reviews?", "They can run, but they are harder to win with. Rating and review count are part of how Google ranks the ads, and customers compare the review counts side by side. Build reviews first or alongside, not later."],
    ],
    image: "local-services-ads-cost.png",
    imageAlt: "A llama in sunglasses and a man in sunglasses, from the post about what a Google Local Services Ads lead costs",
  },
  {
    slug: "marketing-budget",
    name: "Marketing budget",
    title: "How Much Should a Home Service Company Spend on Marketing?",
    description: "A plain way to set a marketing budget for a plumbing, HVAC, roofing or electrical company: the common percentages, where they come from, and how to work out your own number from booked jobs.",
    h1: "How much should a home service company spend on marketing?",
    lede: "Every owner hears a different percentage. Most of those numbers come from agencies, and none of them knows your margins. Here is what the published figures really say, and a better way to set the number yourself.",
    summary: "There is no official figure. Agencies that publish guidance say anything from 5 to 20 percent of revenue, and large companies in Gartner's survey spend 7.7 percent. A percentage is a ceiling to check against, not a plan. The better method is to work backwards: decide how many more jobs you want, work out what a booked job costs you on each channel, and fund the channels that book jobs for the least. Fix what leaks first, because budget spent sending calls to voicemail is wasted.",
    facts: [
      "Published guidance runs from 5 to 20 percent of revenue, mostly from agencies",
      "Large companies spend 7.7 percent of revenue on marketing",
      "72 percent of home service businesses plan to spend more in 2026",
      "Set the budget from cost per booked job, not from a percentage",
    ],
    statsHeading: "What the published numbers say",
    stats: [
      { value: "7.7%", text: "of company revenue goes to marketing at the large companies in Gartner's 2025 survey of 402 marketing leaders.", meaning: "Most of those companies have revenue above $1 billion. It is a reference point, not a target for a ten-truck shop.", ...GARTNER },
      { value: "5-10%", text: "of annual revenue is the range one home service marketing agency says most experts recommend for steady growth.", meaning: "A common rule of thumb. It comes from an agency, which earns more when you spend more.", ...HOOK },
      { value: "72%", text: "of home services businesses plan to increase their marketing budgets in 2026, according to CallRail.", meaning: "Your competitors are likely spending more this year. CallRail's page does not give the survey size.", ...CALLRAIL },
      { value: "27%", text: "of calls to home service businesses are not answered.", meaning: "Before you add budget, check how much of the current budget ends in voicemail.", ...INVOCA },
    ],
    itemsKicker: "Set your number",
    itemsHeading: "Six steps to a budget you can defend",
    items: [
      ["Step 1", "Start with the jobs you want, not a percentage", "A percentage of last year's revenue tells you what you can afford. It does not tell you what you need. Fix: write down how many more booked jobs a month you want and what an average job is worth. That is the goal the budget has to buy."],
      ["Step 2", "Work out what a booked job costs today", "Most owners know what they spend and roughly how busy they were. Few know the cost of one booked job by source. Fix: for each channel, divide last quarter's spend by the jobs it booked. If you cannot, tracking is the first thing to buy."],
      ["Step 3", "Stop the leaks before adding money", "About one in four calls to home service businesses is never answered. Raising the ad budget while calls go to voicemail buys more missed calls. Fix: make sure every call and form gets a reply within minutes, then judge whether you need more leads at all."],
      ["Step 4", "Fund what you own first", "A website, a Google Business Profile and reviews keep working after the month ends. Ads and bought leads stop the day you stop paying. Fix: put the first dollars into the things you own, then use ads to fill the gap between what those produce and your goal."],
      ["Step 5", "Do the arithmetic for the gap", "Say you want 20 more jobs a month, you book one lead in three, and a lead costs $60. You need 60 leads, so about $3,600 a month. Those are example numbers. Fix: run the same sum with your own close rate and lead cost, then check the total against 5 to 10 percent of revenue as a sanity test."],
      ["Step 6", "Review monthly and move money", "A budget set in January and never looked at again is how companies keep paying for channels that stopped working. Fix: once a month, line up cost and booked revenue by channel, and move budget from the worst to the best."],
    ],
    cta: ["Find out where your budget is leaking", "The free audit checks your website, your Google profile, your reviews and how fast your leads get answered, so you know what to fix before you spend more."],
    faqHeading: "Questions about marketing budgets",
    faq: [
      ["What percent of revenue should a contractor spend on marketing?", "There is no official figure. Agencies that publish guidance quote anywhere from 5 to 10 percent for steady growth up to 10 to 20 percent, and Gartner's 2025 survey found large companies spend 7.7 percent. Use a percentage as a check, and set the real number from how many jobs you want and what a booked job costs you."],
      ["Does the Small Business Administration recommend 7 to 8 percent?", "That figure is repeated on many websites and credited to the Small Business Administration, usually for companies under $5 million in sales with healthy margins. We could not find it on sba.gov, so we treat it as a rule of thumb and not as official guidance."],
      ["How much should a new home service company spend on marketing?", "Usually more, as a share of revenue, than an established one, because it has no repeat customers or reviews yet. The method is the same: decide how many jobs you need, work out the cost of a booked job, and start with the things you own, such as your website, Google Business Profile and reviews."],
      ["What should a marketing budget include?", "Everything it takes to produce a booked job: ad spend, lead fees, the website, Google Business Profile and review tools, call tracking and the CRM, and the agency or staff time to run them. Leaving out the tools makes ads look cheaper than they are."],
      ["Should I cut marketing in the slow season?", "Cutting everything usually makes the next slow season worse. A better approach is to keep the things you own running all year, since they cost the same either way, and move ad budget toward the services people still need in the quiet months."],
      ["How do I know if my marketing budget is working?", "Look at cost per booked job and revenue by source each month. If you cannot name the source of your last ten jobs, the first fix is tracking: a phone number per source and a CRM that records where each job came from."],
    ],
    image: "marketing-budget.png",
    imageAlt: "A llama in sunglasses and a man in sunglasses, from the post about how much a home service company should spend on marketing",
  },
  {
    slug: "angi-thumbtack-leads",
    name: "Angi and Thumbtack leads",
    title: "Are Angi and Thumbtack Leads Worth It? Costs and What to Do Instead",
    description: "How lead services such as Angi and Thumbtack charge contractors, what to check before you pay for another lead, and how to build leads you own. With sources.",
    h1: "Are Angi and Thumbtack leads worth it? What they cost and what to do instead",
    lede: "Lead services can fill a slow week. They can also become the most expensive habit in the business. Here is how to tell which one you have, and how to rely on them less.",
    summary: "Lead services are worth it only if your cost per booked job says so, and most owners have never worked that number out. You pay for the lead, not the job. On Angi, one homeowner request can produce more than one lead, and the monthly budget is not a hard cap. The companies that do well treat these services as a top-up: they answer within minutes, track every lead to a booked job, and put most of their money into a website, a Google profile and reviews that they own.",
    facts: [
      "You pay for the lead whether or not you win the job",
      "On Angi, a single request can result in multiple leads",
      "Angi's monthly budget is an estimate, not a hard cap",
      "Judge every lead source by cost per booked job",
    ],
    statsHeading: "What is worth knowing before you pay",
    stats: [
      { value: "$7.2 million", text: "is the amount a 2023 Federal Trade Commission order required HomeAdvisor, part of Angi, to pay over claims about the quality and source of its leads.", meaning: "The FTC alleged that many leads did not match the services or areas contractors had asked for.", ...FTC },
      { value: "7x", text: "more likely to qualify a lead when a company responds within an hour instead of an hour later.", meaning: "When more than one company gets the same homeowner, the first real conversation usually wins.", ...HBR },
      { value: "27%", text: "of calls to home service businesses are not answered.", meaning: "A paid lead that reaches voicemail is paid for twice: once to the lead service and once to the competitor who answered.", ...INVOCA },
    ],
    itemsKicker: "Before you pay",
    itemsHeading: "Seven checks before you pay for another lead",
    items: [
      ["Check 1", "Know what you are charged for", "With a lead service you pay when the lead reaches you, not when you win the work. Angi's own billing help says customers who are not on an annual plan are billed weekly for the leads they received. Fix: read the billing page for your plan and write down exactly what triggers a charge."],
      ["Check 2", "Do not treat the budget as a cap", "Angi's billing help says that if you have budget remaining it will still match you with leads, and that this may cause you to spend more than the monthly amount you set. Fix: check the statement every week in the first two months, and lower the budget before you reach your real limit."],
      ["Check 3", "Assume you are not the only one", "Angi's financial reports define a lead as a connection between a homeowner and a pro, and note that a single service request can result in multiple leads. Since January 2025 Angi says homeowners choose which pros they are matched with. Either way, the homeowner is usually talking to more than one company. Fix: call within five minutes, every time."],
      ["Check 4", "Work out cost per booked job", "A $40 lead sounds cheap. If one in eight becomes a job, that job cost $320 before you bought a single part. Fix: for the last three months, divide what you paid each lead service by the jobs it produced, and compare that with your other sources."],
      ["Check 5", "Tighten your job types and areas", "The Federal Trade Commission's 2023 case against HomeAdvisor centered on leads that did not match the services and areas contractors had chosen. Fix: review your profile settings every quarter, and remove any job type or zip code you would turn down."],
      ["Check 6", "Keep the customer after the job", "A lead you paid for becomes far cheaper if that customer calls you directly next time. Fix: put every customer into your own CRM, ask for a review on your Google profile, and follow up before the next season."],
      ["Check 7", "Build the leads you own", "A lead from your own website, Google Business Profile or ads in your own name comes to you alone, and the asset keeps working after the month ends. Fix: move a set share of the lead budget each quarter into your website, profile and reviews until the lead service is a top-up and not the plan."],
    ],
    cta: ["See what it would take to own your leads", "The free audit shows how your website, Google profile and reviews compare with the companies getting calls directly, and what to fix first."],
    faqHeading: "Questions about Angi, Thumbtack and paid leads",
    faq: [
      ["Are Angi leads worth it for contractors?", "They are worth it when your cost per booked job from Angi is lower than from your other sources, and not otherwise. Divide what you paid over three months by the jobs it produced. Many owners find the leads useful as a top-up in slow weeks and too expensive as the main source of work."],
      ["How much do Angi and Thumbtack leads cost?", "Neither publishes a single price list. Prices vary with the type of job and the area, and each service shows your own prices inside your account. Check there, and track what you actually pay per booked job, because that is the number that matters."],
      ["Do Angi leads go to more than one contractor?", "Angi's financial reports say a single service request can result in multiple leads. Angi also says that since January 2025 homeowners choose the pros they are matched with. In practice you should assume the homeowner is in touch with other companies and reply within minutes."],
      ["What did the FTC say about HomeAdvisor?", "In January 2023 the Federal Trade Commission announced an order requiring HomeAdvisor, which is part of Angi, to pay up to $7.2 million. The FTC alleged that HomeAdvisor made false, misleading or unsubstantiated claims about the quality and source of its leads, including that leads would match the services and areas contractors had chosen."],
      ["What is the best alternative to buying leads?", "Leads you own: a website with a page for each service and city, a complete Google Business Profile, a steady flow of reviews, and ads run in your own accounts. They take longer to build, and they keep producing calls after the month ends."],
      ["Should I stop using lead services completely?", "Not overnight. Keep them while you build your own sources, track cost per booked job on both, and reduce the lead budget as your own leads grow. The goal is to choose to use them, not to depend on them."],
      ["Why do some contractors do well with lead services?", "They answer within minutes, they keep their job types and areas tight, and they track every lead to a booked job so they know when to stop. A study in Harvard Business Review found companies that responded within an hour were nearly seven times as likely to qualify a lead as those that waited longer."],
    ],
    image: "angi-thumbtack-leads.png",
    imageAlt: "A llama in sunglasses and a man in sunglasses, from the post about whether Angi and Thumbtack leads are worth it",
  },
];

export const JAN_2027_LAYOUT: Record<string, PostLayout> = {
  "local-services-ads-cost": {
    box: "What to do",
    groups: [
      { heading: "Cost per lead by trade", intro: "These averages come from one lead company's campaigns for US contractors: 3,367 leads and $176,892 of spend from January to March 2026, about $53 a lead across all trades. They are a guide. Your own prices show in your account.", values: ["$35.70", "$56.90", "$65.80", "$76.45"] },
      { heading: "What Google charges for", intro: "Google's help pages spell out what counts as a lead and how credits work. Three details surprise most owners.", values: ["20 seconds", "15 days", "30 days"] },
    ],
    selfCheck: {
      heading: "How many of the eight are you doing?",
      verdicts: [
        [0, "Tick the ones your company does every time. Nobody sees this but you."],
        [3, "There is room to rank higher without raising your bid. Start with the phone."],
        [6, "A solid account. The steps you have not ticked are where the cheaper leads are."],
        [99, "You are running this well. Keep checking cost per booked job each month."],
      ],
    },
  },
  "marketing-budget": {
    box: "What to do",
    groups: [
      { heading: "Percentages, and where they come from", intro: "Three published figures and the people behind them. Read each one with its source in mind.", values: ["7.7%", "5-10%", "72%"] },
      { heading: "The number to check first", intro: "Before the budget goes up, find out how much of it already reaches a person.", values: ["27%"], next: { href: "/blog/marketing-mistakes", title: "Marketing mistakes to avoid", text: "Nine ways companies lose a job before they quote it, starting with the missed call, and the fix for each." } },
    ],
  },
  "angi-thumbtack-leads": {
    box: "What to do",
    groups: [
      { heading: "Three numbers to keep in mind", intro: "One is about the leads themselves. Two are about what happens after a lead reaches you, which you control.", values: ["$7.2 million", "7x", "27%"] },
    ],
    selfCheck: {
      heading: "How many of the seven have you checked?",
      verdicts: [
        [0, "Tick the checks you have really done, with numbers. Nobody sees this but you."],
        [2, "You are paying for leads mostly on trust. Start with cost per booked job."],
        [5, "You know more than most. Finish the list and the decision gets easy."],
        [99, "You are using lead services on your terms. Keep moving budget toward what you own."],
      ],
    },
  },
};

export const JAN_2027_ITEM_EXTRAS: Record<string, ItemExtra[]> = {
  "local-services-ads-cost": [
    { check: "Open your Local Services lead list for last month. Count the leads marked missed.", href: "/services/ai-receptionist", link: "AI receptionist and call tracking" },
    { check: "Send your own ad a message from a personal phone. Time the reply.", href: "/services/crm", link: "CRM with automatic follow-up" },
    { check: "Compare last month's finished jobs with last month's new Google reviews.", href: "/services/review-management", link: "Review management" },
    { check: "Open your profile as a customer would. Note the date of the newest photo.", href: "/services/google-business-profile", link: "Google Business Profile" },
    { check: "Read down your job types and service areas. Count the ones you would turn down.", href: "/services/google-and-meta-ads", link: "Google, Local Services and Meta ads" },
    { check: "Write down what an average booked job is worth, then look at your current bid.", href: "/services/google-and-meta-ads", link: "Google, Local Services and Meta ads" },
    { check: "Look at last month's busiest week. Was the ad still running on days you could not take work?", href: "/services/google-and-meta-ads", link: "Google, Local Services and Meta ads" },
    { check: "Pick your last ten Local Services leads. Note how many became booked jobs.", href: "/services/crm", link: "CRM that tracks every job" },
  ],
  "marketing-budget": [
    { check: "Write the number of extra jobs you want each month on a sticky note. Most owners have never said it out loud.", href: "/free-audit", link: "Get a free audit" },
    { check: "Pick one channel. Divide last quarter's spend by the jobs it booked.", href: "/services/crm", link: "CRM that tracks every job" },
    { check: "Call your own number after hours tonight. Count the rings before anything answers.", href: "/services/ai-receptionist", link: "AI receptionist and call tracking" },
    { check: "List what you would still have if you stopped paying for ads tomorrow.", href: "/services/websites", link: "Websites you own" },
    { check: "Run the sum with your own close rate and lead cost. Compare the total with 5 to 10 percent of revenue.", href: "/services/google-and-meta-ads", link: "Google, Local Services and Meta ads" },
    { check: "Find the date you last moved budget from one channel to another.", href: "/services/crm", link: "CRM that tracks every job" },
  ],
  "angi-thumbtack-leads": [
    { check: "Open your last statement. Find one charge and work out what triggered it.", href: "/services/lead-funnels", link: "Lead funnels you own" },
    { check: "Compare last month's total charges with the monthly budget you set.", href: "/services/lead-funnels", link: "Lead funnels you own" },
    { check: "Look at your last five paid leads. Note the minutes between each lead and your first call.", href: "/services/ai-receptionist", link: "AI receptionist and call tracking" },
    { check: "Divide three months of lead fees by the jobs those leads booked.", href: "/services/crm", link: "CRM that tracks every job" },
    { check: "Read your job types and zip codes. Count the ones you would turn down.", href: "/services/lead-funnels", link: "Lead funnels you own" },
    { check: "Check whether your last five lead-service customers are in your own customer list.", href: "/services/crm", link: "CRM with automatic follow-up" },
    { check: "Search your main service and city. See whether your own site or profile shows before the lead services do.", href: "/services/local-seo-and-ai-search", link: "Local SEO and AI search" },
  ],
};

export const JAN_2027_PROSE: Record<string, { opening: PostProse; closing: PostProse }> = {
  "local-services-ads-cost": {
    opening: {
      kicker: "Why it matters",
      heading: "The top of the page is rented by the lead",
      pull: "The companies paying least are usually the ones answering fastest.",
      paragraphs: [
        "Search for a plumber on your phone and the first thing you see is not a website. It is a row of listings with a badge, a star rating and a phone number. Those are Local Services Ads, and for urgent work they take a large share of the calls before anyone scrolls.",
        "They work differently from every other ad you have bought. You do not pay when someone clicks. You pay when someone gets in touch: a call, a message, a booking request. That sounds safer, and often it is. It also means the bill depends on things most owners never look at, such as what happens to a call nobody picks up.",
        "The price of a lead is only half the story. Google decides who shows first with an auction, and your bid is one input. The others are your rating, how many reviews you have, how fast you respond and whether your profile has photos. Two companies in the same town can pay very different amounts for the same kind of lead.",
        "That is the useful part. The companies paying least are usually the ones answering fastest. Most of the eight steps below cost nothing but attention.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "Fix the phone before you raise the bid",
      pull: "The second is a habit, and it is free.",
      paragraphs: [
        "If the ads feel expensive, the instinct is to change the bid or the budget. Look at the lead list first. Count the missed calls and the messages that waited an hour. Each one was paid for, and each one told Google you are slow to respond.",
        "Then look at reviews. A company with 40 recent reviews and a fast response time can outrank one with a higher bid. The first of those is a setting. The second is a habit, and it is free.",
      ],
    },
  },
  "marketing-budget": {
    opening: {
      kicker: "Why it matters",
      heading: "A percentage is someone else's number",
      pull: "Every one of those figures is true for somebody. None of them was worked out for you.",
      paragraphs: [
        "Ask five people how much to spend on marketing and you will get five percentages. An agency says ten to twenty. A calculator says five to ten. A survey of corporate marketing chiefs says 7.7. Every one of those figures is true for somebody. None of them was worked out for you.",
        "The trouble with a percentage is that it starts from the wrong end. It tells you how much to spend before it asks what you are trying to buy. A company that wants ten more jobs a month and one that wants to double in size should not be spending the same share of revenue, and a company losing a quarter of its calls should fix that before it spends another dollar.",
        "The percentages are still useful, as a check. If your plan needs 25 percent of revenue to work, something in it is wrong. If it needs 2 percent, you are probably counting on luck.",
        "The six steps below go the other way round. They start with the jobs you want and work back to a number you can explain to your accountant.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "Find your cost per booked job",
      pull: "Until you can do that sum, any budget is a guess.",
      paragraphs: [
        "If you take one thing from this, make it step two. Pick your biggest channel, add up what it cost last quarter, and divide by the jobs it booked. Until you can do that sum, any budget is a guess, and a bigger budget is a bigger guess.",
        "Once you have that number for two or three channels, the budget mostly sets itself. You put money where a booked job is cheapest, you stop when the schedule is full, and you check again next month.",
      ],
    },
  },
  "angi-thumbtack-leads": {
    opening: {
      kicker: "Why it matters",
      heading: "You are renting customers",
      pull: "The trouble starts when the top-up becomes the plan.",
      paragraphs: [
        "A lead service is an easy thing to say yes to. There is no website to build and no ad account to learn. You set a budget, the phone starts to ring, and for a new company or a slow month that can be exactly what is needed.",
        "The cost shows up later. You pay for each lead when it arrives, whether or not it turns into work. The homeowner is usually talking to other companies too. And the day you stop paying, the leads stop, with nothing left behind that belongs to you.",
        "None of that makes lead services a mistake. Plenty of well-run companies use them as a top-up. The trouble starts when the top-up becomes the plan, and the only way to know which one you have is to do some arithmetic most owners skip.",
        "The seven checks below are that arithmetic, plus what to build so that you need the leads less each year.",
      ],
    },
    closing: {
      kicker: "Where to start",
      heading: "Do the one sum that settles it",
      pull: "Speed is the one advantage a small company can always have.",
      paragraphs: [
        "Take the last three months. Add up everything you paid a lead service. Count the jobs those leads became. Divide. Then do the same for your website and your Google profile. Whatever the answer is, you will stop wondering.",
        "If you keep using lead services, answer faster than anyone else does. A lead that several companies are chasing usually goes to the first one to have a real conversation. Speed is the one advantage a small company can always have.",
      ],
    },
  },
};
