import Image from "next/image";
import { profile } from "@/data/profile";
import { downloads } from "@/data/downloads";
import { phoneHref, whatsappHref } from "@/lib/contact-links";

export default function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-title">
      <div className="closing-copy">
        <h2 id="closing-title" data-rise>Need someone who can lead it and build it?</h2>
        <a className="closing-mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <ul className="closing-links">
          <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href={phoneHref}>Call {profile.phone}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></li>
        </ul>
        <p>Available immediately. Based in Surat, India.</p>
      </div>
      <div className="woven"><Image src="/images/portrait-woven.webp" width={1100} height={1248} alt="" sizes="(max-width: 899px) 100vw, 52vw" /></div>
    </section>
  );
}
