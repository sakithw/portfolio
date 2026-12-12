"use client";

import { useState } from "react";

type WorkflowStage = { label: string; title: string; explanation: string };
type Workflow = { name: string; stages: WorkflowStage[] };

const workflows: Record<string, Workflow> = {
  seek: {
    name: "Seek",
    stages: [
      { label: "01 / SOURCE", title: "Everything desktop client", explanation: "Filename and path matching uses Everything SDK 2. Everything 1.4.1 or later must be running as a desktop client; the service alone is insufficient." },
      { label: "02 / QUERY", title: "Search names and paths", explanation: "Seek sends the query to the available Everything client and presents matching local files. The content index is a separate, opt-in feature." },
      { label: "03 / CONTENT", title: "Optional local index", explanation: "When selected folders are opted in, text and code plus text-based PDF and DOCX content can be indexed in local SQLite FTS5. There is no OCR." },
    ],
  },
  "auto-downloader": {
    name: "Auto Downloader",
    stages: [
      { label: "01 / SETUP", title: "Automation stays off", explanation: "The extension is off by default. The user chooses whether to enable its guarded behavior." },
      { label: "02 / PAGE", title: "Open a supported page", explanation: "The user manually opens an HTTPS file page on the exact host fuckingfast.co. The extension does not open links." },
      { label: "03 / ATTEMPT", title: "One guarded click", explanation: "For an eligible document, it validates the page control and attempts one click. It does not retry; if the click does not work, the user can use the page manually." },
    ],
  },
};

export function ProjectWorkflow({ slug }: { slug: string }) {
  const workflow = workflows[slug];
  const [activeIndex, setActiveIndex] = useState(0);
  if (!workflow) return null;
  const active = workflow.stages[activeIndex];

  return (
    <section aria-labelledby="workflow-heading" className="project-workflow">
      <p className="eyebrow">EVIDENCE MAP / {workflow.name.toUpperCase()}</p>
      <h2 id="workflow-heading">Explore the workflow</h2>
      <p className="project-workflow__disclosure">An explanatory diagram based on documented behavior; this is not a running product simulation.</p>
      <div aria-label={`${workflow.name} documented workflow stages`} className="project-workflow__stages">
        {workflow.stages.map((stage, index) => (
          <button aria-controls="workflow-detail" aria-pressed={activeIndex === index} className={`project-workflow__stage${activeIndex === index ? " is-active" : ""}`} key={stage.label} onClick={() => setActiveIndex(index)} type="button">
            <span>{stage.label}</span><strong>{stage.title}</strong>
            {index < workflow.stages.length - 1 && <i aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="project-workflow__detail" id="workflow-detail">
        <span>{active.label}</span><p>{active.explanation}</p>
      </div>
    </section>
  );
}