"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioProjects, selectedWork } from "@/data/portfolio";

const projects = [...selectedWork, ...portfolioProjects.filter(project => !selectedWork.includes(project))];
const filters = {
  "Everything": () => true,
  "In production or delivered": (p: { experiment?: boolean }) => !p.experiment,
  "My own builds and experiments": (p: { experiment?: boolean }) => Boolean(p.experiment),
} as const;
type Filter = keyof typeof filters;

export default function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("Everything");
  const visible = projects.filter(filters[filter]);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {(Object.keys(filters) as Filter[]).map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
      </div>
      <p className="skip-status" role="status" style={{ position: "absolute", left: -9999 }}>{visible.length} projects shown</p>
      <ul className="index">
        {visible.map(project => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>
              <h2>{project.name}</h2>
              <p>{project.oneLiner}</p>
              {project.images?.[0] && <Image src={project.images[0]} alt="" width={300} height={172} sizes="150px" />}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
