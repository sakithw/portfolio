"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SectionId } from "@/lib/cinematic/engine";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

const links: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

/**
 * On the home page the links are plain anchors, handled by the cinematic
 * engine. Elsewhere they route back to the matching scene.
 */
export function SiteHeader({ section, home = false }: { section?: SectionId; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const outside = (target: EventTarget | null) =>
      target instanceof Node && !navRef.current?.contains(target) && !menuRef.current?.contains(target);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuRef.current?.focus({ preventScroll: true });
    };
    const onLeave = (event: Event) => {
      if (outside(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  const anchor = (id: SectionId) => (home ? `#${id}` : id === "home" ? "/" : `/#${id}`);
  const Anchor = home ? "a" : Link;

  return (
    <header className={`site-header${home ? " site-header--film" : ""}`}>
      <Anchor aria-label={`${site.name}, home`} className="brand" href={anchor("home")}>SW</Anchor>
      <nav aria-label="Main" className={`site-nav${open ? " open" : ""}`} id="nav" onClick={() => setOpen(false)} ref={navRef}>
        {links.map((link) => (
          <Anchor aria-current={section === link.id ? "location" : undefined} href={anchor(link.id)} key={link.id}>
            {link.label}
          </Anchor>
        ))}
      </nav>
      <Anchor className="talk pill" data-away={section === "contact" ? "" : undefined} href={anchor("contact")}>
        <Icon name="plane" />
        Let’s talk
        <Icon name="arrow" />
      </Anchor>
      <button
        aria-controls="nav"
        aria-expanded={open}
        aria-label="Navigation menu"
        className="menu"
        onClick={() => setOpen((value) => !value)}
        ref={menuRef}
        type="button"
      >
        <i />
        <i />
      </button>
    </header>
  );
}
