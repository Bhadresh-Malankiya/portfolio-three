import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { portfolioProjects } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { downloads } from "@/data/downloads";
import { phoneHref, whatsappHref } from "@/lib/contact-links";
import Ask from "./Ask";
import Crew from "./Crew";
import Crowd from "./Crowd";
import Diagram from "./Diagram";
import Guard from "./Guard";
import Quiz from "./Quiz";
import Race from "./Race";
import Stack from "./Stack";
import Talk from "./Talk";
import Ticker from "./Ticker";

const index = [["extendedforms", "Scale and uptime", "ExtendedForms"], ["quzo", "AI products from zero", "Quzo.ai"], ["compassrt", "Real-time interfaces", "CompassRT"], ["agents", "AI agents you can trust", "Accounting agent"], ["vocalxi", "Voice AI", "VocalXI"], ["lazyxi", "Agents as a team", "LazyXI"]] as const;

const Peek = ({ src, w, h, href, alt }: { src: string; w: number; h: number; href: string; alt: string }) => (
  <Link className="peek" href={href} data-tall={h > w || undefined}><Image src={src} width={w} height={h} alt={alt} sizes={h > w ? "90px" : "240px"} priority /></Link>
);

export function Hello() {
  return (
    <section id="top" className="hello" aria-labelledby="name">
      <h1 id="name"><span aria-hidden="true">{[..."Bhadresh Malankiya"].map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties}>{c === " " ? "\u00a0" : c}</i>)}</span><span className="sr">Bhadresh Malankiya</span></h1>
      <div className="hello-body">
        <p className="hello-say">
          I led the product <Peek src="/images/extendedforms-live-c.webp" w={1262} h={676} href="#extendedforms" alt="ExtendedForms" /> that 400,000 people use, built an AI exam platform <Peek src="/images/quzo_exam_screen-c.webp" w={1290} h={768} href="#quzo" alt="Quzo.ai" /> from its first commit, and make AI agents <Peek src="/images/lazyxi-crew.webp" w={1440} h={860} href="#agents" alt="An agent from LazyXI" /> that know when to stop.
        </p>
        <div className="hello-side">
          <p><b>Senior Software Engineer<br />AI Forward Deployed Engineer</b></p>
          <p>Eight years. Surat, India. Available immediately.</p>
          <p className="row"><a className="button" href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a><Link href="#contact">Talk to me</Link></p>
          <p className="row"><Link href="#ask">Check me against your job post</Link></p>
        </div>
      </div>
      <ul className="skills" aria-label="What I am good at">{index.map(([id, skill, name]) => <li key={id} className={id}><Link href={`#${id}`}><b>{skill}</b><span>{name}</span></Link></li>)}</ul>
    </section>
  );
}

function Project({ id, name, skill, line, text, stack, href, shot, children }: { id: string; name: string; skill: string; line: string; text: string; stack: string; href: string; shot?: readonly [string, number, number, string]; children: ReactNode }) {
  return (
    <article id={id} className={`project ${id}`} aria-labelledby={`${id}-name`}>
      <div className="project-in">
        <header><h3 id={`${id}-name`}>{name}</h3><p>{skill}</p></header>
        <div className="project-run">{children}</div>
        <div className="project-copy">
          {shot && <Image className="project-shot" src={shot[0]} width={shot[1]} height={shot[2]} alt={shot[3]} sizes="(max-width: 999px) 92vw, 30vw" />}
          <p className="project-line">{line}</p>
          <p>{text}</p>
          <p className="project-stack">{stack}</p>
          <p><Link href={href}>Full story</Link></p>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <header className="work-head">
        <h2 id="work-title">Don’t take my word for it. Try the work.</h2>
        <p>Six projects, and a small working piece of the hard part of each one. Nothing here is a video. Numbers inside the demos are made up. Numbers about me are not.</p>
      </header>
      <Stack>
        <Project id="extendedforms" name="ExtendedForms" skill="Scale and uptime" line="400K+ users, 10M+ exams, 3x revenue" text="Timers, proctoring and reports for Google Forms. At ExpressTech I led its engineering for four years, so exam mornings were my mornings." stack="Laravel, Vue, Next.js, Redis, Kafka, AWS" href="/projects/extendedforms-io" shot={["/images/extendedforms-live-c.webp", 1262, 676, "The ExtendedForms home page"]}><Crowd /></Project>
        <Project id="quzo" name="Quzo.ai" skill="AI products from zero" line="A question set in 30 seconds, not 30 minutes" text="An AI exam platform I built at ExpressTech from the first commit to launch, with OpenAI, Claude and Gemini behind one credit system. These three samples were written in advance." stack="Next.js, Node.js, PostgreSQL, pgvector, Stripe" href="/projects/quzo-ai" shot={["/images/quzo_response_report-c.webp", 1600, 905, "A finished exam report in Quzo.ai"]}><Quiz /></Project>
        <Project id="compassrt" name="CompassRT" skill="Real-time interfaces" line="Fifty trades a second, one calm table" text="A live stock dashboard for a client. Trades are gathered for a second, only the newest price per stock survives, and only changed cells are drawn." stack="React, RxJS, Socket.IO, Node.js, MongoDB" href="/projects/compassrt" shot={["/images/compassrt_1-c.webp", 1380, 512, "The CompassRT watchlist"]}><Ticker /></Project>
        <Project id="agents" name="Accounting agent" skill="AI agents you can trust" line="Go on, try to trick it" text="Built for a client whose customers ask about invoices. The model talks. Plain code decides what it may open, and money and advice always end with a person." stack="Tool permissions, input and output checks, human handoff" href="/projects/ai-accounting-agent"><Guard /></Project>
        <Project id="vocalxi" name="VocalXI" skill="Voice AI" line="Forms you answer by talking" text="My own product, in early access. It asks, listens in English or Hindi, and fills the form. You check every answer before it is sent." stack="TypeScript, FastAPI, Deepgram, Claude" href="/projects/vocalxi" shot={["/images/vocalxi-home-c.webp", 1250, 664, "The VocalXI home page"]}><Talk /></Project>
        <Project id="lazyxi" name="LazyXI" skill="Agents that work as a team" line="One line in, a finished reel out" text="My own product, launching soon. Four agents pass a small shop’s idea along until it is a video, and the owner can change every line on the way." stack="Node.js, Python, Claude, SQS, ffmpeg, Docker" href="/projects/lazyxi"><Crew /></Project>
      </Stack>
    </section>
  );
}

const more = [
  ["/images/bachalo-home.webp", 1800, 960, "Bachalo", "Surplus restaurant food, sold cheap or given to NGOs", "/projects/bachalo"],
  ["/images/bachalo-food-phone.webp", 780, 1688, "Bachalo app", "The same day’s food, near you", "/projects/bachalo"],
  ["/images/shop-gadgets-street-goes-silent.webp", 1440, 856, "Earbud store", "Put them in and the street goes quiet", "/projects/3d-storefronts"],
  ["/images/zwopr_2-c.webp", 1630, 720, "ZWOPR", "Publishing workspace for a German team", "/projects/zwopr"],
  ["/images/shop-ayurveda-kesh-pour.webp", 1440, 856, "Hair oil store", "One thread of oil down the whole page", "/projects/3d-storefronts"],
  ["/images/bps_1.png", 330, 746, "BPS Trading", "Live crypto trading, web and phone", "/projects/bps-trading"],
  ["/images/jewelxi-home-c.webp", 1262, 717, "JewelXI", "A jewellery store with a pendant you can turn", "/projects/jewelxi"],
] as const;

export function More() {
  return (
    <section className="more" aria-labelledby="more-title">
      <header className="more-head"><h2 id="more-title">And the rest of the shelf</h2><p><Link href="/projects">All {portfolioProjects.length} projects</Link></p></header>
      <ul tabIndex={0} aria-label="More projects">{more.map(([src, w, h, name, text, href]) => <li key={src} style={{ aspectRatio: undefined, "--r": w / h } as React.CSSProperties}><Link href={href}><Image src={src} width={w} height={h} alt="" sizes={h > w ? "220px" : "(max-width: 999px) 84vw, 50vw"} /><b>{name}</b> <span>{text}</span></Link></li>)}</ul>
    </section>
  );
}

export function Speed() {
  return (
    <section id="speed" className="speed" aria-labelledby="speed-title">
      <h2 id="speed-title">You can feel the difference</h2>
      <Race />
    </section>
  );
}

const rush = [
  ["Two nodes", "Exams run on their own app and grow alone. Teachers never feel the rush next door."],
  ["One Redis", "Both apps read it, so the same paper is not fetched from a database for every learner."],
  ["Two databases", "Answers go straight to their own PostgreSQL. A short-lived signed pass links the two sides."],
] as const;
const steady = [
  ["No single point to lose", "A load balancer spreads visitors over several servers. If one stops, the others take its share."],
  ["Servers come and go", "Auto scaling adds machines when the day gets busy and removes them when it is quiet."],
  ["Slow work waits outside", "Thousands of invitations go through Kafka, away from the people using the page."],
] as const;

export function Systems() {
  return (
    <section id="systems" className="systems" aria-labelledby="systems-title">
      <header className="systems-head"><h2 id="systems-title">Two products, two opposite designs</h2><p>Quzo.ai is quiet until an exam starts. ExtendedForms is never quiet. Every moving dot is a request.</p></header>
      <div className="system"><h3>Quzo.ai takes a rush</h3><Diagram id="quzo" /><ul>{rush.map(([lead, text]) => <li key={lead}><b>{lead}</b><p>{text}</p></li>)}</ul></div>
      <div className="system"><h3>ExtendedForms stays up</h3><Diagram id="forms" /><ul>{steady.map(([lead, text]) => <li key={lead}><b>{lead}</b><p>{text}</p></li>)}</ul></div>
    </section>
  );
}

const run = [
  ["Engineering", "Design, code review, two releases a month, 75% fewer bugs reaching customers"],
  ["Support", "The hard enterprise calls, solved for good"],
  ["SEO", "Fast pages that search can read"],
  ["Marketing", "Marketplace listing, launches, case studies"],
  ["Planning", "What to build next, and what to leave out"],
] as const;

export function Teams() {
  return (
    <section id="teams" className="teams" aria-labelledby="teams-title">
      <header><h2 id="teams-title">I ran more than the code</h2><p>On ExtendedForms, five kinds of work had to land on the same release date. I managed all five.</p></header>
      <ul>{run.map(([name, does]) => <li key={name}><b>{name}</b><span>{does}</span></li>)}</ul>
    </section>
  );
}

export function Question() {
  return (
    <section id="ask" className="question" aria-labelledby="ask-title">
      <h2 id="ask-title">Hiring? Paste the job post</h2>
      <p>You get the skills I really have, where I used them, and the ones I don’t have. Or just ask me something.</p>
      <Ask />
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bye" aria-labelledby="bye-title">
      <h2 id="bye-title">Give me your hard part</h2>
      <a className="bye-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <ul className="row">
        <li><a className="button" href={whatsappHref} target="_blank" rel="noopener noreferrer">Message me on WhatsApp</a></li>
        <li><a href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></li>
        <li><a href={phoneHref}>Call {profile.phone}</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      </ul>
      <p>Available immediately. Based in Surat, India.</p>
    </section>
  );
}
