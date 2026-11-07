"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CommandPalette } from "@/components/ui/CommandPalette";

const desktopLinks = [
  { label: "Work", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Contact", href: "/#contact" },
];

const tabletLinks = [desktopLinks[0], desktopLinks[1], desktopLinks[3]];
const mobileLinks = [
  { label: "Work", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Home", href: "/" },
];

export function SiteHeader() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const paletteTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (document.activeElement === document.body) paletteTriggerRef.current?.focus({ preventScroll: true });
        setPaletteOpen(true);
      }
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <header className="site-header">
        <Link aria-label="Sakith Wijesinghe, home" className="wordmark" href="/">
          SW.
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {desktopLinks.map((link) => (
            <Link href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Tablet navigation" className="tablet-nav">
          {tabletLinks.map((link) => (
            <Link href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            aria-label="Open command palette"
            className="palette-trigger"
            onClick={() => {
              paletteTriggerRef.current?.focus({ preventScroll: true });
              setPaletteOpen(true);
            }}
            ref={paletteTriggerRef}
            type="button"
          >
            <span>CTRL</span> K
          </button>
          <a className="header-github" href="https://github.com/sakithw" rel="noreferrer" target="_blank">
            Visit GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          className="mobile-menu-trigger"
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuButtonRef}
          type="button"
        >
          {menuOpen ? "CLOSE ×" : "MENU +"}
        </button>
      </header>

      <div aria-hidden={!menuOpen} className={`mobile-menu${menuOpen ? " is-open" : ""}`} id="mobile-navigation" inert={!menuOpen}>
        <div className="mobile-menu__eyebrow">NAVIGATION / 2026</div>
        <nav aria-label="Mobile navigation">
          {mobileLinks.map((link, index) => (
            <Link href={link.href} key={link.label} onClick={closeMenu}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{link.label}</strong>
            </Link>
          ))}
        </nav>
        <p>CLICK TO EXPLORE</p>
      </div>

      <CommandPalette onOpenChange={setPaletteOpen} open={paletteOpen} />
    </>
  );
}
