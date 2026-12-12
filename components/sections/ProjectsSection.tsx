import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";

export function ProjectsIntro({ className = "", headingId = "projects-heading" }: { className?: string; headingId?: string }) {
  return (
    <div className={`projects-intro ${className}`.trim()}>
      <div className="projects-intro__eyebrow-marker" aria-hidden="true" />
      <div className="section-marker" aria-hidden="true" />
      <p className="eyebrow">03   /   FEATURED ENGINEERING</p>
      <div className="projects-intro__title-row">
        <div>
          <h2 id={headingId}>
            <span className="projects-title__line">Selected</span><br />
            <span className="projects-title__line">work.</span>
          </h2>
          <p className="projects-intro__description">Carefully engineered. Thoughtfully experienced.</p>
        </div>
        <p className="projects-intro__count">02  /  FEATURED CASE STUDIES</p>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects-heading" className="projects-section" id="projects">
      <div className="projects-section__inner">
        <ProjectsIntro />
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard index={index} key={project.slug} project={project} />)}
        </div>
        <ProjectExplorer />
      </div>
    </section>
  );
}
