import Sea from "@/components/dive/Sea";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { downloads } from "@/data/downloads";
import { profile } from "@/data/profile";
import { mailHref, phoneHref, whatsappHref } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hiring a Senior Software Engineer or AI Forward Deployed Engineer? Send Bhadresh Malankiya a message.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Bhadresh Malankiya",
    description: "Hiring for a senior software or AI forward deployed engineer role? Start a conversation with Bhadresh.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
    <Sea fixed={0.05} />
    <section className="contact" aria-labelledby="contact-heading">
      <div>
        <h1 id="contact-heading">Tell me about the role</h1>
        <p className="lede">I’m available immediately and I read every message myself.</p>
        <ul className="contact-ways">
          <li><a href={mailHref}>{profile.email}</a></li>
          <li><a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href={phoneHref}>Call {profile.phone}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={downloads.resume.file} download={downloads.resume.filename}>Download résumé</a></li>
        </ul>
      </div>
      <ContactForm />
    </section>
    </>
  );
}
