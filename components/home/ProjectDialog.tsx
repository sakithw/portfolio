"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { codexScreens } from "@/components/projects/ProjectPreview";
import { ExternalLink } from "@/components/site/ExternalLink";
import { Icon } from "@/components/site/Icon";
import { projects, type ProjectSlug } from "@/lib/projects";

function CodexDemo() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div aria-label="App screen" className="switches" role="group">
        {codexScreens.map((screen, i) => (
          <button aria-pressed={i === active} key={screen.label} onClick={() => setActive(i)} type="button">{screen.label}</button>
        ))}
      </div>
      <Image alt={codexScreens[active].alt} className="case-shot" height={851} loading="eager" src={codexScreens[active].src} unoptimized width={1125} />
    </>
  );
}

function DownloadDemo() {
  const [enabled, setEnabled] = useState(false);
  const [percent, setPercent] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 2400;
    let start = 0;
    let frame = requestAnimationFrame(function tick(now) {
      start ||= now;
      const done = Math.min(1, (now - start) / duration);
      setPercent(done * 100);
      if (done < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [enabled]);

  function toggle() {
    setPercent(0);
    setTouched(true);
    setEnabled((value) => !value);
  }
  const status = !enabled
    ? touched ? "Automatic downloads are off." : "Turn on automation to preview a sample download."
    : percent < 100 ? "Downloading Archive.zip…" : "Archive.zip · Demo complete";

  return (
    <>
      <div className="try">
        <Image alt="" height={512} src="/assets/auto.png" unoptimized width={512} />
        <div><strong>Automatic downloads</strong><span>Interactive demo</span></div>
        <button aria-checked={enabled} aria-label="Automatic downloads" onClick={toggle} role="switch" type="button" />
      </div>
      <div className="demo-status" role="status">{status}</div>
      <progress aria-label="Sample download progress" max={100} value={percent} />
    </>
  );
}

function SeekDemo() {
  const [position, setPosition] = useState(50);
  return (
    <>
      <div className="seek-demo" style={{ "--pos": `${position}%` } as CSSProperties}><span>Seek</span><i /></div>
      <label>
        Lens position
        <input max={80} min={20} onChange={(event) => setPosition(Number(event.target.value))} type="range" value={position} />
      </label>
    </>
  );
}

const demos: Record<ProjectSlug, () => React.ReactNode> = { codexswitch: CodexDemo, "auto-downloader": DownloadDemo, seek: SeekDemo };

/** Modal detail window. The native dialog supplies the focus trap; the home page returns focus to the opener. */
export function ProjectDialog({ index, onClose }: { index: number | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const project = index === null ? null : projects[index];

  useEffect(() => {
    const dialog = ref.current;
    if (project && dialog && !dialog.open) dialog.showModal();
  }, [project]);

  function onBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) event.currentTarget.close();
  }

  const Demo = project && demos[project.slug];
  return (
    <dialog aria-labelledby="project-name" className="project-dialog" onClick={onBackdrop} onClose={onClose} ref={ref}>
      <button aria-label="Close project" className="close" onClick={() => ref.current?.close()} type="button"><Icon name="close" /></button>
      {project && Demo && (
        <div>
          <p className="eyebrow">{project.kind}</p>
          <h2 id="project-name">{project.title}</h2>
          <p>{project.summary}</p>
          <Demo />
          <div className="dialog-actions">
            {project.sourceUrl && <ExternalLink className="primary pill" href={project.sourceUrl}>View on GitHub</ExternalLink>}
            <Link className="external" href={`/projects/${project.slug}`}>Read case study<Icon name="arrow" /></Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
