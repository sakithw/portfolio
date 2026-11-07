import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ActionLink } from "@/components/ui/ActionLink";
import { getProject, projects } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.shortDescription } : {};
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
          <p className="eyebrow">{project.previewLabel} / {project.status}</p>
          <h1>{project.title}</h1>
          <p className="project-detail__lead">{project.shortDescription}</p>
          <div className="project-detail__preview">
            <ProjectPreview kind={kind} />
            <p className="project-detail__caption">CONCEPT UI · NOT A SCREENSHOT OF THE RELEASED APPLICATION</p>
          </div>
          <div className="project-detail__facts">
            <section className="project-detail__fact">
              <h2>CONFIRMED IN THE DESIGN HANDOFF</h2>
              {project.verifiedDetails.map((detail) => <p key={detail}>{detail}</p>)}
            </section>
            <section className="project-detail__fact">
              <h2>DETAILS PENDING SOURCE REVIEW</h2>
              <p>Implemented features, technology choices, screenshots, and release links are not included until verified against the project itself.</p>
            </section>
          </div>
          <p className="project-detail__note">
            This page uses concept copy and an illustrative preview from the Obsidian design. It does not claim that the pictured interface is a working product capture.
          </p>
          <div className="project-detail__actions">
            <ActionLink href="/#projects" variant="secondary">Back to selected work</ActionLink>
            <ActionLink external href="https://github.com/sakithw">Visit GitHub profile</ActionLink>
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
