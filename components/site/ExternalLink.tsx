import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function ExternalLink({ href, className = "external", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {children}
      <Icon name="arrow" />
    </a>
  );
}
