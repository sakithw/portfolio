import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IntroPreloader } from "@/components/ui/IntroPreloader";
import "@fontsource-variable/dm-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import "./components.css";

export const metadata: Metadata = {
  title: {
    default: "Sakith Wijesinghe — Developer, maker, and curious by default",
    template: "%s — Sakith Wijesinghe",
  },
  description:
    "A portfolio by Sakith Wijesinghe, an Information Technology undergraduate at the University of Moratuwa who learns through hands-on projects.",
  openGraph: {
    title: "Sakith Wijesinghe — Obsidian",
    description: "Thoughtful software. Experimental interactions.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <IntroPreloader />
        {children}
      </body>
    </html>
  );
}
