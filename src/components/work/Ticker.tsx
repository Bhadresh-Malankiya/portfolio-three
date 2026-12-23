"use client";

import { useEffect, useRef, useState } from "react";
import { calm, useSeen } from "./useSeen";

const rows = [["Kaveri Steel", 412.4], ["Surat Silk", 88.15], ["Tapi Power", 1240.6], ["Dumas Foods", 236.9], ["Hazira Port", 675.3], ["Adajan Bank", 154.75]] as const;

/** CompassRT: the same stream of trades, drawn two ways. */
export default function Ticker() {
  const root = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLTableCellElement | null)[]>([]);
  const trades = useRef<HTMLElement>(null), draws = useRef<HTMLElement>(null);
  const seen = useSeen(root);
  const [batch, setBatch] = useState(true);
  const [stopped, setStopped] = useState(false);

  useEffect(() => { if (calm()) queueMicrotask(() => setStopped(true)); }, []);
  useEffect(() => {
    if (!seen || stopped) return;
    const price = rows.map(row => row[1] as number), last = [...price], waiting = new Set<number>();
    let came = 0, drew = 0;
    const paint = (i: number) => {
      const cell = cells.current[i];
      if (!cell) return;
      cell.textContent = price[i].toFixed(2);
      cell.dataset.move = price[i] >= last[i] ? "up" : "down";
      last[i] = price[i]; drew++;
    };
    const feed = window.setInterval(() => {
      for (let k = 0; k < 3; k++) {
        const i = Math.floor(Math.random() * rows.length);
        price[i] = Math.max(1, price[i] * (1 + (Math.random() - 0.5) * 0.004)); came++;
        if (batch) waiting.add(i); else rows.forEach((_, n) => paint(n));
      }
    }, 60);
    const flush = window.setInterval(() => {
      waiting.forEach(paint); waiting.clear();
      if (trades.current) trades.current.textContent = String(came);
      if (draws.current) draws.current.textContent = String(drew);
      came = drew = 0;
    }, 1000);
    return () => { window.clearInterval(feed); window.clearInterval(flush); };
  }, [seen, batch, stopped]);

  return (
    <div className="ticker" ref={root} data-batch={batch}>
      <div className="ticker-modes" role="group" aria-label="How to draw the prices">
        <button type="button" className="chip" aria-pressed={!batch} onClick={() => { setBatch(false); setStopped(false); }}>Draw every trade</button>
        <button type="button" className="chip" aria-pressed={batch} onClick={() => { setBatch(true); setStopped(false); }}>My way, once a second</button>
        <button type="button" className="quiet" onClick={() => setStopped(v => !v)}>{stopped ? "Play" : "Pause"}</button>
      </div>
      <table><caption>Made-up companies and prices</caption><tbody>{rows.map(([name, price], i) => <tr key={name}><th scope="row">{name}</th><td ref={el => { cells.current[i] = el; }}>{price.toFixed(2)}</td></tr>)}</tbody></table>
      <p className="ticker-count"><b ref={trades}>50</b> trades in the last second<br /><b ref={draws}>{batch ? 6 : 300}</b> cells drawn to show them</p>
    </div>
  );
}
