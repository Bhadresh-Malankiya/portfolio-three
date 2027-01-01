"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { facts } from "@/data/model";
import { ask, type Answer } from "@/lib/ask";
import { downloads } from "@/data/downloads";
import { whatsappHref } from "@/lib/contact-links";

const prompts = ["Our app gets slow when it is busy", "Can I trust an AI agent with money?", "Have you led people?", "What are you not good at?"];

/** A question, or a whole job post, answered only from the facts in the data file. */
export default function Ask() {
  const [text, setText] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const out = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  function run(value: string) {
    if (!value.trim()) { box.current?.focus(); return; }
    setText(value);
    setAnswer(ask(value));
    window.setTimeout(() => out.current?.focus({ preventScroll: true }), 30);
  }
  const submit = (event: FormEvent) => { event.preventDefault(); run(text); };

  return (
    <div className="ask-box">
      <form className="ask" onSubmit={submit}>
        <label htmlFor="ask-box">Describe a problem, or paste a job post</label>
        <div>
          <textarea ref={box} id="ask-box" rows={2} value={text} placeholder="Our app gets slow when it is busy" onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); run(text || prompts[0]); } }} />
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
            <p className="answer-line"><b>{answer.have.length} of the {answer.have.length + answer.missing.length} skills</b> I recognise in this post are in my work.{answer.years > 0 && ` It asks for ${answer.years} years. I have been building since 2018.`}</p>
            <ul className="match">{answer.have.map(s => <li key={s.name}><Link href={s.href!}>{s.name}</Link> <small>{s.at}</small></li>)}</ul>
            {answer.missing.length > 0 && <p className="answer-line">I would not claim {answer.missing.map(s => s.name).join(", ")}.</p>}
            <p><a className="button" href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></p>
          </>}
          <p className="answer-note">This runs in your browser. It weighs your words against {facts.length} facts about my work and can only answer from those. <button type="button" className="textlink" onClick={() => { setAnswer(null); setText(""); box.current?.focus(); }}>Ask something else</button></p>
        </div>
      )}
    </div>
  );
}
