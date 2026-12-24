import { InView } from "@/components/v7/guide-visuals";
import type { GuideStat } from "@/components/v7/guides-data";

// Pictures for the blog posts that are not the AI search guide: a small
// picture inside each number card, and one larger graphic per post. Plain
// HTML, CSS and SVG. Every figure repeats a sourced number that is also in the
// page text, so the pictures are hidden from screen readers where the card
// beside them already says the same thing. Styles: the "pv" rules at the end
// of src/app/(home)/v7.css.

const ICONS = {
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm3 16.5v1h4v-1z",
  star: "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z",
  person: "M12 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM4 21.5c0-4.4 3.6-8 8-8s8 3.6 8 8z",
};

// People for shares of consumers or companies, phones for shares of calls.
// Stars are not used here: a row of part-filled stars reads as a rating.
function iconFor(text: string): keyof typeof ICONS {
  return /\bcalls?\b/i.test(text) ? "phone" : "person";
}

/** Ten icons, filled to the percentage: 27% fills two and most of a third. */
function TenIcons({ pct, icon }: { pct: number; icon: keyof typeof ICONS }) {
  return (
    <span className="pv-ten" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const part = Math.max(0, Math.min(1, pct / 10 - i));
        return (
          <span className="pv-ic" key={i} style={{ transitionDelay: `${i * 60}ms` }}>
            <svg viewBox="0 0 24 24"><path d={ICONS[icon]} /></svg>
            {part > 0 && <svg viewBox="0 0 24 24" className="f" style={{ clipPath: `inset(0 ${Math.round((1 - part) * 100)}% 0 0)` }}><path d={ICONS[icon]} /></svg>}
          </span>
        );
      })}
    </span>
  );
}

function TwoBars({ rows }: { rows: [label: string, share: number, strong: boolean][] }) {
  return (
    <span className="pv-bars" aria-hidden="true">
      {rows.map(([label, share, strong]) => (
        <span className="pv-bar" key={label}>
          <span className="l">{label}</span>
          <span className="trk"><i className={strong ? "s" : undefined} style={{ width: `${Math.max(2.5, share * 100)}%` }} /></span>
        </span>
      ))}
    </span>
  );
}

/** The picture inside a number card. Nothing for values it cannot draw. */
export function StatPicture({ stat }: { stat: GuideStat }) {
  const pct = /^(\d+(?:\.\d+)?)%$/.exec(stat.value);
  let picture = null;
  if (pct) picture = <TenIcons pct={parseFloat(pct[1])} icon={iconFor(stat.text)} />;
  else if (stat.value === "7x") picture = <TwoBars rows={[["Reply an hour later", 1 / 7, false], ["Reply within the hour", 1, true]]} />;
  else if (stat.value === "42 hours") picture = <TwoBars rows={[["Within the hour", 1 / 42, true], ["The average reply: 42 hours", 1, false]]} />;
  if (!picture) return null;
  return <InView className="pv-stat">{picture}</InView>;
}

function Figure({ kicker, title, source, children }: { kicker: string; title: string; source: string; children: React.ReactNode }) {
  return (
    <figure className="pv-fig">
      <figcaption><span className="k">{kicker}</span><strong>{title}</strong></figcaption>
      <InView className="pv-body">{children}</InView>
      <p className="pv-src">{source}</p>
    </figure>
  );
}

const LEAKS: [string, number, string, string, string, string][] = [
  ["Phone calls", 27, "27 of every 100 calls are never answered", "phone", "answered", "missed"],
  ["Web leads", 23, "23 of every 100 companies never reply to a web lead", "person", "companies reply", "never reply"],
  ["Thin review profiles", 47, "47 of every 100 buyers skip a business with fewer than 20 reviews", "star", "buyers still consider you", "skip you"],
];

/** Marketing mistakes: three places work is lost before anyone quotes a price. */
function LeakGraphic() {
  return (
    <Figure kicker="The picture" title="Three places the jobs leak out" source="Sources: Invoca, 2024. Harvard Business Review, 2011. BrightLocal, 2026.">
      <div className="pv-leaks">
        {LEAKS.map(([name, lost, line, icon, keptLabel, lostLabel], n) => (
          <div className="pv-leak" key={name}>
            <span className="pv-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={ICONS[icon as keyof typeof ICONS]} /></svg></span>
            <div>
              <p className="n">{name}</p>
              <div className="pv-split" aria-hidden="true" style={{ transitionDelay: `${n * 150}ms` }}>
                <i className="kept" style={{ flexGrow: 100 - lost }}><b>{100 - lost}<span> {keptLabel}</span></b></i>
                <i className="lost" style={{ flexGrow: lost }}><b>{lost}<span> {lostLabel}</span></b></i>
              </div>
              <p className="d">{line}</p>
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

const SCORE: [string, string, string][] = [
  ["The phone", "Voicemail after hours", "Every call answered, day and night"],
  ["A new lead", "A reply the next day", "A reply within minutes"],
  ["Asking for reviews", "Now and then", "After every finished job"],
  ["Answering reviews", "Left unanswered", "Every one gets a reply"],
  ["Google Business Profile", "Set up once, then forgotten", "Kept current, like a storefront"],
  ["AI search", "Not thought about", "Pages written so an assistant can quote them"],
  ["Website and ad accounts", "Owned by the agency", "Owned by the company"],
  ["Results", "A guess", "Tracked from first call to paid job"],
];

/** What top companies do: the eight habits as a side by side scorecard. */
function Scorecard() {
  return (
    <Figure kicker="The picture" title="Most companies against the best-run ones" source="A summary of the eight habits below. It describes practice, not survey data.">
      <div className="pv-score" role="table" aria-label="Most companies compared with the best-run companies">
        <div className="pv-row h" role="row"><span role="columnheader">Where</span><span role="columnheader">Most companies</span><span role="columnheader">Best-run companies</span></div>
        {SCORE.map(([where, usual, best], n) => (
          <div className="pv-row" role="row" key={where} style={{ transitionDelay: `${n * 70}ms` }}>
            <span role="rowheader">{where}</span>
            <span role="cell" className="no"><i aria-hidden="true">×</i>{usual}</span>
            <span role="cell" className="yes"><i aria-hidden="true">✓</i>{best}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

const CLOCK: [string, string, string, number][] = [
  ["Within the hour", "About 7 times more likely to qualify the lead than an hour later", "good", 4],
  ["42 hours", "The average reply to a web lead, among companies that replied", "slow", 62],
  ["Never", "23% of companies did not reply at all", "lost", 100],
];

/** Statistics: how long a web lead waits, on one line. */
export function ResponseClock() {
  return (
    <Figure kicker="Speed" title="How long a new lead waits for an answer" source="Source: Harvard Business Review, The Short Life of Online Sales Leads, 2011. A test of 2,241 US companies.">
      <div className="pv-clock">
        <div className="pv-line" aria-hidden="true"><i /></div>
        <ol>
          {CLOCK.map(([when, what, tone, at]) => (
            <li key={when} className={tone} style={{ ["--at" as string]: `${at}%` }}><b>{when}</b><span>{what}</span></li>
          ))}
        </ol>
      </div>
    </Figure>
  );
}

const CHECKS: [string, string][] = [
  ["31%", "only use a business rated 4.5 stars or higher"],
  ["47%", "will not use a business with fewer than 20 reviews"],
  ["74%", "look for reviews from the last three months"],
  ["89%", "expect the owner to respond to reviews"],
];

/** Statistics: a sample listing with the four things a buyer checks on it. */
export function ProfileCheck() {
  return (
    <Figure kicker="Reviews" title="What a buyer checks before calling" source="Source: BrightLocal, Local Consumer Review Survey 2026. The listing is an example, not a real company.">
      <div className="pv-profile">
        <div className="pv-listing" aria-hidden="true">
          <p className="nm">Example Plumbing Co.</p>
          <p className="rt"><b>4.7</b><span className="st">★★★★★</span><em>1</em></p>
          <p className="ct">48 reviews<em>2</em></p>
          <div className="rv"><span className="st">★★★★★</span> 2 weeks ago<em>3</em><p>Showed up the same day and fixed the leak in an hour.</p>
            <div className="rp"><strong>Reply from the owner</strong><em>4</em><p>Thank you. Glad we could get there fast.</p></div>
          </div>
        </div>
        <ol className="pv-checks">
          {CHECKS.map(([v, t], n) => <li key={v} style={{ transitionDelay: `${n * 120}ms` }}><em aria-hidden="true">{n + 1}</em><b>{v}</b><span>{t}</span></li>)}
        </ol>
      </div>
    </Figure>
  );
}

/** The larger graphics for a post, shown above its number cards. */
const LSA_COSTS: [trade: string, dollars: number][] = [
  ["Landscaping", 25.2], ["Pressure washing", 26.33], ["Painting", 30.46], ["Electrical", 35.7], ["General contracting", 50.17],
  ["Plumbing", 56.9], ["Roofing", 65.8], ["HVAC", 76.45], ["Damage restoration", 194],
];

/** Local Services Ads: what a lead cost by trade in one lead company's campaigns. */
function LeadCostGraphic() {
  const top = Math.max(...LSA_COSTS.map(([, d]) => d));
  return (
    <Figure kicker="The picture" title="What a Local Services Ads lead cost, by trade" source="Source: 99 Calls, its own campaigns for US contractors, January to March 2026. Averages, not Google's prices.">
      <div className="pv-costs">
        {LSA_COSTS.map(([trade, dollars], n) => (
          <div className="pv-cost" key={trade}>
            <span className="l">{trade}</span>
            <span className="trk" aria-hidden="true"><i style={{ width: `${Math.max(3, (dollars / top) * 100)}%`, transitionDelay: `${n * 60}ms` }} /></span>
            <span className="d">${dollars.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function PostGraphics({ slug }: { slug: string }) {
  if (slug === "local-services-ads-cost") return <LeadCostGraphic />;
  if (slug === "marketing-mistakes") return <LeakGraphic />;
  if (slug === "what-top-companies-do") return <Scorecard />;
  return null;
}
