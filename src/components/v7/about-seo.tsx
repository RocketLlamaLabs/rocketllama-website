// Structured data for the About page: the organization, the three people, and a
// short FAQ. The FAQ is also shown on the About page (about-page.tsx); keep the two in step.
// Facts here must stay in step with the copy on the page. Fields we do not have
// yet (street address, Google Business Profile, LinkedIn and other profiles) are
// left out rather than guessed. The street address and ZIP stay off the site on
// purpose. Phone and Facebook match the Meta business profile.

import { postsByAuthor } from "@/components/v7/blog-data";

export const SITE = "https://rocketllamalabs.com";

export const ORG = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Rocket Llama Labs",
  legalName: "Rocket Llama Labs LLC",
  url: SITE,
  logo: `${SITE}/brand/logo-nav.png`,
  email: "info@rocketllamalabs.com",
  telephone: "+1-855-875-7200",
  description:
    "A Phoenix, Arizona marketing and technology company that builds and runs the whole marketing system for home service companies: website, search and AI search, Google Business Profile, ads, reviews, phones, AI receptionist and CRM, with every lead answered in under a minute and every dollar tracked to a paid job.",
  address: { "@type": "PostalAddress", addressLocality: "Phoenix", addressRegion: "AZ", addressCountry: "US" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", telephone: "+1-855-875-7200", contactOption: "TollFree", email: "info@rocketllamalabs.com", areaServed: "US", availableLanguage: "English" },
    { "@type": "ContactPoint", contactType: "sales", telephone: "+1-480-885-5700", areaServed: "US", availableLanguage: "English" },
  ],
  sameAs: ["https://www.facebook.com/rocketllamalabs", "https://www.instagram.com/rocketllamalabs/"],
  areaServed: [
    { "@type": "City", name: "Phoenix" }, { "@type": "City", name: "Scottsdale" }, { "@type": "City", name: "Mesa" },
    { "@type": "City", name: "Chandler" }, { "@type": "City", name: "Gilbert" }, { "@type": "City", name: "Glendale" },
    { "@type": "City", name: "Tempe" }, { "@type": "City", name: "Peoria" }, { "@type": "State", name: "Arizona" },
  ],
  knowsAbout: [
    "Local SEO", "AI search optimization", "Google Business Profile", "Google Ads", "Google Local Services Ads",
    "Review management", "Call tracking", "AI receptionist", "CRM for home services", "Website design for contractors",
    "HVAC marketing", "Plumbing marketing", "Electrician marketing", "Roofing marketing", "Garage door marketing",
    "Pest control marketing", "Landscaping marketing", "Painting marketing",
  ],
  founder: [{ "@id": `${SITE}/about#brian-greenberg` }, { "@id": `${SITE}/about#branson-cobb` }],
  employee: [
    { "@id": `${SITE}/about#brian-greenberg` },
    { "@id": `${SITE}/about#branson-cobb` },
    { "@id": `${SITE}/about#madison-schantz` },
  ],
};

export const PEOPLE = [
  {
    "@type": "Person",
    "@id": `${SITE}/about#branson-cobb`,
    name: "Branson Cobb",
    jobTitle: "CEO",
    worksFor: { "@id": `${SITE}/#organization` },
    image: `${SITE}/v7/branson-cobb.jpg`,
    url: `${SITE}/about/branson-cobb`,
    knowsAbout: ["Sales leadership", "Business development", "Client strategy", "Underwriting", "Account management", "Marketing for home service companies"],
    description:
      "CEO of Rocket Llama Labs. More than 23 years leading sales, business development and client strategy for large healthcare organizations: Market President for CBIZ's Phoenix and California offices, business development lead at Aetna, and 13 years at Cigna from underwriter to Senior Account Executive.",
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Arizona" },
  },
  {
    "@type": "Person",
    "@id": `${SITE}/about#brian-greenberg`,
    name: "Brian Greenberg",
    jobTitle: "Chief Strategy Officer",
    worksFor: { "@id": `${SITE}/#organization` },
    image: `${SITE}/v7/brian-greenberg.jpg`,
    url: `${SITE}/about/brian-greenberg`,
    sameAs: ["https://briangreenberg.com"],
    knowsAbout: ["Inbound marketing", "Local SEO", "AI search optimization", "Search engine optimization", "Marketing funnels", "Marketing automation", "Entrepreneurship"],
    description:
      "Entrepreneur and author with more than twenty years building businesses that get found online. Built True Blue Life Insurance into a fully digital agency selling in all 50 states with over $50 million in revenue through inbound marketing; Million Dollar Round Table member; founder of SEO Services Internet Marketing LLC and BJG Digital; leads Quoteplicity. Featured in Forbes, Entrepreneur, Fast Company, HuffPost, Bloomberg, USA Today, Yahoo Finance, Fox, NBC and CBS.",
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Arizona, Eller College of Management" },
    memberOf: { "@type": "Organization", name: "Million Dollar Round Table" },
    author: {
      "@type": "Book",
      name: "The Salesman Who Doesn't Sell: A Marketing Guide to Making Money While You Sleep",
      author: { "@id": `${SITE}/about#brian-greenberg` },
      sameAs: [
        "https://www.amazon.com/Salesman-Who-Doesnt-Sell-Marketing-ebook/dp/B078HMS1CQ",
        "https://www.audible.com/pd/The-Salesman-Who-Doesnt-Sell-A-Marketing-Guide-for-Making-Money-While-You-Sleep-Audiobook/B0794Q3418",
      ],
    },
  },
  {
    "@type": "Person",
    "@id": `${SITE}/about#madison-schantz`,
    name: "Madison Schantz",
    jobTitle: "Chief Marketing Officer",
    worksFor: { "@id": `${SITE}/#organization` },
    image: `${SITE}/v7/madison.jpg`,
    url: `${SITE}/about/madison-schantz`,
    knowsAbout: ["Brand development", "Website design", "Digital strategy", "Artificial intelligence", "AI content creation", "User experience design"],
    description:
      "Creative digital designer, branding specialist, AI content creator and digital architecture professional. Designs the brands, websites and AI-powered solutions Rocket Llama Labs builds for home service companies, balancing aesthetics, functionality and strategy.",
  },
];

export const ABOUT_FAQ: [string, string][] = [
  ["Who is Rocket Llama Labs?", "Rocket Llama Labs is a marketing and technology company in Phoenix, Arizona, run by Branson Cobb (CEO), Brian Greenberg (Chief Strategy Officer) and Madison Schantz (Chief Marketing Officer). We build and run the whole marketing system for home service companies."],
  ["Where is Rocket Llama Labs based?", "Phoenix, Arizona. We serve home service companies across the Valley, including Scottsdale, Mesa, Chandler, Gilbert, Glendale, Tempe and Peoria, and work with companies in other markets remotely."],
  ["What trades does Rocket Llama Labs work with?", "We specialize in the industries that keep homes running. From HVAC, plumbing, electrical, and roofing to garage doors, pest control, landscaping, painting, and virtually every trade that serves homeowners.\n\nWe can help businesses in other industries too. Home service companies are our focus, but the same system works for other businesses that depend on local customers and phone calls: a website you own, Google and AI search, ads, call tracking, the AI receptionist and the CRM. Schedule a call and we will look at how your business shows up online today and how we can help it grow."],
  ["What does Rocket Llama Labs do?", "One system, built and run by us: a website you own, Google and AI search, your Google Business Profile, ads in your name, review management, tracked phone numbers, an AI receptionist and a CRM. Every lead is answered in under a minute and every dollar is tracked to a paid job."],
  ["Who owns the website, data and ad accounts?", "You do. The website, the data, the phone numbers and the ad accounts are all in your name, month to month, with no contracts."],
];

export function AboutStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      ORG,
      ...PEOPLE,
      {
        "@type": "AboutPage",
        "@id": `${SITE}/about#webpage`,
        url: `${SITE}/about`,
        name: "About Rocket Llama Labs",
        about: { "@id": `${SITE}/#organization` },
        isPartOf: { "@type": "WebSite", url: SITE, name: "Rocket Llama Labs" },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/about#faq`,
        mainEntity: ABOUT_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/\n\n/g, " ") } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Structured data for one person's page: the Person record, breadcrumbs, and
// the blog posts the person wrote (the same posts the page lists).
export function PersonStructuredData({ slug }: { slug: string }) {
  const person = PEOPLE.find((p) => p["@id"].endsWith("#" + slug));
  if (!person) return null;
  const posts = postsByAuthor(slug);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      ORG,
      person,
      { "@type": "ProfilePage", "@id": `${SITE}/about/${slug}#webpage`, url: `${SITE}/about/${slug}`, mainEntity: { "@id": person["@id"] }, ...(posts.length ? { hasPart: { "@id": `${SITE}/about/${slug}#posts` } } : {}), isPartOf: { "@type": "WebSite", url: SITE, name: "Rocket Llama Labs" } },
      ...(posts.length ? [{
        "@type": "ItemList",
        "@id": `${SITE}/about/${slug}#posts`,
        name: `Blog posts by ${person.name}`,
        numberOfItems: posts.length,
        itemListElement: posts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "BlogPosting", "@id": `${SITE}/blog/${p.slug}#article`, headline: p.guide.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.published, author: { "@id": person["@id"] } },
        })),
      }] : []),
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE}/about` },
        { "@type": "ListItem", position: 3, name: person.name, item: `${SITE}/about/${slug}` },
      ] },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
