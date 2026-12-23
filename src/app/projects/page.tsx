import Sea from "@/components/dive/Sea";
import type { Metadata } from "next";
import ProjectIndex from "@/components/ProjectIndex";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "SaaS, AI and enterprise products built and led by Bhadresh Malankiya, Senior Software Engineer and AI Forward Deployed Engineer.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Bhadresh Malankiya",
    description:
      "SaaS, voice AI, e-commerce, and client projects by Bhadreshkumar Malankiya.",
    type: "website",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
    <Sea fixed={0.1} />
    <div className="page">
      <h1>All projects</h1>
      <p className="lede">Employer products, client work and my own builds. Each page says what the problem was, what I did and where it stands today.</p>
      <ProjectIndex />
    </div>
    </>
  );
}
