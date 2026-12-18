import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <div className="hero-copy">
        <p className="eyebrow">01 &nbsp; / &nbsp; Software developer &nbsp; / &nbsp; Sri Lanka</p>
        <h1 id="hero-title">Sakith <em>Wijesinghe</em></h1>
        <p className="hero-description">
          I build tools for everyday file tasks, from searching a Windows desktop to handling downloads in Chrome.
        </p>
        <div className="hero-actions">
          <ActionLink href="#projects">Explore projects</ActionLink>
          <ActionLink external href="https://github.com/sakithw" variant="secondary">GitHub</ActionLink>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image className="folio-still" src="/assets/folio.webp" width={1050} height={900} alt="" unoptimized priority />
      </div>
      <div className="hero-meta">
        <span className="scroll-label">↓ &nbsp; Scroll to explore</span>
        <span>01 &nbsp; Seek &emsp; / &emsp; 02 &nbsp; Auto Downloader</span>
      </div>
    </section>
  );
}
