import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { portfolioProjects } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { projectColours } from "@/data/colours";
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

const index = [["agents", "AI agents you can trust", "Accounting agent"], ["quzo", "AI products from zero", "Quzo.ai"], ["vocalxi", "Voice AI", "VocalXI"], ["lazyxi", "Agents as a team", "LazyXI"], ["extendedforms", "Scale and uptime", "ExtendedForms"], ["compassrt", "Real-time interfaces", "CompassRT"]] as const;

const Peek = ({ src, w, h, href, alt }: { src: string; w: number; h: number; href: string; alt: string }) => (
  <Link className="peek" href={href} data-tall={h > w || undefined}><Image src={src} width={w} height={h} alt={alt} sizes={h > w ? "90px" : "240px"} priority /></Link>
);

export function Hello() {
  return (
    <section id="top" className="hello" aria-labelledby="name">
      <h1 id="name"><span aria-hidden="true">{[..."Bhadreshkumar Malankiya"].map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties}>{c === " " ? "\u00a0" : c}</i>)}</span><span className="sr">Bhadreshkumar Malankiya</span></h1>
      <div className="hello-body">
        <p className="hello-say">
          I led the product <Peek src="/images/extendedforms-live-c.webp" w={1262} h={676} href="#extendedforms" alt="ExtendedForms" /> that 400,000 people use, built an AI exam platform <Peek src="/images/quzo_exam_screen-c.webp" w={1290} h={768} href="#quzo" alt="Quzo.ai" /> from its first commit, and make AI agents <Peek src="/images/lazyxi-crew.webp" w={1440} h={860} href="#agents" alt="An agent from LazyXI" /> that know when to stop.
        </p>
        <div className="hello-side">
          <p><b>Senior Software Engineer / Technical Lead<br />Full Stack</b></p>
          <p>Building web software since 2018. Surat, India. Available immediately.</p>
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
        <Project id="agents" name="Accounting agent" skill="AI agents you can trust" line="Go on, try to trick it" text="Built for a client whose customers ask about invoices. The model talks. Role and attribute rules (RBAC and ABAC) decide what it may open, and money and advice always end with a person." stack="RBAC and ABAC, a short list of tools, checks on every request and reply, evals" href="/projects/ai-accounting-agent"><Guard /></Project>
        <Project id="quzo" name="Quzo.ai" skill="AI products from zero" line="A question set in 30 seconds, not 30 minutes" text="An AI exam platform I built at ExpressTech from the first commit to launch, with OpenAI, Claude and Gemini behind one credit system. These three samples were written in advance." stack="Next.js, Node.js, PostgreSQL, pgvector, Stripe" href="/projects/quzo-ai" shot={["/images/quzo_response_report-c.webp", 1600, 905, "A finished exam report in Quzo.ai"]}><Quiz /></Project>
        <Project id="vocalxi" name="VocalXI" skill="Voice AI" line="Forms you answer by talking" text="My own product. It asks, listens in English or Hindi, and fills the form. You check every answer before it is sent." stack="TypeScript, Next.js, Python, Claude" href="/projects/vocalxi" shot={["/images/vocalxi-home-c.webp", 1250, 664, "The VocalXI home page"]}><Talk /></Project>
        <Project id="lazyxi" name="LazyXI" skill="Agents that work as a team" line="One line in, a finished reel out" text="My own product, launching soon. Four agents pass a small shop’s idea along until it is a video, and the owner can change every line on the way." stack="Node.js, Python, Claude, SQS, ffmpeg, Docker" href="/projects/lazyxi"><Crew /></Project>
        <Project id="extendedforms" name="ExtendedForms" skill="Scale and uptime" line="400K+ users, 10M+ exams, 3x revenue" text="Timers, proctoring and reports for Google Forms. At ExpressTech I led its engineering for four years, so exam mornings were my mornings." stack="Laravel, Vue, Next.js, Redis, Kafka, AWS" href="/projects/extendedforms-io" shot={["/images/extendedforms-live-c.webp", 1262, 676, "The ExtendedForms home page"]}><Crowd /></Project>
        <Project id="compassrt" name="CompassRT" skill="Real-time interfaces" line="Fifty trades a second, one calm table" text="A live stock dashboard for a client. Trades are gathered for a second, only the newest price per stock survives, and only changed cells are drawn." stack="React, RxJS, Socket.IO, Node.js, MongoDB" href="/projects/compassrt" shot={["/images/compassrt_1-c.webp", 1380, 512, "The CompassRT watchlist"]}><Ticker /></Project>
      </Stack>
    </section>
  );
}

const more: { slug: string; name: string; text: string; shots: [string, number, number][] }[] = [
  { slug: "bachalo", name: "Bachalo", text: "Restaurants sell the day’s surplus for less, and the rest goes to NGOs for free. My own idea, working with sample data.", shots: [["/images/bachalo-home.webp", 1800, 960], ["/images/bachalo-food-phone.webp", 780, 1688]] },
  { slug: "zwopr", name: "ZWOPR", text: "One place for a German team to write, translate and publish.", shots: [["/images/zwopr_2-c.webp", 1630, 720]] },
  { slug: "jewelxi", name: "JewelXI", text: "A jewellery store with a pendant you can turn.", shots: [["/images/jewelxi-home-c.webp", 1262, 717]] },
  { slug: "helpdesk-ai", name: "HelpXI", text: "A support agent that watches the mailbox and answers only when it is sure. A side project, not launched yet.", shots: [["/images/helpdesk-home.webp", 1517, 914]] },
  { slug: "bps-trading", name: "BPS Trading", text: "Live crypto prices and orders, on the web and in your hand.", shots: [["/images/bps_1.png", 330, 746], ["/images/bps_2.png", 344, 738], ["/images/bps_3.png", 342, 746]] },
];
const shown = new Set(["extendedforms-io", "quzo-ai", "compassrt", "ai-accounting-agent", "vocalxi", "lazyxi", "3d-storefronts", ...more.map(item => item.slug)]);

export function More() {
  const rest = portfolioProjects.filter(project => !shown.has(project.slug));
  return (
    <section className="more" aria-labelledby="more-title">
      <h2 id="more-title">More things I have built</h2>
      <ul>
        {more.map(({ slug, name, text, shots }) => {
          const [bg, fg] = projectColours[slug];
          return (
            <li key={slug} style={{ "--bg": bg, "--fg": fg } as React.CSSProperties}>
              <Link href={`/projects/${slug}`}>
                <b>{name}</b><p>{text}</p>
                <span className="more-shots" data-only={shots.every(([, w, h]) => h > w) ? "phones" : undefined}>{shots.map(([src, w, h]) => <Image key={src} src={src} width={w} height={h} alt="" data-tall={h > w || undefined} sizes={h > w ? "(max-width: 999px) 34vw, 14vw" : "(max-width: 999px) 92vw, 52vw"} />)}</span>
              </Link>
            </li>
          );
        })}
        <li className="more-rest">
          <p>And {rest.length} more, from an airport bag drop to video calls with lawyers.</p>
          <div>{rest.map(project => <Link key={project.slug} href={`/projects/${project.slug}`}>{project.name}</Link>)}</div>
          <Link className="more-all" href="/projects">See all {portfolioProjects.length} projects</Link>
        </li>
      </ul>
    </section>
  );
}

const rails: [string, string][][] = [
  [["gadgets-street-goes-silent", "Earbuds that silence a loud street"], ["ayurveda-kesh-pour", "One thread of hair oil down the page"], ["solar-drag-the-sun", "Drag the sun and the page obeys"], ["mithai-halwai-at-4-am", "A sweet shop at four in the morning"], ["sarees-monday-to-friday", "A saree for each weekday"]],
  [["fragrance-first-rain", "A dry page waiting for rain"], ["gadgets-exploded-earbud", "See inside before you buy"], ["sarees-three-lights", "One saree in three lights"], ["jalebi", "One line of batter draws a jalebi"], ["pharmacy-one-big-button", "A pharmacy with one big button"]],
];

/** The 3D and animated websites, in two rows that drift as the page scrolls. */
export function Shops() {
  return (
    <section id="websites" className="shops" aria-labelledby="shops-title">
      <header className="work-head">
        <h2 id="shops-title">79 websites that tell their story as you scroll</h2>
        <p>My library of 3D and animated designs for 29 kinds of business. Each one starts from a single idea in the product, and the scroll acts it out. Sample brands, built with Three.js, GSAP, Lenis and Framer Motion.</p>
      </header>
      {rails.map((rail, i) => <ul key={i} className="shops-rail" tabIndex={0} aria-label={`Website designs, row ${i + 1}`}>{rail.map(([shot, alt]) => <li key={shot}><Image src={`/images/shop-${shot}.webp`} width={1440} height={856} alt={alt} sizes="(max-width: 999px) 78vw, 40vw" /></li>)}</ul>)}
      <p className="shops-more"><Link href="/projects/3d-storefronts">How I design them</Link></p>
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
      <div className="bye-photo"><Image src="/images/bhadresh.webp" width={900} height={1296} alt="Bhadreshkumar Malankiya" sizes="(max-width: 999px) 78vw, 34vw" /></div>
      <div className="bye-words">
      <h2 id="bye-title">Give me your hard part</h2>
      <a className="bye-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <ul className="row">
        <li><a className="button" href={whatsappHref} target="_blank" rel="noopener noreferrer">Message me on WhatsApp</a></li>
        <li><a href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></li>
        <li><a href={phoneHref}>Call {profile.phone}</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      </ul>
      <p>Available immediately. Based in Surat, India.</p>
      </div>
    </section>
  );
}
