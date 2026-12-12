import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CinematicExperience } from "@/components/cinematic/CinematicExperience";
import { CinematicNarrative } from "@/components/cinematic/CinematicNarrative";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <CinematicExperience>
          <ProjectsSection />
        </CinematicExperience>
        <CinematicNarrative>
          <AboutSection />
          <ContactSection />
        </CinematicNarrative>
      </main>
    </>
  );
}
