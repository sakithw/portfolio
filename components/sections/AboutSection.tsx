const skills = ["React", "JavaScript", "C / C++", "GitHub", "Problem solving"];
const journey = [
  { step: "01 / LEARN", title: "Build the foundations", copy: "University study and the fundamentals behind the tools." },
  { step: "02 / BUILD", title: "Make useful things", copy: "Real tools, small experiments, and lessons from shipping." },
  { step: "03 / SHARE", title: "Learn in the open", copy: "Open source, thoughtful feedback, and continuous learning." },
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
            <h3 id="skills-heading">CURRENT TOOLS &amp; INTERESTS</h3>
            <div className="skill-list">
              {skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
            </div>
            <p className="skills-note">A snapshot of what I’m exploring. Project details are documented separately.</p>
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
