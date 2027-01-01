import Link from "next/link";
import { profile } from "@/data/profile";
import { downloads } from "@/data/downloads";

export default function Footer() {
  return (
    <footer className="footer">
      <p>Bhadreshkumar Malankiya, {new Date().getFullYear()}</p>
      <ul>
        <li><Link href="/projects">All projects</Link></li>
        <li><Link href="/field-guide">Interview guides</Link></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href={downloads.resume.file} download={downloads.resume.filename}>Résumé</a></li>
      </ul>
    </footer>
  );
}
