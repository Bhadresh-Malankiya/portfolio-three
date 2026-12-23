"use client";

import { useEffect, useRef, useState } from "react";
import { calm } from "./useSeen";

const bank = {
  "Food safety": { q: "A cooked dish has been out of the fridge for five hours. What should the kitchen do?", a: ["Heat it again and serve it", "Throw it away", "Cool it and serve it tomorrow", "Taste a little first"], right: 1, why: "After hours at room temperature, heating does not undo the toxins some bacteria leave behind." },
  "JavaScript": { q: "What does [1, 2, 3].map(parseInt) give you?", a: ["[1, 2, 3]", "[1, NaN, NaN]", "[NaN, NaN, NaN]", "It throws an error"], right: 1, why: "map also passes the index, and parseInt reads that as the number base." },
  "Office privacy": { q: "A caller says she is from payroll and asks for a colleague’s home address. What do you do?", a: ["Give it, she knows the name", "Email it instead", "Refuse and call payroll back", "Ask for her address first"], right: 2, why: "Calling back on a number you already have proves who is asking." },
} as const;
type Topic = keyof typeof bank;

/** Quzo: a topic goes in, a marked question comes out. */
export default function Quiz() {
  const [topic, setTopic] = useState<Topic>("Food safety");
  const [shown, setShown] = useState(1000);
  const [pick, setPick] = useState<number | null>(null);
  const timer = useRef(0);
  const item = bank[topic];
  const size = item.q.length;
  useEffect(() => () => window.clearInterval(timer.current), []);

  function write(next: Topic) {
    window.clearInterval(timer.current);
    setTopic(next); setPick(null);
    if (calm()) { setShown(1000); return; }
    setShown(0);
    let n = 0;
    timer.current = window.setInterval(() => { n += 3; setShown(n); if (n > bank[next].q.length + 30) { window.clearInterval(timer.current); setShown(1000); } }, 32);
  }

  return (
    <div className="quiz">
      <div className="quiz-topics" role="group" aria-label="Pick a topic">
        <span>Write me a question on</span>
        {(Object.keys(bank) as Topic[]).map(name => <button key={name} type="button" className="chip" aria-pressed={topic === name} onClick={() => write(name)}>{name}</button>)}
      </div>
      <p className="quiz-q"><span className="ghost" aria-hidden="true">{item.q}</span><span className="ink">{item.q.slice(0, shown)}</span></p>
      <ol>
        {item.a.map((text, i) => (
          <li key={text} data-in={shown > size + i * 7}>
            <button type="button" disabled={pick !== null} data-mark={pick === null ? undefined : i === item.right ? "right" : i === pick ? "wrong" : "rest"} onClick={() => setPick(i)}>{text}</button>
          </li>
        ))}
      </ol>
      <p className="quiz-why" aria-live="polite">{pick === null ? "Go on, answer it." : `${pick === item.right ? "Right." : "Not this time."} ${item.why}`}</p>
    </div>
  );
}
