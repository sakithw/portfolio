"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/projects";

export function ProjectExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const selectedProject = projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  return (
    <section aria-labelledby="project-explorer-heading" className="project-explorer">
      <div className="project-explorer__header">
        <div>
          <p className="eyebrow">PROJECT UNIVERSE / VERIFIED DETAILS</p>
          <h3 id="project-explorer-heading">Choose a project.<br /><span>Follow the evidence.</span></h3>
        </div>
        <p>Explore documented work, technologies, and availability.</p>
      </div>
      <div aria-label="Select a project" className="project-explorer__selectors">
        {projects.map((project, index) => (
          <button
            aria-controls="project-explorer-detail"
            aria-pressed={selectedSlug === project.slug}
            className={`project-explorer__selector${selectedSlug === project.slug ? " is-active" : ""}`}
            key={project.slug}
            onClick={() => setSelectedSlug(project.slug)}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")} / {project.category}</span>
            <strong>{project.title}</strong>
            <i aria-hidden="true">↗</i>
          </button>
        ))}
      </div>
      <article aria-live="polite" className="project-explorer__detail" id="project-explorer-detail">
        <div className="project-explorer__summary">
          <p className="eyebrow">{selectedProject.status}</p>
          <p>{selectedProject.verifiedDetails[0]}</p>
          <Link className="project-explorer__link" href={`/projects/${selectedProject.slug}`}>
            Open {selectedProject.title} case study <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="project-explorer__stack">
          <span className="eyebrow">TECHNOLOGY</span>
          <ul aria-label={`${selectedProject.title} technologies`}>
            {selectedProject.technologyStack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <p>{selectedProject.availability}</p>
        </div>
      </article>
    </section>
  );
}
