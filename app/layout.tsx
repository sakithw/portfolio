import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "@/styles/globals.css";

const sans = localFont({ src: "./fonts/Sans.woff2", variable: "--font-sans", weight: "100 900", display: "swap" });
const display = localFont({ src: "./fonts/DM.woff2", variable: "--font-display", weight: "100 1000", display: "swap" });
const serif = localFont({ src: "./fonts/It.woff2", variable: "--font-serif", weight: "100 900", display: "swap", adjustFontFallback: "Times New Roman" });
const sign = localFont({ src: "./fonts/Sign.woff2", variable: "--font-sign", display: "swap", adjustFontFallback: false, fallback: ["cursive"] });
const code = localFont({ src: "./fonts/Code.woff2", variable: "--font-code", display: "swap", adjustFontFallback: false, fallback: ["monospace"] });

const description = "Sakith Wijesinghe, software developer in Sri Lanka. Explore CodexSwitch, Auto Downloader and the Seek concept.";

export const metadata: Metadata = {
  title: { default: "Sakith Wijesinghe — Software Developer", template: "%s — Sakith Wijesinghe" },
  description,
  openGraph: { title: "Sakith Wijesinghe — Software Developer", description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#090909", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html className={[sans, display, serif, sign, code].map((font) => font.variable).join(" ")} lang="en">
      <body>{children}</body>
    </html>
  );
}
