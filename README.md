# Sakith Wijesinghe — Portfolio

A scroll-driven, cinematic developer portfolio.

**Status:** The V7 cinematic design is implemented locally and has not been deployed. Items that need the owner's decision are in [docs/RELEASE_APPROVAL_CHECKLIST.md](docs/RELEASE_APPROVAL_CHECKLIST.md).

See [docs/V7_CINEMATIC.md](docs/V7_CINEMATIC.md) for the scenes, the animation engine and the fallbacks. Other design documents in `docs/` and `audit/` describe earlier versions.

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

Run `npm run test:visual` while the site is running. It captures every scene at four sizes into `test-results/visual-sweep`.

## Implementation

Next.js App Router, React and TypeScript with handwritten CSS. There are no animation libraries: a small engine in `lib/cinematic` maps scroll position to CSS custom properties. The page stays readable with reduced motion and without JavaScript.

Fonts are self-hosted, with their licenses, in `app/fonts`. Vercel setup is described in [docs/VERCEL_DEPLOYMENT.md](docs/VERCEL_DEPLOYMENT.md); nothing has been deployed.

## Creative reference and reuse

The original laptop concept, since replaced, drew behavioral inspiration from [Jonathan Jesni's portfolio](https://github.com/Jonathan-Jesni/portfolio-ver-2). Its implementation and assets **must not be copied** unless rights have been verified and any required permissions obtained. Independently implementing equivalent techniques is a valid alternative.

## Working with Codex

Open this repository in Codex/VS Code and ask the agent to read [`AGENTS.md`](AGENTS.md) before editing. Continue in reviewable milestones and keep content claims tied to verified sources.

## License

No open-source license has been chosen yet. Do not assume third-party assets or other people's code can be redistributed.
