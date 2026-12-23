"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const script = [
  { who: "Research agent", says: "The retry runs forever when a payment webhook fails. Two files involved." },
  { who: "Planning agent", says: "Cap it at five tries, then alert a person. Add one test." },
  { who: "Building agent", says: "Ready. I need permission to edit two files." },
];

const crew = [
  { name: "Project agents", href: "/projects/project-lifecycle-agents", does: "Research, plan and carry out client and product work with shared memory. Built on Mastra, run from Discord.", gate: "A person approves file changes, deletions and shell commands." },
  { name: "Reel crew", href: "/projects/lazyxi", does: "A script writer, an art director, a voice artist and an editor turn one line into a finished reel in LazyXI.", gate: "You can change every line before it is made." },
  { name: "Code reviewer", href: "/projects/ai-code-reviewer", does: "Reads each pull request against my written rules and gives a go or a no-go, with the reason.", gate: "A person merges." },
  { name: "Accounting agent", href: "/projects/ai-accounting-agent", does: "Works inside a client's accounts with a short list of tools.", gate: "Separate security checks run before it acts." },
  { name: "Voice agent", href: "/projects/vocalxi", does: "Asks a form's questions aloud in English or Hindi and writes down the answers.", gate: "The person answering checks them first." },
  { name: "Support agent", href: "/projects/helpdesk-ai", does: "Watches a shared mailbox and answers customers when it is confident.", gate: "Everything else waits for the team." },
  { name: "Dev desk agent", href: "/projects/dev-desk-agent", does: "Links ClickUp tasks, GitHub and Discord, so work and updates stay in step.", gate: "" },
  { name: "Outreach agents", href: "/projects/outreach-agents", does: "Find openings, check the fit, log them in a sheet, then write and follow up.", gate: "Roles that need a human touch are set aside." },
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
      <h3 className="crew-title">Agents I have built, and where a person steps in</h3>
      <ul className="crew">
        {crew.map(agent => (
          <li key={agent.name}>
            <p className="crew-name">{agent.href ? <Link href={agent.href}>{agent.name}</Link> : agent.name}</p>
            <p>{agent.does}</p>
            <p className="crew-gate">{agent.gate}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
