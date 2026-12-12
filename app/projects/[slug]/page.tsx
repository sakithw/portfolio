import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectWorkflow } from "@/components/projects/ProjectWorkflow";
import { ActionLink } from "@/components/ui/ActionLink";
import { getProject, projects } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const kind = project.slug === "seek" ? "seek" : "downloader";

  return (
    <>
      <a className="skip-link" href="#project-content">Skip to content</a>
      <SiteHeader />
      <main className="project-detail" id="project-content">
        <div className="project-detail__inner">
          <Link className="project-detail__back" href="/#projects">← ALL PROJECTS</Link>
          <p className="eyebrow">{project.category} / {project.status}</p>
          <h1>{project.title}</h1>
          <p className="project-detail__lead">{project.shortDescription}</p>
          <div className="project-detail__preview">
            <ProjectPreview kind={kind} />
            <p className="project-detail__caption">{project.previewDisclosure}</p>
          </div>
          <ProjectWorkflow slug={project.slug} />
          <div className="project-detail__facts">
            <section className="project-detail__fact">
              <h2>VERIFIED PROJECT DETAILS</h2>
              <ul className="project-detail__list">
                {project.verifiedDetails.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </section>
            <section className="project-detail__fact">
              <h2>TECHNOLOGY / AVAILABILITY</h2>
              <ul className="project-detail__technologies">
                {project.technologyStack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <p className="project-detail__availability">{project.availability}</p>
            </section>
          </div>
          <p className="project-detail__note">{project.previewNote}</p>
          <div className="project-detail__actions">
            <ActionLink href="/#projects" variant="secondary">Back to selected work</ActionLink>
            {project.sourceUrl && <ActionLink external href={project.sourceUrl} variant="secondary">View GitHub source</ActionLink>}
            {project.releaseUrl && <ActionLink external href={project.releaseUrl}>Download v1.0.0</ActionLink>}
          </div>
        </div>
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} / MADE WITH CURIOSITY</span>
        <Link href="/">HOME ↑</Link>
      </footer>
    </>
  );
}
