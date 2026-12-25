import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { Icon } from "@/components/site/Icon";
import { projects } from "@/lib/projects";

type WorkSceneProps = { selected: number; onChoose: (index: number) => void; onOpen: (index: number, opener: HTMLElement) => void };

export function WorkScene({ selected, onChoose, onOpen }: WorkSceneProps) {
  const total = String(projects.length).padStart(2, "0");
  return (
    <section aria-labelledby="selected" id="projects">
      <div className="index">
        <h2 id="selected">Selected <em>work</em></h2>
        {projects.map((project, i) => {
          const active = i === selected;
          return (
            <article className={`work-row${active ? " chosen" : ""}`} key={project.slug}>
              <h3>
                <button aria-controls={`summary-${project.slug}`} aria-expanded={active} onClick={(event) => (active ? onOpen(i, event.currentTarget) : onChoose(i))} type="button">
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {project.title}
                  <span><Icon name="arrow" /></span>
                </button>
              </h3>
              <div className="expand" id={`summary-${project.slug}`} inert={!active}>
                <div>
                  <p>{project.teaser}</p>
                  <button className="details" onClick={(event) => onOpen(i, event.currentTarget)} type="button">{project.action}<Icon name="arrow" /></button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="gallery">
        <button aria-label={`Explore ${projects[selected].title}`} className="screens" onClick={(event) => onOpen(selected, event.currentTarget)} type="button">
          {projects.map((project, i) => (
            <span aria-hidden="true" className={`preview${i === selected ? " active" : i < selected ? " before" : ""}`} key={project.slug}>
              <ProjectPreview slug={project.slug} />
            </span>
          ))}
        </button>
        <div className="caption" key={selected}>
          <span>{projects[selected].caption[0]}<span>/</span>{projects[selected].caption[1]}</span>
          <span>{String(selected + 1).padStart(2, "0")}<span>/</span>{total}</span>
        </div>
        <div className="progress" />
      </div>
    </section>
  );
}
