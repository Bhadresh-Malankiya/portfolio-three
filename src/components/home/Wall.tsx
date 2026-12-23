import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";

const pieces = [
  {
    slug: "extendedforms-io", name: "ExtendedForms",
    text: "Timers, proctoring and reports for Google Forms. I led the engineering while it grew past 400K users and 10M online exams, and revenue tripled.",
    shots: [{ src: "/images/extendedforms-live-c.webp", w: 1262, h: 676, alt: "ExtendedForms home page" }],
  },
  {
    slug: "quzo-ai", name: "Quzo.ai",
    text: "An AI exam platform I built from the first commit to launch. Writing the questions went from 30 minutes to 30 seconds.",
    shots: [{ src: "/images/quzo_landing_page-c.webp", w: 1650, h: 752, alt: "Quzo.ai home page" }, { src: "/images/quzo_exam_screen-c.webp", w: 1290, h: 768, alt: "A learner answering a Quzo exam question" }],
  },
  {
    slug: "vocalxi", name: "VocalXI",
    text: "Forms you answer by talking, in English or Hindi. You check every answer before it is sent. Early access.",
    shots: [{ src: "/images/vocalxi-home-c.webp", w: 1250, h: 664, alt: "VocalXI home page" }, { src: "/images/captured/vocalxi-mobile.webp", w: 390, h: 844, alt: "VocalXI on a phone" }],
  },
  {
    slug: "compassrt", name: "CompassRT",
    text: "Live stock prices that stay calm. Trades are batched each second and only the rows that changed repaint.",
    shots: [{ src: "/images/compassrt_1-c.webp", w: 1380, h: 512, alt: "CompassRT live watchlist" }],
  },
  {
    slug: "lazyxi", name: "LazyXI",
    text: "A reel maker for small shops, in English, Hindi and Gujarati. You walk through a library of reels, pick one, and an AI crew remakes it for you. Launching soon.",
    shots: [{ src: "/images/lazyxi-library.webp", w: 1440, h: 860, alt: "LazyXI home page, a walk-through library of reels" }, { src: "/images/lazyxi-voice-phone.webp", w: 780, h: 1688, alt: "LazyXI on a phone, the voice artist at work" }],
  },
];

/** The work hangs on one long wall. Scrolling walks along it. */
export default function Wall() {
  return (
    <section id="work" className="wall" aria-labelledby="work-title">
      <div className="wall-view">
        <div className="wall-track">
          <header className="wall-head">
            <h2 id="work-title">The work, up close</h2>
            <p>Two products I led at ExpressTech, one client build and two of my own. Each one opens a case study with the problem, the decisions and what changed.</p>
          </header>
          {pieces.map(piece => (
            <article key={piece.slug} className={`piece piece-${piece.slug}`}>
              <h3><Link href={`/projects/${piece.slug}`}>{piece.name}</Link></h3>
              <div className="piece-shots">{piece.shots.map(shot => <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 899px) 92vw, 60vw" />)}</div>
              <p>{piece.text}</p>
            </article>
          ))}
          <p className="wall-end"><Link href="/projects">See all {portfolioProjects.length} projects</Link></p>
        </div>
      </div>
    </section>
  );
}
