import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ExternalLink } from "@/components/site/ExternalLink";
import { Icon } from "@/components/site/Icon";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";
import "@/styles/previews.css";
import "@/styles/case.css";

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
    description: project.description,
    openGraph: { title: project.title, description: project.description, type: "article" },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const [first, ...rest] = project.title.split(" ");

  return (
    <>
      <a className="skip" href="#case">Skip to content</a>
      <SiteHeader section="projects" />
      <main className="case" id="case">
        <section className="case-hero">
          <div className="case-intro">
            <Link className="external case-back" href="/#projects"><Icon name="arrow" />All projects</Link>
            <p className="eyebrow"><Icon name="spark" />{project.status}</p>
            <h1>{first}{rest.length > 0 && <> <em>{rest.join(" ")}</em></>}</h1>
            <p className="case-lead">{project.description}</p>
            {(project.sourceUrl || project.release) && (
              <div className="case-actions">
                {project.sourceUrl && <ExternalLink className="pill primary" href={project.sourceUrl}>View on GitHub</ExternalLink>}
                {project.release && <ExternalLink href={project.release.url}>{project.release.label}</ExternalLink>}
              </div>
            )}
          </div>
          <figure className="case-art">
            <div aria-hidden="true" className="case-frame"><ProjectPreview slug={project.slug} /></div>
            <figcaption>{project.previewNote}</figcaption>
          </figure>
        </section>

        <section aria-labelledby="workflow" className="case-section">
          <h2 id="workflow">How it <em>works</em></h2>
          <ol className="case-steps">
            {project.workflow.map((step, i) => (
              <li key={step.title}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <h3>{step.title}</h3>
                <p>{step.explanation}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="details" className="case-section case-details">
          <div>
            <h2 id="details">In <em>detail</em></h2>
            <ul className="tech">{project.technologyStack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            <p className="case-availability">{project.availability}</p>
          </div>
          <ul className="case-facts">{project.verifiedDetails.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </section>

        <Link className="case-next" href={`/projects/${next.slug}`}>
          <small>Next project</small>
          <strong>{next.title}</strong>
          <span><Icon name="arrow" /></span>
        </Link>
      </main>
      <footer className="site-foot case-foot">
        <span>© 2026 &nbsp; {site.name}</span>
        <span>Sri Lanka</span>
        <Link href="/">Home<Icon name="arrow" /></Link>
      </footer>
    </>
  );
}
