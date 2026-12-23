import Link from "next/link";
import ProjectShots from "@/components/ProjectShots";
import type { PortfolioProject } from "@/data/portfolio";

/** How a request or a trade moves through the two systems people ask about most. */
const paths: Record<string, { title: string; steps: [string, string][] }> = {
  "quzo-ai": {
    title: "How it handles exam day",
    steps: [
      ["Two apps, not one.", "Writing exams and taking exams run separately, so teachers never feel the rush next door."],
      ["A short-lived pass between them.", "A signed token hands the learner from one app to the other."],
      ["Reads come from memory.", "Both apps read exam definitions from one Redis cache."],
      ["Answers have their own database.", "Submissions go straight to a separate PostgreSQL store."],
    ],
  },
  compassrt: {
    title: "How a trade reaches the screen",
    steps: [
      ["One socket in.", "Every viewer shares a single connection to the market feed."],
      ["One second of trades, one price out.", "RxJS buffers the stream and keeps only the newest trade per symbol."],
      ["Only to people watching.", "Each symbol has its own Socket.IO room."],
      ["Only the rows that changed.", "AG Grid updates by row ID, so the table never repaints as a whole."],
    ],
  },
};

export default function ProjectCaseStudy({ project, next }: { project: PortfolioProject; next: PortfolioProject }) {
  const context = project.narrative.filter(text => text !== project.oneLiner && text !== project.problem && text !== project.contribution && text !== `My contribution: ${project.role}.`);
  const path = paths[project.slug];
  return (
    <article>
      <div className="page">
        <header className="page-head">
          <h1>{project.name}</h1>
          <p className="lede">{project.oneLiner}</p>
          <dl className="case-facts">
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Where it stands</dt><dd>{project.status}</dd></div>
            <div><dt>{project.techLabel ?? "Built with"}</dt><dd>{project.tech.join(", ")}</dd></div>
            {project.url && <div><dt>Live</dt><dd><a href={project.url} target="_blank" rel="noopener noreferrer">{project.url.replace(/^https?:\/\/|\/$/g, "")}</a></dd></div>}
          </dl>
        </header>
        {project.images?.length ? <ProjectShots images={project.images} captions={project.imageCaptions} name={project.name} frame={project.frame} /> : project.visualNote && <p className="lede">{project.visualNote}</p>}
      </div>
      <div className="case-body">
        {project.problem !== project.oneLiner && <section className="case-row"><h2>The problem</h2><div><p>{project.problem}</p></div></section>}
        <section className="case-row"><h2>What I did</h2><div><p>{project.contribution}</p>{context.map(text => <p key={text}>{text}</p>)}</div></section>
        {path && <section className="case-row"><h2>{path.title}</h2><div><ol className="steps">{path.steps.map(([lead, rest]) => <li key={lead}><b>{lead}</b> {rest}</li>)}</ol></div></section>}
        {project.decisions.length > 0 && <section className="case-row"><h2>Decisions that shaped it</h2><div><ul>{project.decisions.map(text => <li key={text}>{text}</li>)}</ul></div></section>}
        {project.metrics.length + project.outcomes.length > 0 && (
          <section className="case-row"><h2>What came of it</h2><div>
            {project.metrics.length > 0 && <dl className="numbers">{project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>}
            <ul>{project.outcomes.map(text => <li key={text}>{text}</li>)}</ul>
          </div></section>
        )}
      </div>
      <Link className="case-next" href={`/projects/${next.slug}`}>Next project<strong>{next.name}</strong></Link>
    </article>
  );
}
