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

const mobileLinks = [
  ...desktopLinks,
  { label: "Home", href: "/#home" },
];

export function SiteHeader() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const paletteTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (menuOpen) closeMenu();
        if (document.activeElement === document.body) paletteTriggerRef.current?.focus({ preventScroll: true });
        setPaletteOpen(true);
      }
      if (event.key === "Escape" && menuOpen) {
        closeMenu();
      }
      if (event.key === "Tab" && menuOpen) {
        const last = menuRef.current?.querySelector<HTMLAnchorElement>("nav a:last-child");
        if (event.shiftKey && document.activeElement === menuButtonRef.current) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          menuButtonRef.current?.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 700px)");
    const dismiss = () => setMenuOpen(false);
    desktop.addEventListener("change", dismiss);
    const content = document.querySelectorAll<HTMLElement>("body > main, body > footer, .skip-link");
    content.forEach((element) => { element.inert = true; });
    document.body.classList.add("menu-open");
    menuButtonRef.current?.focus();
    return () => {
      desktop.removeEventListener("change", dismiss);
      document.body.classList.remove("menu-open");
      content.forEach((element) => { element.inert = false; });
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <header className="site-header">
        <Link inert={menuOpen} aria-label="Sakith Wijesinghe, home" className="wordmark" href="/">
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
          {desktopLinks.map((link) => (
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

      <div aria-hidden={!menuOpen} className={`mobile-menu${menuOpen ? " is-open" : ""}`} id="mobile-navigation" inert={!menuOpen} ref={menuRef}>
        <div className="mobile-menu__eyebrow">NAVIGATION / 2026</div>
        <nav aria-label="Mobile navigation">
          {mobileLinks.map((link, index) => (
            <Link href={link.href} key={link.label} onClick={closeMenu}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{link.label}</strong>
            </Link>
          ))}
        </nav>
      </div>

      <CommandPalette onOpenChange={setPaletteOpen} open={paletteOpen} />
    </>
  );
}
