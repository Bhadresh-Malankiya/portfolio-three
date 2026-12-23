"use client";

import { useEffect, useRef, useState } from "react";
import { calm, useSeen } from "./useSeen";

const talk = {
  English: [["What is your name?", "I’m Priya Shah", "Priya Shah"], ["Which course would you like?", "Uh, the evening one, web design", "Web design, evening"], ["When can you start?", "First of February works", "1 February"]],
  "हिन्दी": [["आपका नाम क्या है?", "मेरा नाम प्रिया शाह है", "प्रिया शाह"], ["कौन सा कोर्स करना है?", "शाम वाला, वेब डिज़ाइन का", "वेब डिज़ाइन, शाम"], ["कब से शुरू कर सकती हैं?", "एक फ़रवरी से", "1 फ़रवरी"]],
} as const;
type Tongue = keyof typeof talk;
const names = ["Name", "Course", "Start date"];

/** VocalXI: speech becomes a filled form, and a person checks it before it goes. */
export default function Talk() {
  const root = useRef<HTMLDivElement>(null);
  const seen = useSeen(root);
  const [tongue, setTongue] = useState<Tongue>("English");
  const [beat, setBeat] = useState(6);
  const [values, setValues] = useState<string[]>(talk.English.map(line => line[2]));
  const [sent, setSent] = useState(false);
  const started = useRef(false), timers = useRef<number[]>([]);
  useEffect(() => { const box = timers; return () => box.current.forEach(window.clearTimeout); }, []);

  function play(next: Tongue) {
    timers.current.forEach(window.clearTimeout);
    setTongue(next); setSent(false);
    const all = talk[next].map(line => line[2]);
    if (calm()) { setBeat(6); setValues(all); return; }
    setBeat(0); setValues(["", "", ""]);
    timers.current = [1, 2, 3, 4, 5, 6].map(n => window.setTimeout(() => { setBeat(n); setValues(all.map((v, i) => (n > i * 2 + 1 ? v : ""))); }, n * 1150));
  }
  useEffect(() => { if (seen && !started.current) { started.current = true; queueMicrotask(() => play("English")); } }, [seen]);

  const line = talk[tongue][Math.min(2, Math.floor(beat / 2))];
  const full = values.every(Boolean);
  return (
    <div className="talkbox" ref={root}>
      <div className="voice">
        <div role="group" aria-label="Language" className="voice-tongue">{(Object.keys(talk) as Tongue[]).map(t => <button key={t} type="button" className="chip" aria-pressed={t === tongue} onClick={() => play(t)}>{t}</button>)}</div>
        <p className="voice-ask">{line[0]}</p>
        <div className="wave" data-on={beat < 6} aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ "--i": i, "--h": 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 0.75 } as React.CSSProperties} />)}</div>
        <p className="voice-say" data-on={beat % 2 === 1 || beat === 6}>{line[1]}</p>
      </div>
      <form className="sheet" onSubmit={e => { e.preventDefault(); if (full) setSent(true); }}>
        {names.map((name, i) => <label key={name}><span>{name}</span><input value={values[i]} disabled={sent} onChange={e => setValues(v => v.map((x, n) => (n === i ? e.target.value : x)))} /></label>)}
        <button type="submit" className="chip" disabled={!full || sent}>{sent ? "Sent" : "Looks right, send it"}</button>
        <p aria-live="polite">{sent ? "In the product, this lands in the form owner’s own sheet." : "Change anything you like first. That is the point."}</p>
      </form>
    </div>
  );
}
