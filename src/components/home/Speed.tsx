"use client";

import { useRef, useState } from "react";

const rows = [
  { what: "API response", before: "800 ms", after: "120 ms", how: "A Redis layer that removed 70% of database reads" },
  { what: "The slowest busy page", before: "30 s", after: "5 s", how: "Caching and TanStack Query" },
  { what: "Writing exam questions", before: "30 min", after: "30 s", how: "Question generation in Quzo.ai" },
];

export default function Speed() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(true);
  const timer = useRef(0);
  function start() {
    window.clearTimeout(timer.current);
    setRun(value => value + 1);
    setDone(false);
    timer.current = window.setTimeout(() => setDone(true), 3300);
  }
  return (
    <section id="speed" className="speed" aria-labelledby="speed-title">
      <h2 id="speed-title" data-rise>I give people their time back</h2>
      <p className="squeeze" role="img" aria-label="Page load went from 3.2 seconds to 1.2 seconds">
        <span aria-hidden="true"><b data-count>1.2</b> seconds</span>
      </p>
      <div className="race">
        <p>That was a page load on ExtendedForms: 3.2 seconds, then 1.2 after I moved it to server rendering. It sounds small until you wait for it.</p>
        <button type="button" className="button" onClick={start} disabled={!done}>{run === 0 ? "Wait for it" : done ? "Wait again" : "Loading"}</button>
        <div className="lanes" key={run} data-run={run > 0} aria-hidden="true">
          <div style={{ "--t": "3.2s" } as React.CSSProperties}><i /><span>Before, 3.2 s</span></div>
          <div style={{ "--t": "1.2s" } as React.CSSProperties}><i /><span>After, 1.2 s</span></div>
        </div>
      </div>
      <dl className="gains">
        {rows.map(row => (
          <div key={row.what}>
            <dt>{row.what}</dt>
            <dd><s>{row.before}</s> <strong>{row.after}</strong></dd>
            <dd>{row.how}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
