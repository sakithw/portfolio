export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  previewLabel: string;
  previewDisclosure: string;
  previewNote: string;
  status: string;
  technologyStack: string[];
  verifiedDetails: string[];
  availability: string;
  sourceUrl?: string;
  releaseUrl?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "seek",
    title: "Seek",
    category: "WINDOWS",
    shortDescription: "Local-first Windows 11 file search with opt-in content indexing.",
    previewLabel: "WINDOWS / PREVIEW.6",
    previewDisclosure: "CONCEPT UI / NOT AN APP SCREENSHOT",
    previewNote: "This is a concept illustration made for the Obsidian portfolio, not a capture of Seek.",
    status: "Local preview / 1.0.0-preview.6",
    technologyStack: ["C#", "WPF", ".NET 10", "MVVM", "Everything SDK 2", "SQLite FTS5"],
    verifiedDetails: [
      "Filename and path search uses Everything SDK 2 and requires Everything 1.4.1 or later running as a desktop client; the service alone is not enough.",
      "Content search is opt-in and builds a separate local SQLite FTS5 index for selected folders. The project documents text and code files, text-based PDF, and DOCX extraction; it does not do OCR.",
      "Windows 11 x64 is the current target. Windows 10 compatibility is unverified.",
    ],
    availability: "The local source identifies this as preview 1.0.0-preview.6. No public repository or release was found in the owner's public GitHub repositories.",
  },
  {
    slug: "auto-downloader",
    title: "Auto Downloader",
    category: "EXTENSION",
    shortDescription: "A Chrome extension that attempts one guarded click on supported download pages.",
    previewLabel: "CHROME / V1.0.0",
    previewDisclosure: "PACKAGED EXTENSION ICON / NO POPUP CAPTURE",
    previewNote: "This is the icon included in the published extension package. The project's README says a release popup screenshot has not been captured.",
    status: "Public release / v1.0.0",
    technologyStack: ["JavaScript", "Chrome Extension", "Manifest V3"],
    verifiedDetails: [
      "Supports HTTPS pages on the exact host fuckingfast.co. Users open each file page themselves.",
      "Automation is off by default. When enabled, the extension validates the page control and attempts one click per eligible document; it does not open links, retry, or click a second time.",
      "A click does not guarantee that a download starts or can be confirmed. Manual fallback remains available.",
      "The project is independent and is not affiliated with FitGirl Repacks or FuckingFast.",
    ],
    availability: "Published on GitHub as v1.0.0 with a downloadable ZIP. It is not listed on the Chrome Web Store.",
    sourceUrl: "https://github.com/sakithw/FitGirl-FuckingFast-Auto-Downloader",
    releaseUrl: "https://github.com/sakithw/FitGirl-FuckingFast-Auto-Downloader/releases/download/v1.0.0/FitGirl-FuckingFast-Auto-Downloader-v1.0.0.zip",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
