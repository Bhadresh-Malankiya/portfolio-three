import type { ReactNode } from "react";

const rush = [
  ["Everyone arrives together", "A whole exam hall presses Start in the same minute, and an hour later it is empty again."],
  ["Two nodes, side by side", "Exams are taken on their own app, which can grow alone. Teachers stay on the admin app and never feel the rush next door."],
  ["One Redis they both read", "Exam questions sit in memory, so the same paper is not fetched from a database for every learner."],
  ["Two databases", "Answers go straight to their own PostgreSQL. A short-lived signed pass carries a learner from one side to the other."],
] as const;

const steady = [
  ["A load balancer in front", "Visitors are spread across several servers. If one stops, the others take its share."],
  ["Servers that come and go", "Auto scaling adds machines when the day gets busy and removes them when it is quiet."],
  ["Redis answers first", "Seven of every ten database reads disappeared, and API replies went from 800 ms to 120 ms."],
  ["A database with a stand-in", "Several database nodes and regular backups, so one failure is not the end of the day."],
  ["Slow work waits in a queue", "Thousands of exam invitations go out through Kafka, away from the people using the page."],
] as const;

function Node({ name, note, className, children }: { name: string; note?: string; className: string; children?: ReactNode }) {
  return <div className={`node ${className}`}>{children}<b>{name}</b>{note && <span>{note}</span>}</div>;
}

/** Quzo.ai on exam day. The scroll walks through it while the scene is held. */
export function Rush() {
  return (
    <section id="systems" className="system" data-step="4" aria-labelledby="rush-title">
      <div className="system-view">
        <div className="system-copy">
          <h2 id="rush-title">Quzo.ai, built for the rush</h2>
          <ol className="stages">{rush.map(([lead, rest]) => <li key={lead}><b>{lead}</b><p>{rest}</p></li>)}</ol>
        </div>
        <div className="plan" role="img" aria-label="Learners reach the exam app. It reads questions from a Redis cache shared with the admin app, and writes answers to its own database. The admin app has a second database.">
          <Node className="n-exam" name="Exam app" note="node one"><i /><i /></Node>
          <Node className="n-admin" name="Admin app" note="node two" />
          <Node className="n-redis" name="Redis" note="shared" />
          <Node className="n-answers is-db" name="Answers" note="PostgreSQL" />
          <Node className="n-teachers is-db" name="Exams" note="PostgreSQL" />
          <span className="n-people">Learners</span>
          <span className="n-staff">Teachers</span>
        </div>
      </div>
    </section>
  );
}

/** ExtendedForms through an ordinary day: no peak to plan for, and no quiet hour to fix things in. */
export function Steady() {
  return (
    <section className="steady" aria-labelledby="steady-title">
      <header>
        <h2 id="steady-title" data-rise>ExtendedForms, built to stay up</h2>
        <p>A forms portal is the opposite problem. People arrive all day, from everywhere, so there is never a good moment to be down.</p>
      </header>
      <div className="plan2" role="img" aria-label="Visitors pass a load balancer, are spread over three servers, read from a Redis cache first, and reach a database with a standby copy. Emails go through a queue.">
        <Node className="s-lb" name="Load balancer" />
        <Node className="s-a" name="Server" />
        <Node className="s-b" name="Server" />
        <Node className="s-c" name="Server" />
        <Node className="s-redis" name="Redis" note="ElastiCache" />
        <Node className="s-main is-db" name="Database" note="RDS" />
        <Node className="s-copy is-db" name="Stand-in" note="in sync" />
        <Node className="s-queue" name="Queue" note="invitations" />
        <span className="s-people">Visitors</span>
      </div>
      <ul className="reasons">{steady.map(([lead, rest]) => <li key={lead}><b>{lead}</b><p>{rest}</p></li>)}</ul>
    </section>
  );
}
