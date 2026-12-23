"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { facts, layers } from "@/data/model";
import { ask, type Answer } from "@/lib/ask";
import { downloads } from "@/data/downloads";
import { whatsappHref } from "@/lib/contact-links";

const prompts = ["Our app gets slow when it is busy", "Can I trust an AI agent with money?", "Have you led people?", "What are you not good at?"];
const rest = [-3.5, 5, -2.5, 4, -4.5, 3];

export default function Hero() {
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [ready, setReady] = useState(false);
  const out = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { const t = window.setTimeout(() => setReady(true), 500); return () => window.clearTimeout(t); }, []);

  function run(value: string) {
    if (!value.trim()) { box.current?.focus(); return; }
    setText(value);
    setAnswer(ask(value));
    window.setTimeout(() => out.current?.focus({ preventScroll: true }), 30);
  }
  const submit = (event: FormEvent) => { event.preventDefault(); run(text); };
  const top = answer ? Math.max(...Object.values(answer.weights), 1) : 1;

  return (
    <section id="top" className="hero" aria-label="Bhadresh Malankiya" data-ready={ready}>
      <h1><span>Bhadresh</span> <span>Malankiya</span></h1>
      <div className="slices" data-lit={answer ? "true" : undefined}>
        {layers.map((layer, i) => {
          const w = answer?.weights[layer.id] ?? 0;
          return (
            <a key={layer.id} href={`#${layer.id}`} className="slice" data-on={w > 0 && w >= top * 0.6} style={{ "--from": layer.from, "--size": layer.to - layer.from, "--x": answer ? (w / top) * 17 - 3 : rest[i], "--i": i } as React.CSSProperties}>
              <span className="slice-photo" role={i === 0 ? "img" : undefined} aria-label={i === 0 ? "Bhadresh Malankiya in a navy suit and burgundy tie, cut into six layers" : undefined}><i /></span>
              <span className="slice-name">{layer.name} <small>{answer ? `${w}%` : layer.note}</small></span>
            </a>
          );
        })}
      </div>
      <div className="hero-ask">
        <p className="hero-role">Senior full stack engineer, tech lead and AI agent builder. Eight years in training, all of it in production.</p>
        <form className="ask" onSubmit={submit}>
          <label htmlFor="ask">Describe a problem, or paste a job post</label>
          <div>
            <textarea ref={box} id="ask" rows={2} value={text} placeholder="Our app gets slow when it is busy" onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); run(text || prompts[0]); } }} />
            <button type="submit" className="button">Ask</button>
          </div>
        </form>
        {!answer && <ul className="prompts">{prompts.map(p => <li key={p}><button type="button" onClick={() => run(p)}>{p}</button></li>)}</ul>}
        {answer && (
          <div className="answer" ref={out} tabIndex={-1} aria-live="polite">
            {answer.kind !== "job" && <p className="tokens" aria-hidden="true">{answer.tokens.map((t, i) => <span key={i} style={{ "--w": t.weight } as React.CSSProperties}>{t.text}</span>)}</p>}
            {answer.kind === "answer" && answer.lines.map(line => <p key={line.say} className="answer-line">{line.say} <Link href={line.href}>{line.source}</Link></p>)}
            {answer.kind === "unknown" && <p className="answer-line">Nothing I have published answers that, and I would rather not guess. <a href={whatsappHref} target="_blank" rel="noopener noreferrer">Ask me on WhatsApp</a></p>}
            {answer.kind === "job" && <>
              <p className="answer-line"><b>{answer.have.length} of the {answer.have.length + answer.missing.length} skills</b> I recognise in this post are in my work.{answer.years > 0 && ` It asks for ${answer.years} years. I have eight.`}</p>
              <ul className="match">{answer.have.map(s => <li key={s.name}><Link href={s.href!}>{s.name}</Link> <small>{s.at}</small></li>)}</ul>
              {answer.missing.length > 0 && <p className="answer-line">I would not claim {answer.missing.map(s => s.name).join(", ")}.</p>}
              <p><a className="button" href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></p>
            </>}
            <p className="answer-note">This runs in your browser. It weighs your words against {facts.length} facts about my work and can only answer from those. <button type="button" className="textlink" onClick={() => { setAnswer(null); setText(""); box.current?.focus(); }}>Ask something else</button></p>
          </div>
        )}
      </div>
    </section>
  );
}
