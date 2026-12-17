"use client";

import { useState } from "react";

// Two small tools for blog posts. Both work only on what the reader enters:
// nothing is sent anywhere or saved.

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function Field({ label, hint, value, onChange, max, step, suffix, prefix }: {
  label: string; hint: string; value: number; onChange: (n: number) => void; max: number; step: number; suffix?: string; prefix?: string;
}) {
  return (
    <label className="pt-field">
      <span className="l">{label}</span>
      <span className="in">
        {prefix && <i>{prefix}</i>}
        <input type="number" inputMode="numeric" min={0} max={max} step={step} value={value} onChange={(e) => onChange(Math.max(0, Math.min(max, parseFloat(e.target.value) || 0)))} />
        {suffix && <i>{suffix}</i>}
      </span>
      <span className="h">{hint}</span>
    </label>
  );
}

/** What unanswered calls cost a month, from the reader's own four numbers. */
export function MissedCallCalculator() {
  const [calls, setCalls] = useState(40);
  const [missed, setMissed] = useState(27);
  const [book, setBook] = useState(30);
  const [job, setJob] = useState(450);
  const missedMonth = calls * 4.33 * (missed / 100);
  const jobs = missedMonth * (book / 100);
  return (
    <div className="pt-calc">
      <div className="pt-fields">
        <Field label="Calls a week" hint="Your best estimate" value={calls} onChange={setCalls} max={5000} step={1} />
        <Field label="Calls not answered" hint="27% is the industry figure (Invoca, 2024)" value={missed} onChange={setMissed} max={100} step={1} suffix="%" />
        <Field label="Callers who would have booked" hint="Your own estimate" value={book} onChange={setBook} max={100} step={1} suffix="%" />
        <Field label="Average job" hint="Your own number" value={job} onChange={setJob} max={100000} step={10} prefix="$" />
      </div>
      <div className="pt-out" aria-live="polite">
        <p className="k">Unanswered calls cost you about</p>
        <p className="big">{money(jobs * job)}<span> a month</span></p>
        <ul>
          <li><b>{Math.round(missedMonth)}</b> calls a month go unanswered</li>
          <li><b>{jobs.toFixed(1)}</b> of them would have been booked jobs</li>
          <li><b>{money(jobs * job * 12)}</b> over a year</li>
        </ul>
        <p className="n">An estimate from the numbers you entered. Change any of them.</p>
      </div>
    </div>
  );
}

const VERDICTS: [max: number, text: string][] = [
  [0, "Tick any that sound like your company. Nobody sees this but you."],
  [2, "You are ahead of most companies. Fix these and there is little left leaking."],
  [5, "Typical, and fixable. Start with the phone and the reply time. They pay back fastest."],
  [99, "Most of your marketing budget is leaking before anyone quotes a job. The good news is that these are the cheapest fixes there are."],
];

/** Tick the mistakes you make, get a count and where to start. */
export function SelfCheck({ items }: { items: string[] }) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  const count = on.filter(Boolean).length;
  const verdict = VERDICTS.find(([max]) => count <= max)?.[1] ?? "";
  return (
    <div className="pt-check">
      <ul>
        {items.map((item, i) => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((v, n) => (n === i ? !v : v)))} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="pt-score" aria-live="polite">
        <p className="big">{count}<span> of {items.length}</span></p>
        <p className="v">{verdict}</p>
        <a className="btn" href="/free-audit/start">Get a free audit</a>
        <p className="n">The audit checks these for you and shows where to start.</p>
      </div>
    </div>
  );
}
