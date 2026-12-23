import Image from "next/image";
import Link from "next/link";
import { downloads } from "@/data/downloads";

/** The portrait, the name, and the tie the thread is pulled from. */
export default function Opening() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <Image className="man-shadow" src="/images/portrait-shadow.webp" width={412} height={480} alt="" sizes="60vw" />
      <h1>
        <span className="name-a"><span>Bhadresh</span></span>{" "}
        <span className="name-b"><span>Malankiya</span></span>
      </h1>
      <div className="portrait"><Image src="/images/portrait.webp" width={1168} height={1682} alt="Bhadresh Malankiya in a navy suit and burgundy tie, looking to the right" priority sizes="(max-width: 899px) 120vw, 60vw" /></div>
      <div className="name-over" aria-hidden="true"><span className="name-b"><span>Malankiya</span></span></div>
      <div className="hero-copy">
        <p className="hero-role">Senior full stack engineer, tech lead and AI agent builder</p>
        <p>I find the problem, design the system, write the code and keep it running. Eight years of SaaS, 400K+ users on the biggest one.</p>
        <p className="hero-actions">
          <a className="button" href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a>
          <Link href="#work">See the work</Link>
        </p>
      </div>
    </section>
  );
}
