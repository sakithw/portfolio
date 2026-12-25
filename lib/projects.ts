export type ProjectSlug = "codexswitch" | "auto-downloader" | "seek";

export type PortfolioProject = {
  slug: ProjectSlug;
  title: string;
  /** Label above the title in the dialog and case study. */
  kind: string;
  /** Caption under the gallery preview. */
  caption: [string, string];
  /** One sentence for the project list. */
  teaser: string;
  action: string;
  /** Paragraph in the project dialog. */
  summary: string;
  /** Lead paragraph and metadata for the case study. */
  description: string;
  status: string;
  previewNote: string;
  technologyStack: string[];
  workflow: { title: string; explanation: string }[];
  verifiedDetails: string[];
  availability: string;
  sourceUrl?: string;
  release?: { label: string; url: string };
};

export const projects: PortfolioProject[] = [
  {
    slug: "codexswitch",
    title: "CodexSwitch",
    kind: "Windows app",
    caption: ["Windows app", "App screens"],
    teaser: "Manage Codex profiles and launch projects in VS Code from one Windows app.",
    action: "View project",
    summary:
      "Keep different Codex profiles and their project folders together. Pick a profile to open its project in VS Code, or browse your projects and change the workspace.",
    description: "A lightweight, portable Windows app for managing Codex profiles, VS Code environments, projects and GitHub workflows.",
    status: "Public release / v1.0.0",
    previewNote: "App screens with fictional sample profiles and projects.",
    technologyStack: ["Go", "Windows 10 and 11 x64", "VS Code", "Portable .exe"],
    workflow: [
      { title: "Create a profile", explanation: "Give each purpose, such as work or personal projects, its own profile with a name, a color and a default project." },
      { title: "Open VS Code", explanation: "A profile opens its project with its own VS Code settings folder and its own CODEX_HOME. You sign in yourself, through the official Codex extension." },
      { title: "Switch projects", explanation: "Search, pin and reopen projects from the library, and choose which profile opens each one." },
    ],
    verifiedDetails: [
      "It never asks for a ChatGPT password and never reads or copies sign-in tokens. There is no telemetry, account system or background service.",
      "Selected metadata can be backed up and restored without including sign-in credentials.",
      "Independent authenticated Codex sessions and live GitHub account isolation have not been fully verified. Separate local folders do not guarantee separate credentials.",
      "The project is independent and is not affiliated with OpenAI, Microsoft or GitHub.",
    ],
    availability: "Published on GitHub as v1.0.0 under the MIT license. The executable is not code-signed, so Windows SmartScreen may show a warning.",
    sourceUrl: "https://github.com/sakithw/CodexSwitch",
    release: { label: "View v1.0.0 release", url: "https://github.com/sakithw/CodexSwitch/releases/tag/v1.0.0" },
  },
  {
    slug: "auto-downloader",
    title: "Auto Downloader",
    kind: "Chrome extension",
    caption: ["Chrome extension", "Workflow demo"],
    teaser: "Start downloads automatically across supported Chrome tabs.",
    action: "View project",
    summary:
      "One setting controls automation across tabs. The extension checks each supported page for a download button, makes at most one automatic click per page load, and shows status when Chrome provides it.",
    description: "A Chrome extension that attempts one guarded click on supported download pages.",
    status: "Public release / v1.0.0",
    previewNote: "An illustrated workflow with the packaged extension icon. It is not a capture of the extension popup.",
    technologyStack: ["JavaScript", "Chrome Extension", "Manifest V3"],
    workflow: [
      { title: "Automation stays off", explanation: "The extension is off by default. The user chooses whether to enable its guarded behavior." },
      { title: "Open a supported page", explanation: "The user manually opens an HTTPS file page on the exact host fuckingfast.co. The extension does not open links." },
      { title: "One guarded click", explanation: "For an eligible document, it validates the page control and attempts one click. It does not retry; if the click does not work, the user can use the page manually." },
    ],
    verifiedDetails: [
      "Supports HTTPS pages on the exact host fuckingfast.co. Users open each file page themselves.",
      "Automation is off by default. When enabled, the extension validates the page control and attempts one click per eligible document; it does not open links, retry, or click a second time.",
      "A click does not guarantee that a download starts or can be confirmed. Manual fallback remains available.",
      "The project is independent and is not affiliated with FitGirl Repacks or FuckingFast.",
    ],
    availability: "Published on GitHub as v1.0.0 with a downloadable ZIP. It is not listed on the Chrome Web Store.",
    sourceUrl: "https://github.com/sakithw/FitGirl-FuckingFast-Auto-Downloader",
    release: {
      label: "Download v1.0.0",
      url: "https://github.com/sakithw/FitGirl-FuckingFast-Auto-Downloader/releases/download/v1.0.0/FitGirl-FuckingFast-Auto-Downloader-v1.0.0.zip",
    },
  },
  {
    slug: "seek",
    title: "Seek",
    kind: "Visual concept",
    caption: ["Seek", "Concept art"],
    teaser: "A guided walkthrough of the interface concept.",
    action: "View concept",
    summary:
      "A study in depth and motion. A lens travels over a mountain landscape and reveals a closer view of the ridge. Move the lens to see how the layers fit together.",
    description: "Local-first Windows 11 file search with opt-in content indexing.",
    status: "Local preview / 1.0.0-preview.6",
    previewNote: "This is concept art made for the portfolio, not a capture of the Seek app.",
    technologyStack: ["C#", "WPF", ".NET 10", "MVVM", "Everything SDK 2", "SQLite FTS5"],
    workflow: [
      { title: "Everything desktop client", explanation: "Filename and path matching uses Everything SDK 2. Everything 1.4.1 or later must be running as a desktop client; the service alone is insufficient." },
      { title: "Search names and paths", explanation: "Seek sends the query to the available Everything client and presents matching local files. The content index is a separate, opt-in feature." },
      { title: "Optional local index", explanation: "When selected folders are opted in, text and code plus text-based PDF and DOCX content can be indexed in local SQLite FTS5. There is no OCR." },
    ],
    verifiedDetails: [
      "Filename and path search uses Everything SDK 2 and requires Everything 1.4.1 or later running as a desktop client; the service alone is not enough.",
      "Content search is opt-in and builds a separate local SQLite FTS5 index for selected folders. The project documents text and code files, text-based PDF, and DOCX extraction; it does not do OCR.",
      "Windows 11 x64 is the current target. Windows 10 compatibility is unverified.",
    ],
    availability: "The local source identifies this as preview 1.0.0-preview.6. No public repository or release was found in the owner's public GitHub repositories.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
