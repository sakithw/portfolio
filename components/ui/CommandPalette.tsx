"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const destinations = [
  { label: "Seek / File search", href: "/projects/seek", type: "PROJECT" },
  { label: "Auto Downloader", href: "/projects/auto-downloader", type: "PROJECT" },
  { label: "My journey & skills", href: "/#journey", type: "ABOUT" },
  { label: "Start a conversation", href: "/#contact", type: "CONTACT" },
];

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const filtered = useMemo(
    () => destinations.filter((destination) => destination.label.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setQuery("");
      setActiveIndex(0);
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const selectedIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  function handleKeys(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.target !== inputRef.current || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" && filtered.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % filtered.length);
    }
    if (event.key === "ArrowUp" && filtered.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + filtered.length) % filtered.length);
    }
    if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      window.location.assign(filtered[selectedIndex].href);
      onOpenChange(false);
    }
  }

  return (
    <dialog
      aria-labelledby="command-title"
      className="command-dialog"
      onCancel={() => onOpenChange(false)}
      onClose={() => {
        restoreFocusRef.current?.focus();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onOpenChange(false);
      }}
      onKeyDown={handleKeys}
      ref={dialogRef}
    >
      <div className="command-panel">
        <div className="command-panel__topline">
          <span>SW.</span>
          <span>/</span>
          <span>COMMAND CENTER</span>
          <button aria-label="Close command palette" className="command-close" onClick={() => onOpenChange(false)} type="button">
            ×
          </button>
        </div>
        <h2 id="command-title">Find your way around.</h2>
        <label className="command-search">
          <span aria-hidden="true">⌕</span>
          <span className="visually-hidden">Search pages and projects</span>
          <input
            aria-controls="command-results"
            aria-activedescendant={filtered.length ? `command-result-${selectedIndex}` : undefined}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, pages, and actions..."
            ref={inputRef}
            type="search"
            value={query}
          />
          <kbd>ESC</kbd>
        </label>
        <p className="command-caption">SUGGESTED DESTINATIONS</p>
        <div aria-label="Suggested destinations" className="command-list" id="command-results" role="listbox">
          {filtered.length ? (
            filtered.map((destination, index) => (
              <a
                aria-selected={index === selectedIndex}
                className={`command-option${index === selectedIndex ? " is-active" : ""}`}
                href={destination.href}
                id={`command-result-${index}`}
                onClick={() => onOpenChange(false)}
                onFocus={() => setActiveIndex(index)}
                key={destination.href}
                onMouseEnter={() => setActiveIndex(index)}
                role="option"
              >
                <span className="command-option__number">{String(index + 1).padStart(2, "0")}</span>
                <span>{destination.label}</span>
                <span className="command-option__type">{destination.type}</span>
              </a>
            ))
          ) : (
            <p className="command-empty">No matching destination.</p>
          )}
        </div>
        <footer className="command-hints">
          <span>↑ ↓ NAVIGATE</span>
          <span>ENTER OPEN</span>
          <span>ESC CLOSE</span>
        </footer>
      </div>
    </dialog>
  );
}
