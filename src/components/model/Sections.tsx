import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import { layers } from "@/data/model";
import { profile } from "@/data/profile";
import { downloads } from "@/data/downloads";
import { phoneHref, whatsappHref } from "@/lib/contact-links";
import Diagram from "./Diagram";
import Layer from "./Layer";

const card = [
  ["Trained on", "Eight years of production SaaS, 2018 to 2026"],
  ["Largest deployment", "ExtendedForms, 400K+ users and 10M+ online exams"],
  ["Input", "A problem, a sketch, an angry customer"],
  ["Output", "Products, agents and teams that ship twice a month"],
  ["Context window", "From the first customer call to the server bill"],
  ["Temperature", "Low, most of all when production is down"],
] as const;

export function Card() {
  return (
    <section className="card" aria-labelledby="card-title">
      <h2 id="card-title">Model card</h2>
      <dl>{card.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      <p>Joke format, real facts. Each layer below opens up the work behind it.</p>
    </section>
  );
}

const traces = [
  { ask: "The platform will not survive exam day", think: ["Everyone presses Start in the same minute", "They all fetch the same paper", "So the load is a burst, not a size"], did: "Batched exam sessions and rate limits. That settled it, and nothing was rewritten." },
  { ask: "Writing one quiz takes half an hour", think: ["Teachers already have the material", "Typing options is the slow part", "Checking is the part that needs them"], did: "Quzo.ai drafts the questions and the teacher checks them. Half an hour became 30 seconds." },
  { ask: "The live price table keeps freezing", think: ["Trades arrive faster than eyes can read", "Most of them replace each other", "Only the newest per stock matters"], did: "Keep one second of trades, send the newest, repaint only the rows that changed." },
  { ask: "The voice form gets our names wrong", think: ["Names and cities are Indian, the model is general", "Test a Hindi one next to a multilingual one", "Judge them on names, not on demos"], did: "Shipped the Hindi model, because it kept names and cities right." },
];

export function Reasoning() {
  return (
    <Layer id="reasoning" title="The first request is rarely the real problem" lead="Before code, I sit with it. Here are four requests, the thinking in between, and what I shipped.">
      <ol className="traces">
        {traces.map(trace => (
          <li key={trace.ask}>
            <h3>{trace.ask}</h3>
            <ul data-p>{trace.think.map(step => <li key={step}>{step}</li>)}</ul>
            <p>{trace.did}</p>
          </li>
        ))}
      </ol>
    </Layer>
  );
}

const pieces = [
  { slug: "extendedforms-io", name: "ExtendedForms", text: "Timers, proctoring and reports for Google Forms. I led the engineering while it grew past 400K users and revenue tripled.", src: "/images/extendedforms-live-c.webp", w: 1262, h: 676, alt: "ExtendedForms home page" },
  { slug: "quzo-ai", name: "Quzo.ai", text: "An AI exam platform, built from the first commit to launch.", src: "/images/quzo_exam_screen-c.webp", w: 1290, h: 768, alt: "A learner answering a Quzo exam question" },
  { slug: "vocalxi", name: "VocalXI", text: "Forms you answer by talking, in English or Hindi. My own product, in early access.", src: "/images/vocalxi-home-c.webp", w: 1250, h: 664, alt: "VocalXI home page" },
  { slug: "compassrt", name: "CompassRT", text: "Live stock prices that stay calm, however fast the trades arrive.", src: "/images/compassrt_1-c.webp", w: 1380, h: 512, alt: "CompassRT live watchlist" },
];

const shops = [
  ["gadgets-street-goes-silent", "Earbuds that switch the street off"],
  ["ayurveda-kesh-pour", "One thread of oil down the whole page"],
  ["gadgets-exploded-earbud", "An earbud that comes apart in 3D"],
  ["sarees-monday-to-friday", "A saree for each weekday"],
  ["mithai-halwai-at-4-am", "A sweet shop at four in the morning"],
  ["solar-drag-the-sun", "Drag the sun, watch the meter run back"],
  ["sarees-three-lights", "One saree under three lights"],
  ["fragrance-first-rain", "Rain that uncovers the words"],
] as const;

export function Vision() {
  return (
    <Layer id="vision" title="Screens that make sense before you read them" lead="Two products I led at ExpressTech, one of my own and one client build. Each opens a case study.">
      <div className="pieces" id="work">
        {pieces.map(piece => (
          <article key={piece.slug} data-p>
            <Link href={`/projects/${piece.slug}`} tabIndex={-1} aria-hidden="true"><Image src={piece.src} width={piece.w} height={piece.h} alt={piece.alt} sizes="(max-width: 899px) 94vw, 56vw" /></Link>
            <h3><Link href={`/projects/${piece.slug}`}>{piece.name}</Link></h3>
            <p>{piece.text}</p>
          </article>
        ))}
      </div>
      <p className="clients" id="custom">
        Also trained on a <Link href="/projects/bps-trading">crypto trading platform</Link>, a <Link href="/projects/collahead">driver app</Link> that proves each stop, <Link href="/projects/rightful">video consultations</Link> for lawyers in Australia, a <Link href="/projects/zwopr">publishing workspace</Link> for a German team, <Link href="/projects/kexy-restaurants">split payouts</Link> for restaurants, a <Link href="/projects/hey-buddy">pet tracker</Link> and an airport <Link href="/projects/ebaggagedrop">bag drop kiosk</Link>. <Link href="/projects">All {portfolioProjects.length} projects</Link>
      </p>
      <div className="shops" id="shops" data-p>
        <h3>One prompt, ten very different shops</h3>
        <p>My own series. Each site acts out a single idea from the product, with a working bag. Brands and prices are samples. <Link href="/projects/3d-storefronts">See the series</Link></p>
        <ul>{shops.map(([id, text]) => <li key={id}><Image src={`/images/shop-${id}.webp`} width={1440} height={856} alt={text} sizes="(max-width: 899px) 78vw, 36vw" /><p>{text}</p></li>)}</ul>
      </div>
    </Layer>
  );
}

const heads = [
  ["Engineering", "Design, code review, two releases a month"],
  ["Support", "The hard customer calls, solved for good"],
  ["SEO", "Fast pages that search can read"],
  ["Marketing", "Marketplace listing, launches, case studies"],
  ["Planning", "What to build next, and what to leave out"],
] as const;

export function Attention() {
  return (
    <Layer id="attention" title="Every department, looking at the same release" lead="On ExtendedForms I managed more than code. Engineering, support, SEO and marketing had different jobs and one date, and I kept them on it. Revenue tripled in four years.">
      <div className="heads" data-p>
        <ul>{heads.map(([name, does]) => <li key={name}><b>{name}</b><span>{does}</span></li>)}</ul>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{heads.map(([name], i) => <path key={name} d={`M0 ${10 + i * 20}C55 ${10 + i * 20} 45 50 100 50`} vectorEffect="non-scaling-stroke" />)}</svg>
        <p>One release</p>
      </div>
    </Layer>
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

export function Memory() {
  return (
    <Layer id="memory" title="Two products, two kinds of pressure" lead="One is quiet until an exam starts. The other is never quiet. They needed opposite designs, so I drew them that way. The red dots are requests.">
      <div className="system" id="systems">
        <h3>Quzo.ai takes a rush</h3>
        <Diagram id="quzo" />
        <ul>{rush.map(([lead, text]) => <li key={lead}><b>{lead}</b><p>{text}</p></li>)}</ul>
      </div>
      <div className="system">
        <h3>ExtendedForms stays up</h3>
        <Diagram id="forms" />
        <ul>{steady.map(([lead, text]) => <li key={lead}><b>{lead}</b><p>{text}</p></li>)}</ul>
      </div>
    </Layer>
  );
}

const evals = [
  { what: "Page load", before: "3.2 s", after: "1.2 s", ratio: 0.375, how: "Server rendering with Next.js" },
  { what: "API response", before: "800 ms", after: "120 ms", ratio: 0.15, how: "Redis in front, 70% fewer database reads" },
  { what: "Slowest busy page", before: "30 s", after: "5 s", ratio: 0.167, how: "Caching and TanStack Query" },
  { what: "Writing exam questions", before: "30 min", after: "30 s", ratio: 0.0167, how: "Question generation in Quzo.ai" },
  { what: "Bugs that reached customers", before: "all", after: "a quarter", ratio: 0.25, how: "Jest and Cypress on every release" },
];

export function Evals() {
  return (
    <section id="speed" className="evals" aria-labelledby="evals-title">
      <h2 id="evals-title">Evals, before and after me</h2>
      <dl>
        {evals.map(row => (
          <div key={row.what} data-p style={{ "--r": row.ratio } as React.CSSProperties}>
            <dt>{row.what}<small>{row.how}</small></dt>
            <dd><i /><s>{row.before}</s><strong>{row.after}</strong></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const phone = (src: string, alt: string) => <Image src={`/images/${src}.webp`} width={780} height={1688} alt={alt} sizes="(max-width: 899px) 44vw, 18vw" />;

export function Action() {
  return (
    <Layer id="action" title="What comes out is a thing people can use" lead="Three of my own, in three states: nearly out, working, and on the desk.">
      <article className="made made-lazy" id="lazyxi">
        <div className="made-copy">
          <h3>LazyXI</h3>
          <p className="made-state">Launching soon</p>
          <p>Type one line and a crew of agents makes the reel: a writer, an art director, a voice artist and an editor. For small shops, in English, Hindi and Gujarati. You can change any line before it is made.</p>
          <p><Link href="/projects/lazyxi">See how a reel is made</Link></p>
        </div>
        <div className="made-shots" data-p>
          <Image src="/images/lazyxi-library.webp" width={1440} height={860} alt="LazyXI home page, a walk-through library of reels" sizes="(max-width: 899px) 94vw, 62vw" />
          {phone("lazyxi-crew-phone", "LazyXI on a phone, the crew at work")}
        </div>
      </article>
      <article className="made made-food" id="ideas">
        <div className="made-copy">
          <h3>Bachalo</h3>
          <p className="made-state">Works end to end, with sample data</p>
          <p>Good food should not end up in a bin. Restaurants in Surat sell the day&apos;s surplus for less, and what is still left goes to NGOs for free. Six kinds of people use it, and each gets their own screens.</p>
          <p><Link href="/projects/bachalo">See how Bachalo works</Link></p>
        </div>
        <div className="made-phones" data-p>
          {phone("bachalo-food-phone", "Bachalo app: food near you at half price")}
          {phone("bachalo-dish-phone", "Bachalo app: one dish, with time left to collect it")}
          {phone("bachalo-ngo-phone", "Bachalo app: free meals an NGO can take, with temperature and serve-by time")}
          {phone("bachalo-design-map-phone", "An early Bachalo design that starts from a map")}
        </div>
      </article>
      <article className="made made-rent">
        <div className="made-copy">
          <h3>Rent, without the knock</h3>
          <p className="made-state">On my desk now</p>
          <p>Many small landlords still collect rent in person and keep it in a diary. In this app the bank does the asking, a shared meter is split fairly, and both sides see the same record. The app never holds the money.</p>
        </div>
        <div className="bill" role="img" aria-label="Sample rent bill for January, paid automatically">
          <p className="bill-head"><b>January</b><span>Room 4</span></p>
          <dl>
            <div><dt>Rent</dt><dd>₹8,500</dd></div>
            <div><dt>Electricity, 1 of 3 shares</dt><dd>₹640</dd></div>
            <div><dt>Late fee</dt><dd>₹0</dd></div>
            <div className="bill-total"><dt>Total</dt><dd>₹9,140</dd></div>
          </dl>
          <p>Paid by itself on the 5th. Sample bill.</p>
        </div>
      </article>
    </Layer>
  );
}

export function Deploy() {
  return (
    <section id="contact" className="deploy" aria-labelledby="deploy-title" data-p>
      <div className="deploy-copy">
        <h2 id="deploy-title">Ready to deploy on your team</h2>
        <p>No API key. One conversation is enough to start.</p>
        <a className="deploy-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <ul>
          <li><a className="button" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a className="button" href={downloads.resume.file} download={downloads.resume.filename}>Résumé</a></li>
          <li><a href={phoneHref}>Call {profile.phone}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
        <p>Available immediately. Based in Surat, India.</p>
      </div>
      <div className="slices" aria-hidden="true">{layers.map((layer, i) => <span key={layer.id} className="slice" style={{ "--from": layer.from, "--size": layer.to - layer.from, "--x": [-26, 34, -18, 40, -32, 22][i], "--i": i } as React.CSSProperties}><span className="slice-photo"><i /></span></span>)}</div>
    </section>
  );
}
