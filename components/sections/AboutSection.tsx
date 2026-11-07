const tools = ["Next.js", "TypeScript", "React", "CSS", "Three.js", "GSAP"];
const journey = [
  { step: "01 / STUDY", title: "BSc (Hons) Information Technology", copy: "Pursuing the degree at the University of Moratuwa, Sri Lanka." },
  { step: "02 / SEEK", title: "Windows file search", copy: "A local-first Windows 11 app with Everything filename search and opt-in local content indexing." },
  { step: "03 / EXTENSION", title: "Auto Downloader", copy: "A released Chrome extension that attempts one guarded click on a manually opened supported file page." },
];

export function AboutSection() {
  return (
    <>
      <section aria-labelledby="about-heading" className="about-section" id="about">
        <div className="about-layout">
          <div className="about-copy">
            <p className="eyebrow">A PERSON BEHIND THE PIXELS</p>
            <h2 id="about-heading">Curious.<br />Hands-on.<br /><span>Always building.</span></h2>
            <p className="about-copy__description">
              I’m pursuing a BSc (Hons) in Information Technology at the <strong>University of Moratuwa, Sri Lanka</strong>.
              I learn through hands-on projects and by turning concepts into practical software.
            </p>
          </div>
          <div className="skills-panel" aria-labelledby="skills-heading">
            <h3 id="skills-heading">TOOLS USED IN THIS PORTFOLIO</h3>
            <div className="skill-list">
              {tools.map((tool) => <span className="skill-tag" key={tool}>{tool}</span>)}
            </div>
            <p className="skills-note">Portfolio technologies; project technologies are listed on their detail pages.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="journey-heading" className="journey-section" id="journey">
        <div className="journey-section__inner">
          <p className="eyebrow">CONTINUOUSLY LEARNING / ALWAYS EXPLORING</p>
          <h2 id="journey-heading">The journey</h2>
          <div className="journey-steps">
            {journey.map((item) => (
              <article className="journey-step" key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
