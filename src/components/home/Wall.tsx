import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";

const pieces = [
  {
    slug: "extendedforms-io", name: "ExtendedForms",
    text: "Timers, proctoring and reports for Google Forms. I led the engineering while it grew past 400K users and 10M online exams, and revenue tripled.",
    shots: [{ src: "/images/extendedforms-live.jpg", w: 1275, h: 717, alt: "ExtendedForms home page" }],
  },
  {
    slug: "quzo-ai", name: "Quzo.ai",
    text: "An AI exam platform I built from the first commit to launch. Writing the questions went from 30 minutes to 30 seconds.",
    shots: [{ src: "/images/quzo_landing_page.png", w: 1650, h: 858, alt: "Quzo.ai home page" }, { src: "/images/quzo_exam_screen.png", w: 1693, h: 911, alt: "A learner answering a Quzo exam question" }],
  },
  {
    slug: "vocalxi", name: "VocalXI",
    text: "Forms you answer by talking, in English or Hindi. You check every answer before it is sent. Early access.",
    shots: [{ src: "/images/vocalxi-home.jpg", w: 1265, h: 712, alt: "VocalXI home page" }, { src: "/images/captured/vocalxi-mobile.webp", w: 390, h: 844, alt: "VocalXI on a phone" }],
  },
  {
    slug: "compassrt", name: "CompassRT",
    text: "Live stock prices that stay calm. Trades are batched each second and only the rows that changed repaint.",
    shots: [{ src: "/images/compassrt_1.webp", w: 1440, h: 720, alt: "CompassRT live watchlist" }],
  },
  {
    slug: "lazyxi", name: "LazyXI",
    text: "Type one line and get a finished short video with script, voice and captions. In development.",
    shots: [{ src: "/images/lazyxi-scenes.webp", w: 1440, h: 1020, alt: "LazyXI scene editor with a Gujarati script" }, { src: "/images/lazyxi-home.webp", w: 1440, h: 730, alt: "LazyXI home page" }],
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
