"use client";

import { useState } from "react";

const PER = 700, MOST = 6;

/** ExtendedForms: load spreads, servers come and go, and one can fail without anyone noticing. */
export default function Crowd() {
  const [people, setPeople] = useState(1400);
  const [down, setDown] = useState(false);
  const working = Math.min(MOST - 1, Math.max(2, Math.ceil(people / PER)));
  const total = down ? working + 1 : working;
  const each = Math.round(people / working);
  const reads = people * 3, cached = Math.round(reads * 0.7);
  return (
    <div className="crowd">
      <label className="crowd-dial">
        <span><output>{people.toLocaleString("en-IN")}</output> people start their exam</span>
        <input type="range" min={100} max={3500} step={100} value={people} onChange={e => setPeople(Number(e.target.value))} aria-valuetext={`${people} people`} />
      </label>
      <ul className="servers" aria-label="Servers">
        {Array.from({ length: MOST }, (_, i) => {
          const state = i >= total ? "off" : down && i === 1 ? "down" : "on";
          return (
            <li key={i} data-state={state} style={{ "--load": state === "on" ? each / PER : 0 } as React.CSSProperties}>
              <i aria-hidden="true" /><b>{state === "on" ? each.toLocaleString("en-IN") : state === "down" ? "Down" : "Asleep"}</b>
            </li>
          );
        })}
      </ul>
      <div className="crowd-foot">
        <button type="button" className="chip" aria-pressed={down} onClick={() => setDown(v => !v)}>{down ? "Bring it back" : "Pull the plug on one server"}</button>
        <p aria-live="polite">{down ? `Nobody lost their exam. The other ${working} took over its share.` : `${working} servers awake. Redis answers ${cached.toLocaleString("en-IN")} of ${reads.toLocaleString("en-IN")} reads, so the database stays quiet.`}</p>
      </div>
    </div>
  );
}
