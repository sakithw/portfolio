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
    category: "Windows · file search",
    shortDescription: "Fast file discovery for Windows.",
    previewLabel: "WINDOWS / DESKTOP",
    status: "Project in development",
    verifiedDetails: ["A Windows search project named Seek.", "The Figma handoff describes its goal as fast file discovery."],
  },
  {
    slug: "auto-downloader",
    title: "Auto Downloader",
    category: "Browser extension",
    shortDescription: "Less repetition. Better workflow.",
    previewLabel: "CHROME / EXTENSION",
    status: "Project preview",
    verifiedDetails: ["A browser extension for automating repetitive downloads."],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
