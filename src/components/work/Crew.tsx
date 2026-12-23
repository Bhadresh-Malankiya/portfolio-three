"use client";

import Image from "next/image";
import { useState } from "react";

const steps = [
  { who: "The writer", does: "turns one line about your shop into a script", src: "/images/lazyxi-crew.webp" },
  { who: "The art director", does: "gives it a look, from paper cut to pixel art", src: "/images/lazyxi-styles.webp" },
  { who: "The voice", does: "reads it in Hindi, English or Gujarati", src: "/images/lazyxi-languages.webp" },
  { who: "The editor", does: "cuts it into a finished reel", src: "/images/lazyxi-edit.webp" },
];

/** LazyXI: four agents, one reel. */
export default function Crew() {
  const [at, setAt] = useState(0);
  return (
    <div className="crew-demo">
      <div className="crew-screen">{steps.map((s, i) => <Image key={s.src} src={s.src} width={1440} height={860} alt={i === at ? `LazyXI. ${s.who} ${s.does}.` : ""} loading="eager" fetchPriority="low" aria-hidden={i !== at} data-on={i === at} sizes="(max-width: 999px) 92vw, 58vw" />)}</div>
      <ol>{steps.map((s, i) => <li key={s.who}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}><b>{s.who}</b> {s.does}</button></li>)}</ol>
    </div>
  );
}
