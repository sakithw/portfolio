import Image from "next/image";
import type { CSSProperties } from "react";
import { ExternalLink } from "@/components/site/ExternalLink";
import { Icon } from "@/components/site/Icon";
import { site } from "@/lib/site";

function Letters({ text, delay }: { text: string; delay: number }) {
  return [...text].map((letter, i) => (
    <span key={i} style={{ "--wait": `${(0.055 + i * 0.045 + delay).toFixed(3)}s` } as CSSProperties}>{letter}</span>
  ));
}

/** The studio opening and the "Software Developer" reveal share one pinned stage. */
export function StudioScene() {
  return (
    <section aria-label="Introduction" id="home">
      <div className="stage hero">
        <div className="room layer"><Image alt="" decoding="sync" fetchPriority="high" height={804} loading="eager" src="/assets/studio.webp" unoptimized width={1760} /></div>
        <div aria-hidden="true" className="shutters layer">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>
        <div className="light layer" />
        <canvas aria-hidden="true" className="layer" id="flight" />
        <Image alt={site.name} className="portrait" decoding="sync" height={1140} preload src="/assets/portrait.webp" unoptimized width={1280} />
        <div aria-hidden="true" className="props layer">
          <div className="laptop">SW</div>
          {[1, 2, 3, 4, 5].map((n) => <div className={`bot b${n}`} key={n} />)}
        </div>
        <div className="shade layer" />
        <div className="opening">
          <p className="eyebrow"><Icon name="spark" />Portfolio<span>/</span>2026</p>
          <h1 aria-label={site.name}>
            <span className="word"><Letters delay={0} text="Sakith" /></span>
            <em className="word"><Letters delay={0.19} text="Wijesinghe" /></em>
          </h1>
          <p className="role"><span className="typed"><span>{site.role}</span></span></p>
        </div>
        <a className="scroll-cue" href="#profile">Scroll<span /></a>
        <div className="profile" id="profile">
          <p className="eyebrow"><Icon name="spark" />{site.name}</p>
          <h2>
            <span className="line line-one"><span>Software</span></span>{" "}
            <em className="line line-two"><span>Developer.</span></em>
          </h2>
          <p className="summary">I build software and design interactions for the web.</p>
          <div className="actions">
            <a className="pill primary" href="#projects">View projects<Icon name="arrow" /></a>
            <ExternalLink href={site.github}>GitHub</ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
