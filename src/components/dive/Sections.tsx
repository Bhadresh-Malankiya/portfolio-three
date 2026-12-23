import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { downloads } from "@/data/downloads";
import { phoneHref, whatsappHref } from "@/lib/contact-links";
import Ask from "./Ask";
import Diagram from "./Diagram";

/** The surface. One touch makes a ring, and the page goes under it. */
export function Surface() {
  return (
    <section id="top" className="surface" data-cross="down" data-depth="0" aria-label="Bhadresh Malankiya">
      <div className="surface-view">
        <h1><span>Bhadresh Malankiya</span>Follow one tap.</h1>
        <div className="surface-copy">
          <p>Somebody touches a screen, and the answer is there. I am the engineer who builds everything in between.</p>
          <p className="surface-role">Senior software engineer and AI forward deployed engineer</p>
          <p className="row"><Link className="button" href="#contact">Talk to me</Link><a href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></p>
        </div>
      </div>
    </section>
  );
}

const pieces = [
  { slug: "extendedforms-io", name: "ExtendedForms", fact: "400K+ people", text: "Timers, proctoring and reports for Google Forms. I led the engineering while more than ten million online exams went through it and revenue tripled.", shots: [["/images/extendedforms-live-c.webp", 1262, 676, "ExtendedForms home page"]] },
  { slug: "quzo-ai", name: "Quzo.ai", fact: "30 minutes to 30 seconds", text: "An AI exam platform I built from the first commit to launch. That is how much faster a teacher gets a set of questions.", shots: [["/images/quzo_response_report-c.webp", 1600, 905, "Quzo.ai report on a finished exam"]] },
  { slug: "vocalxi", name: "VocalXI", fact: "English and Hindi", text: "Forms you answer by talking. You check every answer before it is sent. My own product, in early access.", shots: [["/images/vocalxi-home-c.webp", 1250, 664, "VocalXI home page"], ["/images/captured/vocalxi-mobile.webp", 390, 844, "VocalXI on a phone"]] },
  { slug: "compassrt", name: "CompassRT", fact: "Once a second", text: "Live stock prices that stay calm. Trades are gathered each second, and only the rows that changed are drawn again.", shots: [["/images/compassrt_1-c.webp", 1380, 512, "CompassRT live watchlist"]] },
  { slug: "lazyxi", name: "LazyXI", fact: "One line in, a reel out", text: "A crew of agents writes, voices and edits a reel for a small shop. My own product, launching soon.", shots: [["/images/lazyxi-library.webp", 1440, 860, "LazyXI home page, a walk-through library of reels"], ["/images/lazyxi-crew-phone.webp", 780, 1688, "LazyXI on a phone, the crew at work"]] },
  { slug: "bachalo", name: "Bachalo", fact: "Good food, not bin food", text: "Restaurants in Surat sell the day's surplus for less, and the rest goes to NGOs for free. It works end to end today, with sample data.", shots: [["/images/bachalo-home.webp", 1800, 960, "Bachalo website"], ["/images/bachalo-food-phone.webp", 780, 1688, "Bachalo app, food near you at half price"]] },
] as const;

/** Sunlit water: the part people touch. */
export function Work() {
  return (
    <section id="work" className="work" data-depth="0.03" aria-labelledby="work-title">
      <header className="zone-head">
        <h2 id="work-title">Just under the surface is the part people touch</h2>
        <p>Two products I led at ExpressTech, one client build and three of my own. Each opens the full story.</p>
      </header>
      {pieces.map((piece, i) => (
        <article key={piece.slug} className="piece" data-side={i % 2 ? "r" : "l"} data-depth={(0.05 + i * 0.024).toFixed(3)} data-p>
          <Link className="piece-shots" href={`/projects/${piece.slug}`} tabIndex={-1} aria-hidden="true" data-two={piece.shots.length > 1 || undefined}>
            {piece.shots.map(([src, w, h, alt]) => <Image key={src} src={src} width={w} height={h} alt={alt} data-tall={h > w || undefined} sizes={h > w ? "(max-width: 899px) 26vw, 14vw" : "(max-width: 899px) 94vw, 60vw"} />)}
          </Link>
          <div className="piece-copy">
            <h3><Link href={`/projects/${piece.slug}`}>{piece.name}</Link></h3>
            <p className="piece-fact">{piece.fact}</p>
            <p>{piece.text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

const shops = [
  ["gadgets-street-goes-silent", "Earbuds that switch the street off"],
  ["ayurveda-kesh-pour", "One thread of oil down the whole page"],
  ["gadgets-exploded-earbud", "An earbud that comes apart"],
  ["sarees-monday-to-friday", "A saree for each weekday"],
  ["mithai-halwai-at-4-am", "A sweet shop at four in the morning"],
  ["solar-drag-the-sun", "Drag the sun, watch the meter run back"],
] as const;

export function More() {
  return (
    <section className="more" data-depth="0.2" aria-label="More work">
      <p className="clients" id="custom">
        Further out there is a <Link href="/projects/bps-trading">crypto trading platform</Link>, a <Link href="/projects/collahead">driver app</Link> that proves each stop, <Link href="/projects/rightful">video consultations</Link> for lawyers in Australia, a <Link href="/projects/zwopr">publishing workspace</Link> for a German team, <Link href="/projects/kexy-restaurants">split payouts</Link> for restaurants, a <Link href="/projects/hey-buddy">pet tracker</Link> and an airport <Link href="/projects/ebaggagedrop">bag drop kiosk</Link>.
      </p>
      <div className="shops" id="shops">
        <h3>And ten shops that each act out one idea</h3>
        <p>My own series of store websites, each with a working bag. Brands and prices are samples. <Link href="/projects/3d-storefronts">See the series</Link></p>
        <ul tabIndex={0} aria-label="Store websites">{shops.map(([id, text]) => <li key={id}><Image src={`/images/shop-${id}.webp`} width={1440} height={856} alt={text} sizes="(max-width: 899px) 78vw, 34vw" /><p>{text}</p></li>)}</ul>
      </div>
      <p className="all"><Link href="/projects">All {portfolioProjects.length} projects</Link></p>
    </section>
  );
}

const crew = [
  ["Engineering", "Design, code review, two releases a month"],
  ["Support", "The hard customer calls, solved for good"],
  ["SEO", "Fast pages that search can read"],
  ["Marketing", "Marketplace listing, launches, case studies"],
  ["Planning", "What to build next, and what to leave out"],
] as const;

export function Teams() {
  return (
    <section id="teams" className="teams" data-depth="0.31" data-diver="0.74,0.3,1.1" data-diver-phone="0.3,0.74,1.1" aria-labelledby="teams-title">
      <h2 id="teams-title">Nobody dives alone</h2>
      <p className="teams-lead">On ExtendedForms I managed more than code. Five kinds of work, one release date, and I was the one holding the line.</p>
      <ul data-depth="0.36" data-diver="0.74,0.3,1.1">{crew.map(([name, does]) => <li key={name} data-p><b>{name}</b><span>{does}</span></li>)}</ul>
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
    <section id="systems" className="systems" data-depth="0.62" aria-labelledby="systems-title">
      <header className="zone-head">
        <h2 id="systems-title">Down here there is no light, only load</h2>
        <p>One product is quiet until an exam starts. The other is never quiet. They needed opposite designs. Every moving light below is a request.</p>
      </header>
      <div className="system" data-depth="0.66">
        <h3>Quzo.ai takes a rush</h3>
        <Diagram id="quzo" />
        <ul>{rush.map(([lead, text]) => <li key={lead}><b>{lead}</b><p>{text}</p></li>)}</ul>
      </div>
      <div className="system" data-depth="0.72">
        <h3>ExtendedForms stays up</h3>
        <Diagram id="forms" />
        <ul>{steady.map(([lead, text]) => <li key={lead}><b>{lead}</b><p>{text}</p></li>)}</ul>
      </div>
    </section>
  );
}

const pressure = [
  { what: "Page load", before: "3.2 s", after: "1.2 s", ratio: 0.375, how: "Moved to server rendering" },
  { what: "API answer", before: "800 ms", after: "120 ms", ratio: 0.15, how: "Redis in front, 70% fewer database reads" },
  { what: "Slowest busy page", before: "30 s", after: "5 s", ratio: 0.167, how: "Caching and TanStack Query" },
  { what: "Bugs reaching customers", before: "all of them", after: "one in four", ratio: 0.25, how: "Jest and Cypress on every release" },
];

export function Pressure() {
  return (
    <section id="speed" className="pressure" data-depth="0.8" data-diver="0.74,0.66,1" data-diver-phone="0.3,0.74,1" aria-labelledby="pressure-title">
      <h2 id="pressure-title">What the pressure took off</h2>
      <dl data-depth="0.83">
        {pressure.map(row => (
          <div key={row.what} data-p style={{ "--r": row.ratio } as React.CSSProperties}>
            <dt>{row.what}<small>{row.how}</small></dt>
            <dd><s>{row.before}</s><i aria-hidden="true" /><strong>{row.after}</strong></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Question() {
  return (
    <section id="ask" className="question" data-depth="0.97" aria-labelledby="ask-title">
      <h2 id="ask-title">Send a question down</h2>
      <p>Type a problem, or paste a whole job post. You get what I have really done, and what I have not.</p>
      <Ask />
    </section>
  );
}

/** The way up: the sea floor falls away and the page comes out into morning. */
export function Air() {
  return (
    <section id="contact" className="air" data-cross="up" data-depth="0.97" aria-labelledby="air-title">
      <div className="air-view">
        <h2 id="air-title">Back in the air. What are we building?</h2>
        <a className="air-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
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
