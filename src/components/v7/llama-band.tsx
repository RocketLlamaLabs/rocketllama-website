// The llama photo bands: full-width strips with the man and the llama on the
// right and the headline on the left over the empty wall. "desk" (the two at
// the computer) is on the services page; "call" (the llama on a sales call) is
// on the industries page. Each picture and its crop per screen width are set by
// `.band.llama` in v7.css.
const SCENES = {
  desk: {
    id: "team-at-work",
    h2: "Your marketing team, hard at work.",
    p: "We handle the marketing and technology, so you can handle the jobs.",
  },
  call: {
    id: "llama-on-call",
    h2: "Never miss another lead.",
    p: "Every call, form and text gets an answer in under 60 seconds.",
  },
} as const;

export function LlamaBand({ scene = "desk" }: { scene?: keyof typeof SCENES }) {
  const s = SCENES[scene];
  return (
<div className={`band llama ${scene}`} id={s.id}><div className="wrap in">
  <h2>{s.h2}</h2>
  <p>{s.p}</p>
  <div className="ctas"><a className="btn" href="/book">Schedule a call</a><a className="btn ghost" href="/free-audit/start">Get a free audit</a></div>
</div></div>
  );
}
