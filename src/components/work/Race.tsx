"use client";

import { useEffect, useRef, useState } from "react";

const lanes = [
  { what: "Opening the app", how: "Moved to server rendering", before: 3.2, after: 1.2 },
  { what: "Asking the API", how: "Redis in front, 70% fewer database reads", before: 0.8, after: 0.12 },
  { what: "The slowest busy page", how: "Caching and TanStack Query", before: 30, after: 5 },
];

/** Real waiting times, played at real speed. */
export default function Race() {
  const [clock, setClock] = useState<number | null>(null);
  const [going, setGoing] = useState(false);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function start() {
    cancelAnimationFrame(frame.current);
    const from = performance.now(); setGoing(true);
    const tick = (now: number) => {
      const t = Math.max(0, (now - from) / 1000);
      setClock(Math.min(30, t));
      if (t < 30) frame.current = requestAnimationFrame(tick); else setGoing(false);
    };
    frame.current = requestAnimationFrame(tick);
  }
  const stop = () => { cancelAnimationFrame(frame.current); setGoing(false); setClock(null); };
  const t = clock ?? 99;
  return (
    <div className="race">
      <p className="race-bar">
        <button type="button" className="button" onClick={going ? stop : start}>{going ? "I have seen enough" : clock === null ? "Wait with me, at real speed" : "Again"}</button>
        <span aria-live="off">{clock === null ? "Three waits I shortened on ExtendedForms." : `${clock.toFixed(1)} seconds. ${clock < 5 ? "Watch the short lines." : clock < 30 ? "Mine are all done. The old page is still loading." : "And now the old page has opened too."}`}</span>
      </p>
      <dl>
        {lanes.map(lane => (
          <div key={lane.what}>
            <dt>{lane.what}<small>{lane.how}</small></dt>
            {(["before", "after"] as const).map(side => (
              <dd key={side} data-side={side} data-done={t >= lane[side]} style={{ "--w": lane[side] / lane.before, "--t": Math.min(1, t / lane[side]) } as React.CSSProperties}>
                <i aria-hidden="true" /><b>{lane[side] < 1 ? `${lane[side] * 1000} ms` : `${lane[side]} s`}</b><span>{side}</span>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  );
}
