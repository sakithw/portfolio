const tools = ["Next.js", "TypeScript", "React", "CSS", "Three.js", "GSAP"];
const journey = [
  { step: "01 / STUDY", title: "Information Technology", copy: "Undergraduate at the University of Moratuwa." },
  { step: "02 / SEEK", title: "Windows file discovery", copy: "A project named Seek. Its features and release status need source review." },
  { step: "03 / EXTENSION", title: "Auto Downloader", copy: "A browser extension for repetitive downloads. Implementation details need review." },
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
              I’m an Information Technology undergraduate at the <strong>University of Moratuwa</strong>.
              I learn by turning ideas into software people can use.
            </p>
          </div>
          <div className="skills-panel" aria-labelledby="skills-heading">
            <h3 id="skills-heading">TOOLS USED IN THIS PORTFOLIO</h3>
            <div className="skill-list">
              {tools.map((tool) => <span className="skill-tag" key={tool}>{tool}</span>)}
            </div>
            <p className="skills-note">The portfolio stack is listed here; project stacks remain unverified.</p>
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
