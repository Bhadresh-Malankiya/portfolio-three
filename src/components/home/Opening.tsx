import Image from "next/image";
import Link from "next/link";
import { downloads } from "@/data/downloads";

const learners = Array.from({ length: 26 }, (_, i) => ({ x: Math.round(14 + ((i * 0.7549) % 1) * 116), y: Math.round(18 + ((i * 0.5698) % 1) * 200), d: Math.round(((i * 0.618) % 1) * 100) / 100 }));

/** Exam traffic: everyone arrives together, the cache absorbs it, answers go to their own store. */
function SystemDrawing() {
  return (
    <svg className="draw-system" viewBox="0 0 640 260" role="img" aria-label="Learners reach the exam app, which reads from a Redis cache and writes answers to its own database. The admin app is separate.">
      <g className="wires"><path d="M150 120H268" /><path d="M372 104C420 104 420 60 470 60" /><path d="M372 136C420 136 420 180 470 180" /></g>
      <g className="crowd">{learners.map((dot, i) => <circle key={i} cx={dot.x} cy={dot.y} r="4" style={{ animationDelay: `${-dot.d * 3.4}s` }} />)}</g>
      <g className="flow"><circle r="4.5"><animateMotion dur="1.3s" repeatCount="indefinite" path="M150 120H268" /></circle><circle r="4.5"><animateMotion dur="1s" repeatCount="indefinite" path="M372 104C420 104 420 60 470 60" /></circle><circle r="4.5"><animateMotion dur="2.2s" repeatCount="indefinite" path="M372 136C420 136 420 180 470 180" /></circle></g>
      <text x="320" y="116" textAnchor="middle" className="big">Exam app</text><text x="320" y="138" textAnchor="middle">scales alone</text>
      <text x="484" y="56" className="big">Redis cache</text><text x="484" y="77">repeated reads</text>
      <text x="484" y="177" className="big">Answers</text><text x="484" y="198">own database</text>
      
    </svg>
  );
}

/** Five branches, one main line, regular releases. */
function BranchDrawing() {
  const starts = [40, 110, 180, 250, 320];
  return (
    <svg className="draw-branch" viewBox="0 0 640 230" role="img" aria-label="Five branches of work reviewed and merged into one line of releases">
      <path className="main" d="M10 200H630" />
      {starts.map((x, i) => <path key={x} className="branch" pathLength="1" d={`M${x} 200C${x + 40} 200 ${x + 26} ${40 + i * 30} ${x + 80} ${40 + i * 30}H${x + 170}C${x + 230} ${40 + i * 30} ${x + 210} 200 ${x + 260} 200`} />)}
      {starts.map((x, i) => <circle key={x} className="commit" cx={x + 125} cy={40 + i * 30} r="6" />)}
      {[330, 470, 600].map(x => <circle key={x} className="release" cx={x} cy="200" r="10" />)}
    </svg>
  );
}

export const roles = [
  { key: "full", title: "Full stack, end to end", body: "Interface, API, data, payments, deployment. I build all of it, then I look after it in production." },
  { key: "ai", title: "AI first, with limits", body: "Agents, voice and retrieval inside real products. OpenAI, Claude and Gemini do the work. People approve what matters." },
  { key: "scale", title: "Systems built for the rush", body: "On exam day everyone arrives in the same minute. So taking an exam runs as its own app, with a cache in front of the data." },
  { key: "lead", title: "Lead of a team of five", body: "Code review, mentoring, release planning and the hard customer calls. Two releases a month, and 75% fewer bugs reaching customers." },
] as const;

export default function Opening() {
  return (
    <section id="top" className="opening" aria-label="Introduction">
      <div className="stage">
        <div className="stage-wall" aria-hidden="true" />
        <div className="hero">
          <h1>
            <span className="name-a">Bhadresh</span>{" "}
            <span className="name-b">Malankiya</span>
          </h1>
          <div className="hero-copy">
            <p className="hero-role">Senior full stack engineer and tech lead</p>
            <p>I lead the team, design the system and still write the code. Eight years of SaaS, and lately AI agents that do real work.</p>
            <p className="hero-actions">
              <a className="button" href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a>
              <Link href="#work">See the work</Link>
            </p>
          </div>
        </div>
        <div className="portrait"><Image src="/images/portrait.webp" width={1168} height={1682} alt="Bhadresh Malankiya in a navy suit, looking to the right" priority sizes="(max-width: 899px) 90vw, 50vw" /></div>
        <ol className="roles">
          {roles.map(role => (
            <li key={role.key} className={`role role-${role.key}`}>
              <h2>{role.title}</h2>
              <p>{role.body}</p>
              <div className="props">
                {role.key === "full" && <>
                  <Image src="/images/quzo_dashboard-c.webp" alt="Quzo.ai assessment dashboard" width={1610} height={652} sizes="38vw" />
                  <Image src="/images/quzo_response_report-c.webp" alt="Quzo.ai response report" width={1600} height={905} sizes="30vw" />
                  <Image src="/images/collahead_1.webp" alt="Driver app with a live route" width={420} height={890} sizes="14vw" />
                </>}
                {role.key === "ai" && <>
                  <Image src="/images/lazyxi-library.webp" alt="LazyXI home page, a walk-through library of reels" width={1440} height={860} sizes="38vw" />
                  <Image src="/images/helpdesk_1.png" alt="HelpXI support agent" width={1517} height={914} sizes="30vw" />
                  <Image src="/images/captured/vocalxi-mobile.webp" alt="VocalXI voice agent on a phone" width={390} height={844} sizes="14vw" />
                </>}
                {role.key === "scale" && <SystemDrawing />}
                {role.key === "lead" && <BranchDrawing />}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
