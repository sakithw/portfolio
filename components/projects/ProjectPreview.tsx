import Image from "next/image";
import type { ProjectSlug } from "@/lib/projects";

export const codexScreens = [
  { label: "Profiles", src: "/assets/dash.png", alt: "CodexSwitch profile dashboard" },
  { label: "Projects", src: "/assets/projects.png", alt: "CodexSwitch project library" },
  { label: "New profile", src: "/assets/profiles.png", alt: "CodexSwitch new profile form" },
] as const;

const shot = { width: 1125, height: 851, unoptimized: true } as const;

/** Decorative animated artwork. Interactive wrappers supply the accessible name. */
export function ProjectPreview({ slug }: { slug: ProjectSlug }) {
  if (slug === "codexswitch")
    return (
      <>
        <Image alt="" className="screen back" src={codexScreens[2].src} {...shot} />
        <Image alt="" className="screen one" src={codexScreens[0].src} {...shot} />
        <Image alt="" className="screen two" src={codexScreens[1].src} {...shot} />
      </>
    );
  if (slug === "auto-downloader")
    return (
      <span className="downloads" data-on="">
        <span className="app">
          <span className="app-title">
            <Image alt="" height={512} src="/assets/auto.png" unoptimized width={512} />
            <span>Auto Downloader<small>Chrome extension</small></span>
          </span>
          <span className="auto">Automatic downloads<small>On supported pages</small><i /></span>
        </span>
        <span className="file">Archive.zip<span data-download-label="">Complete</span><i /></span>
      </span>
    );
  return (
    <span className="mountains">
      <span>Seek</span>
      <span className="lens">Seek</span>
    </span>
  );
}
