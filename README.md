# Obsidian — Cinematic Developer Portfolio

An original, immersive developer portfolio by Sakith Wijesinghe.

**Status:** Responsive portfolio and original [project folio](docs/FOLIO_REVIEW.md) implemented locally. Project claims have been checked against local project sources and public GitHub release metadata. Seek remains an unpublished local preview without a public source/release link; Auto Downloader has a public v1.0.0 release. Final owner review items are listed in [docs/RELEASE_APPROVAL_CHECKLIST.md](docs/RELEASE_APPROVAL_CHECKLIST.md).

## Original design references

- [Obsidian Figma design](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO)
- [Desktop screens](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=5-2)
- [Motion handoff](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=7-2)
- [Mobile prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=11-3)
- [Tablet prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=13-9)

See [`docs/FIGMA_IMPLEMENTATION_HANDOFF.md`](docs/FIGMA_IMPLEMENTATION_HANDOFF.md) for the detailed specification and [`docs/ROADMAP.md`](docs/ROADMAP.md) for the build phases.

The [architecture record](docs/ARCHITECTURE_PROPOSAL.md) describes the implementation, motion boundaries, Figma comparison, and remaining risks. See [progress](docs/PROGRESS.md) for verification and open content gates.

## Run locally

Requirements: Node.js 24.x and npm. The supported runtime is recorded in `package.json` and `package-lock.json`.

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npm run lint
npm run typecheck
npx playwright install chromium firefox webkit
npm run test:e2e
npm run test:browser-matrix
npm run test:visual
npm run build
npm audit --audit-level=moderate
```

To regenerate the folio index capture, start the dev server in one terminal, then run `npm run capture:header` in another. It updates `public/assets/projects-header.png` and its measured geometry/hash in `public/assets/projects-header.json` at a 1440 × 900 viewport. Run `npm run test:visual` with the site running to check the redesigned index coordinates and the handoff across desktop, tablet, mobile and multiple device pixel ratios.

## Implementation

The app uses Next.js App Router, React and TypeScript with handwritten CSS tokens and responsive components. Static semantic content and project routes remain available without WebGL. GSAP ScrollTrigger drives a custom Three.js / React Three Fiber folio scene on capable desktop devices; ordinary HTML remains the source of truth for Projects. Details are in the [architecture record](docs/ARCHITECTURE_PROPOSAL.md).

Vercel setup is documented in [`docs/VERCEL_DEPLOYMENT.md`](docs/VERCEL_DEPLOYMENT.md). The project uses the standard Next.js preset and package scripts; no deployment has been created or connected.

## Creative reference and reuse

The previous laptop concept drew behavioral inspiration from [Jonathan Jesni's portfolio](https://github.com/Jonathan-Jesni/portfolio-ver-2). Its implementation and assets **must not be copied** unless rights have been verified and any required permissions obtained. Independently implementing equivalent techniques is a valid alternative.

## Working with Codex

Open this repository in Codex/VS Code and ask the agent to read [`AGENTS.md`](AGENTS.md) before editing. Keep the Figma connection available for visual changes. Continue in reviewable milestones and keep content claims tied to verified sources.

## License

No open-source license has been chosen yet. Do not assume third-party assets or other people's code can be redistributed.
