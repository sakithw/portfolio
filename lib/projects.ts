export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  previewLabel: string;
  status: string;
  verifiedDetails: string[];
};

export const projects: PortfolioProject[] = [
  {
    slug: "seek",
    title: "Seek",
    category: "Windows",
    shortDescription: "A Windows file discovery project.",
    previewLabel: "WINDOWS / DESKTOP",
    status: "Details pending source review",
    verifiedDetails: ["A Windows search project named Seek.", "The Figma handoff describes its goal as fast file discovery."],
  },
  {
    slug: "auto-downloader",
    title: "Auto Downloader",
    category: "Extension",
    shortDescription: "An extension for automating repetitive downloads.",
    previewLabel: "BROWSER / EXTENSION",
    status: "Details pending source review",
    verifiedDetails: ["A browser extension for automating repetitive downloads."],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
