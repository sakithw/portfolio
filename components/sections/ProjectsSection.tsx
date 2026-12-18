import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";

export function ProjectsIntro({ className = "", headingId = "projects-heading" }: { className?: string; headingId?: string }) {
  return (
    <div className={`projects-intro ${className}`.trim()}>
      <p className="eyebrow">03 / Project index</p>
      <div className="projects-intro__title-row">
        <h2 id={headingId}>Selected work</h2>
        <p className="projects-intro__count">Two case studies</p>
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
