import type { Metadata } from "next";
import ProjectIndex from "@/components/ProjectIndex";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "SaaS, AI and enterprise products built and led by Bhadreshkumar Malankiya, Senior Software Engineer and Technical Lead.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Bhadreshkumar Malankiya",
    description:
      "SaaS, voice AI, e-commerce, and client projects by Bhadreshkumar Malankiya.",
    type: "website",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
    <div className="page">
      <h1>All projects</h1>
      <p className="lede">Employer products, client work and my own builds. Each page says what the problem was, what I did and where it stands today.</p>
      <ProjectIndex />
    </div>
    </>
  );
}
