// Copy and numbers for the pricing page (/pricing). Every plan, fee and service
// line comes from the company's Pricing Sheet (first tab, as edited December 4,
// 2026). The sheet does not mark which services belong to which plan, so the
// page lists every service once, as part of every plan. Do not add a number
// here that is not in the sheet.

export type Plan = {
  /** Annual revenue band the plan is for. */
  revenue: string;
  /** Monthly marketing budget the sheet plans around: about 10% of revenue. */
  budget: string;
  monthly: string;
  setup: string;
};

export const PLANS: Plan[] = [
  { revenue: "$300K or less", budget: "Less than $2,500", monthly: "$980 to $1,040", setup: "$2,000" },
  { revenue: "$300K to $600K", budget: "$2,500 to $5,000", monthly: "$1,480 to $1,620", setup: "$2,500" },
  { revenue: "$600K to $1.5M", budget: "$5,000 to $12,500", monthly: "$2,480 to $2,620", setup: "$3,000" },
  { revenue: "$1.5M or more", budget: "$12,500 or more", monthly: "$2,980", setup: "$3,500" },
];

/** The custom plan: any revenue, monthly fee quoted, setup fee from the sheet. */
export const CUSTOM_PLAN: Plan = { revenue: "Any revenue", budget: "Any", monthly: "Custom", setup: "$4,000" };

export const PRICING_SUMMARY =
  "Rocket Llama Labs prices by the size of your company. Plans run from $980 to $2,980 a month, with a one-time setup fee of $2,000 to $4,000. There is no contract. Every plan covers the whole system: your website, search, Google Business Profile, CRM, AI receptionist, ads management and monthly reporting.";

export const PRICING_FACTS = [
  "Monthly fee from $980 to $2,980, by annual revenue",
  "One-time setup fee from $2,000 to $4,000",
  "No contract on any plan",
  "Ad spend goes to Google and Meta on your card",
];

export type ServiceGroup = {
  label: string;
  heading: string;
  /** service, details, link to the service page if there is one */
  items: [string, string, string?][];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    label: "Website",
    heading: "A website you own",
    items: [
      ["Custom website design", "A custom site of up to 20 pages, in your company’s name.", "/services/websites"],
      ["Hosting and site security", "Website hosting with SSL certificates, DDoS protection and data encryption."],
      ["Citations, page fixes and sitemaps", "Your business listings kept consistent, broken pages fixed and sitemaps kept current."],
    ],
  },
  {
    label: "Search",
    heading: "Found on Google and in AI search",
    items: [
      ["Search engine optimization", "Service and city pages built to be found by Google and by AI assistants.", "/services/local-seo-and-ai-search"],
      ["Monthly blogs", "Two blog posts written and published each month."],
      ["Google Business Profile management", "Your profile managed for you, with 5 questions and answers and 5 posts.", "/services/google-business-profile"],
      ["Competitive analysis", "A look at how the companies you compete with show up, and where you can pass them."],
    ],
  },
  {
    label: "Leads and follow-up",
    heading: "Every lead answered",
    items: [
      ["CRM management", "Your CRM set up and run for you. Credits are included, and the amount depends on your plan.", "/services/crm"],
      ["AI responder and AI receptionist", "An AI text and email responder, an AI receptionist, tracked phone numbers, texting, a tracking dashboard and support.", "/services/ai-receptionist"],
      ["Email management and support", "Your company email managed, with support when you need it."],
    ],
  },
  {
    label: "Ads and campaigns",
    heading: "Ads and campaigns that fill the calendar",
    items: [
      ["Ads management", "Ads management along with reviews, content, social media, newsletters and funnels.", "/services/google-and-meta-ads"],
      ["Ad spend, directed by us", "We direct your ad spend across Google Search, Local Services Ads and Meta. The spend itself is yours and is not part of the monthly fee."],
      ["Email and text campaigns", "Email marketing campaigns, monthly newsletters and text campaigns to the customers you already have."],
    ],
  },
  {
    label: "Brand",
    heading: "A brand that looks the part",
    items: [
      ["Branding and graphic design", "Brand management and graphic design for your site, ads and profiles."],
      ["Rebranding, logo and name changes", "Rebranding, logo design and name change services when your company needs them."],
    ],
  },
  {
    label: "Reporting",
    heading: "A report you can act on",
    items: [
      ["Monthly reporting", "A report each month that shows your return on ad spend and what your marketing produced.", "/report"],
    ],
  },
];

export const PRICING_FAQ: [string, string][] = [
  [
    "How much does Rocket Llama Labs cost?",
    "The monthly fee runs from $980 to $2,980, set by your company’s annual revenue, plus a one-time setup fee of $2,000 to $4,000. Companies with $300K or less in revenue pay $980 to $1,040 a month. Companies with $1.5M or more pay $2,980 a month. Custom plans are quoted after a review.",
  ],
  [
    "Is there a contract?",
    "No. Every plan is month to month with no contract. The website, the Google Business Profile, the ad accounts and the tracked phone numbers are in your company’s name.",
  ],
  [
    "Is ad spend included in the monthly fee?",
    "No. The monthly fee covers our work. Your ad spend goes to Google and Meta directly, in your accounts and on your card, and we direct where it goes.",
  ],
  [
    "How much should a home service company spend on marketing?",
    "We plan around 10% of annual revenue. For a company with $300K to $600K in revenue that is $2,500 to $5,000 a month in total marketing spend. For a company with $600K to $1.5M it is $5,000 to $12,500 a month.",
  ],
  [
    "What is the setup fee for?",
    "The one-time setup fee covers building your system before launch. It runs from $2,000 on the smallest plan to $3,500 on the largest, and $4,000 on a custom plan.",
  ],
  [
    "How do I find out which plan fits my company?",
    "Schedule a call. We review your company and how it shows up online, then write a marketing plan with a number on it. You see the plan before you pay for anything.",
  ],
];
