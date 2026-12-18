import { ArchitectureLab } from "@/components/sections/ArchitectureLab";
import Link from "next/link";

const journey = [
  { step: "01 / STUDY", title: "BSc (Hons) Information Technology", copy: "Pursuing the degree at the University of Moratuwa, Sri Lanka." },
  { step: "02 / SEEK", title: "Windows file search", copy: "A local-first Windows 11 app with Everything filename search and opt-in local content indexing.", href: "/projects/seek" },
  { step: "03 / EXTENSION", title: "Auto Downloader", copy: "A released Chrome extension that attempts one guarded click on a manually opened supported file page.", href: "/projects/auto-downloader" },
];

export function AboutSection() {
  return (
    <>
      <section aria-labelledby="about-heading" className="about-section" id="about">
        <div className="about-layout">
          <div className="about-copy">
            <p className="eyebrow">About / Sri Lanka</p>
            <h2 id="about-heading">I study information technology at the <em>University of Moratuwa.</em></h2>
            <p className="about-copy__description">
              I’m working toward a BSc (Hons) in Information Technology. My projects start with a practical question.
              Which folders should a search tool read? When should a browser extension stop?
            </p>
          </div>
          <ArchitectureLab />
        </div>
      </section>
      <section aria-labelledby="journey-heading" className="journey-section" id="journey">
        <div className="journey-section__inner">
          <p className="eyebrow">05 / STUDY AND PROJECTS</p>
          <h2 id="journey-heading">The journey</h2>
          <div className="journey-steps">
            <span aria-hidden="true" className="journey-progress" />
            {journey.map((item) => (
              <article className="journey-step" key={item.step}>
                <span>{item.step}</span>
                {item.href ? <h3><Link href={item.href}>{item.title}<span aria-hidden="true"> ↗</span></Link></h3> : <h3>{item.title}</h3>}
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
