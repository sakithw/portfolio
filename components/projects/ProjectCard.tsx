import Link from "next/link";
import type { PortfolioProject } from "@/lib/projects";
import { ProjectPreview } from "@/components/projects/ProjectPreview";

export function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const kind = project.slug === "seek" ? "seek" : "downloader";

  return (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      <div className="project-card__preview">
        <ProjectPreview kind={kind} />
        <span className="project-card__concept-label">CONCEPT UI · NOT AN APP SCREENSHOT</span>
      </div>
      <div className="project-card__body">
        <p className="eyebrow">{String(index + 1).padStart(2, "0")} / {project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.shortDescription}</p>
        <div className="project-card__footer">
          <span>{project.previewLabel}</span>
          <span className="project-card__arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </Link>
  );
}
