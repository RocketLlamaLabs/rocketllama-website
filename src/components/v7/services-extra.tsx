// The Services page's summary block and FAQ, laid out like the industry pages
// (src/components/v7/industry-page.tsx) so the page answers "what is this and
// who is it for" up top and carries real questions at the bottom. The same
// copy feeds the structured data in page-seo.tsx (ServicesStructuredData).
// Placed on the page by scripts/make-v3.py (v7_page_seo).

export const SERVICES_SUMMARY =
  "Rocket Llama Labs builds and runs the whole marketing system for home service companies: your website, local SEO and AI search, Google Business Profile, ads, reviews, phones with an AI receptionist, and a CRM. One team runs every piece, every lead is answered in under a minute, and every dollar is tracked to a paid job.";

export const SERVICES_FACTS = [
  "Eight services, run as one system by one team",
  "Every lead answered by text and email in under 60 seconds",
  "Ads run in your company’s name, on your card",
  "Month to month, no contract",
];

export const SERVICES_FAQ: [string, string][] = [
  [
    "What marketing services does Rocket Llama Labs provide for home service companies?",
    "Rocket Llama Labs provides eight services as one system: a website you own with free hosting, local SEO and AI search optimization, Google Business Profile management, funnels that book the job, a phone system with call tracking and an AI receptionist, a CRM with AI follow-up, Google, Local Services and Meta ads, and review management. One team builds and runs all of it for HVAC, plumbing, electrical, roofing and other home service companies.",
  ],
  [
    "How is one system different from hiring separate vendors for SEO, ads, and a website?",
    "Each separate vendor reports their own numbers and nobody owns the result. With Rocket Llama Labs the website, ads, phones, and CRM are built to work together, so every call and form is answered in under a minute and every booked job is tied back to the ad, search, or review that produced it. You see one report: booked jobs, what they were worth, and what they cost.",
  ],
  [
    "How do you get a home service company recommended by ChatGPT, Gemini, and other AI assistants?",
    "AI assistants recommend companies they can read and verify. We publish a clear page for each service and city, add structured data and FAQs. We keep your name, address, and phone identical across listings and grow your review count. Each month we ask the assistants the same questions about your trade and city and report whether your company is named.",
  ],
  [
    "How fast are new leads answered?",
    "Every call, form, and estimate request gets a reply by text and email in under 60 seconds – day or night. Calls are answered by an AI receptionist that takes the details and rings your team. If nobody picks up, it books a callback or takes a message instead of sending the homeowner to voicemail.",
  ],
  [
    "What is the cost to partner with Rocket Llama Labs on my marketing strategy?",
    "There is no price list. Rocket Llama Labs prices each company after a review. The cost depends on your trade, your service area, how many trucks you run, which services you need, and how you show up online today. Schedule a call and we'll review an audit of your company and discuss a strategy. You will see the strategy and the cost before you pay for anything.",
  ],
  [
    "Is there a contract? Who owns the website, ads, and phone numbers?",
    "There is no contract. Rocket Llama Labs works month to month. The website, the Google Business Profile, the ad accounts, and the tracked phone numbers are in your company’s name. The ads run on your card. If you leave, you can export your data, port your numbers, take the code, and we help the next provider get set up.",
  ],
  [
    "Do you work with industries other than home services?",
    "Yes. Home service companies are our focus, but the same system works for other businesses that depend on local customers and phone calls: a website you own, Google and AI search, ads, call tracking, the AI receptionist and the CRM. Schedule a call and we will look at how your business shows up online today and how we can help it grow.",
  ],
];

// Desktop: the facts list spans the headline and the paragraph (v7.css). This lines the
// top of the first fact's capitals up with the top of the headline's capitals, and the
// last fact's baseline with the paragraph's last baseline, whatever the fonts and widths.
const FACTS_ALIGN = "(function(){function cap(e){var s=getComputedStyle(e),c=document.createElement('canvas').getContext('2d');c.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;return c.measureText('H').actualBoundingBoxAscent}function base(e,end){var m=document.createElement('span');m.style.cssText='display:inline-block;width:0;height:0';end?e.appendChild(m):e.insertBefore(m,e.firstChild);var y=m.getBoundingClientRect().top;m.remove();return y}function fit(){var h=document.querySelector('header.svchero');if(!h)return;var u=h.querySelector('.facts'),t=h.querySelector('h1'),a=h.querySelector('.answer');if(!u||!t||!a)return;var l=u.querySelectorAll('li');if(!l.length)return;u.style.paddingTop=u.style.paddingBottom='';if(!matchMedia('(min-width:1000px)').matches)return;u.style.paddingTop=u.style.paddingBottom='0px';var top=(base(t)-cap(t))-(base(l[0])-cap(l[0]));var bot=base(a,1)-base(l[l.length-1],1);u.style.paddingTop=Math.max(0,top)+'px';u.style.paddingBottom=Math.max(0,-bot)+'px'}fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts)document.fonts.ready.then(fit)})()";

// The Services banner: the page's one heading, the answer-first summary (marked
// Speakable through #summary .answer) and the facts, on the light-blue header.
export function ServicesHero() {
  return (
    <header className="pagehead svchero" id="top"><div className="wrap in">
      <p className="kicker">Our services</p>
      <h1>Marketing services that get you the call.</h1>
      <div id="summary" className="svchero-grid">
        <div>
          <p className="answer">{SERVICES_SUMMARY}</p>
          <div className="ctas"><a className="btn" href="/book">Schedule a call</a><a className="btn ghost" href="/free-audit/start">Get a free audit</a></div>
        </div>
        <ul className="facts">{SERVICES_FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
    </div><script dangerouslySetInnerHTML={{ __html: FACTS_ALIGN }} /></header>
  );
}

export function ServicesFaq() {
  return (
    <section id="faq"><div className="wrap">
      <p className="kicker">Questions</p>
      <h2>Home service marketing questions</h2>
      <div className="faq">
        {SERVICES_FAQ.map(([q, a]) => <details key={q}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}
      </div>
    </div></section>
  );
}
