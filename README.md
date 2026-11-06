# Obsidian — Cinematic Developer Portfolio

An original, immersive developer portfolio by Sakith Wijesinghe.

**Status:** Design handoff / pre-development. This repository currently contains documentation and repository configuration only; no production website has been implemented yet.

## Design source of truth

- [Obsidian Figma design](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO)
- [Desktop screens](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=5-2)
- [Motion handoff](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=7-2)
- [Mobile prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=11-3)
- [Tablet prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=13-9)

See [`docs/FIGMA_IMPLEMENTATION_HANDOFF.md`](docs/FIGMA_IMPLEMENTATION_HANDOFF.md) for the detailed specification and [`docs/ROADMAP.md`](docs/ROADMAP.md) for the build phases.

The [architecture proposal](docs/ARCHITECTURE_PROPOSAL.md) records inspected Figma frames, planned component and motion boundaries, and open implementation risks. It does not start the website implementation.

## Planned technology

Next.js, React, TypeScript and an accessible component system. GSAP/ScrollTrigger and Three.js/React Three Fiber may be used for selective cinematic effects. Exact dependencies and architecture are to be decided in the first implementation milestone, not assumed from the design mockups.

## Creative reference and reuse

The desired 3D laptop opening and camera-to-Projects transition are inspired by [Jonathan Jesni's portfolio](https://github.com/Jonathan-Jesni/portfolio-ver-2). Its implementation and assets **must not be copied** unless rights have been verified and any required permissions obtained. Independently implementing equivalent techniques is a valid alternative.

## Working with Codex

Open this repository in Codex/VS Code, keep the Figma connection available, and ask the agent to read [`AGENTS.md`](AGENTS.md) before editing. Work in small verifiable milestones. The repository intentionally starts without a copied reference project or framework boilerplate.

## License

No open-source license has been chosen yet. Do not assume third-party assets or other people's code can be redistributed.
