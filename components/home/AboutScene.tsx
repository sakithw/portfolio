import Image from "next/image";
import { Fragment } from "react";

const biography = [
  "I’m Sakith Wijesinghe.",
  "I build tools that make everyday tasks simpler. On the web, I use motion to show how things work.",
];
const technologies = ["TypeScript", "React", "Next.js", "Three.js", "GSAP"];

function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>{i > 0 && " "}<span className="bio-word"><span>{word}</span></span></Fragment>
  ));
}

export function AboutScene() {
  return (
    <section aria-labelledby="who" id="about">
      <div className="about-stage">
        <div className="bio">
          <figure className="bio-photo">
            <div><Image alt="" height={1140} src="/assets/portrait.webp" unoptimized width={1280} /></div>
            <span aria-hidden="true" className="signature">Sakith</span>
          </figure>
          <div className="about-text">
            <h2 className="eyebrow" id="who">Who I am</h2>
            <p><Words text={biography[0]} /><br /><Words text={biography[1]} /></p>
            <ul className="tech">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
