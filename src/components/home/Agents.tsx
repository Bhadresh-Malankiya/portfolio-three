"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const script = [
  { who: "Research agent", says: "The retry runs forever when a payment webhook fails. Two files involved." },
  { who: "Planning agent", says: "Cap it at five tries, then alert a person. Add one test." },
  { who: "Building agent", says: "Ready. I need permission to edit two files." },
];

type Verdict = "approved" | "returned" | null;

/** A short replay of an approval gate. The visitor is the person in the loop. */
export default function Agents() {
  const root = useRef<HTMLDivElement>(null);
  const verdictRef = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(script.length);
  const [verdict, setVerdict] = useState<Verdict>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setShown(0);
      timers = script.map((_, i) => window.setTimeout(() => setShown(i + 1), 350 + i * 1100));
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => { observer.disconnect(); timers.forEach(window.clearTimeout); };
  }, []);

  useEffect(() => { if (verdict) verdictRef.current?.focus(); }, [verdict]);

  return (
    <section id="agents" className="agents" aria-labelledby="agents-title">
      <h2 id="agents-title" data-rise>My agents ask before they act</h2>
      <div className="agents-body">
        <div className="agents-copy">
          <p>I build agents the way I would onboard a new hire: one job each, a short list of tools, and a person who signs off before anything changes.</p>
          <ul>
            <li><Link href="/projects/project-lifecycle-agents">Project agents</Link> research, plan and run work with shared memory on Mastra.</li>
            <li><Link href="/projects/ai-code-reviewer">A code reviewer</Link> gives every pull request a go or a no-go. A person still merges.</li>
            <li><Link href="/projects/ai-accounting-agent">An accounting agent</Link> can only touch what it is allowed to.</li>
            <li><Link href="/projects/vocalxi">A voice agent</Link> asks form questions aloud and reads the answers back.</li>
          </ul>
        </div>
        <div className="replay" ref={root}>
          <p className="replay-note">A short replay with a made-up task. You are the person signing off.</p>
          <ol>
            {script.map((line, i) => <li key={line.who} data-on={i < shown}><b>{line.who}</b><span>{line.says}</span></li>)}
          </ol>
          <div className="gate" data-on={shown >= script.length}>
            {verdict === null ? <>
              <button type="button" className="button" onClick={() => setVerdict("approved")}>Approve the edit</button>
              <button type="button" className="button button-quiet" onClick={() => setVerdict("returned")}>Send it back</button>
            </> : <>
              <p ref={verdictRef} tabIndex={-1} role="status">{verdict === "approved" ? "Approved. Both files edited, the test passes, and a pull request is open for review." : "Sent back. Nothing was changed, and the planning agent has your answer."}</p>
              <button type="button" className="textlink" onClick={() => setVerdict(null)}>Try the other answer</button>
            </>}
          </div>
        </div>
      </div>
    </section>
  );
}
