# Vercel deployment preparation

**Status:** Repository configuration is ready for a standard Next.js deployment. No Vercel project has been created or connected, and the site has not been deployed.

## Local configuration

- `package.json` and `package-lock.json` declare Node.js `24.x`, the version used for local release checks.
- The repository root contains the Next.js App Router app and lockfile. Vercel should use the `Next.js` framework preset and this repository root.
- The existing `build` script runs `next build`; `npm run build` succeeds and prerenders `/`, `/projects/seek`, and `/projects/auto-downloader`.
- No environment variables are required by the current app.
- No custom `vercel.json` is needed: Vercel auto-detects Next.js and its build/output defaults, and uses the package build script when present. Keep configuration in the project dashboard unless a concrete routing or runtime need appears. See [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build).
- Node.js `24.x` is supported by Vercel and is declared in `package.json`; see [supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Checks before connecting a project

From the repository root, run:

```bash
npm ci
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm audit --audit-level=moderate
```

The visual comparison script needs the site running locally:

```bash
npm run dev
npm run test:visual
```

The current E2E suite runs in Chromium. Before public release, verify the project's product details and captures, public contact choices, and owner approval. Review the deployment preview before adding a production domain.

## Connection and deployment behavior

After explicit authorization to publish, import the intended GitHub repository `sakithw/portfolio`, select the repository root and `main` as the production branch, and leave the detected Next.js install, build, and output settings at their defaults. First inspect a deployment preview and confirm all routes and assets; only then add a production domain.

Connecting Git enables automatic deployments from the selected repository and branch. A commit pushed to a connected production branch can therefore start a production build/deployment; do not connect or push until publication is approved. Vercel documents Git-triggered builds and deployment behavior in [Deploying to Vercel](https://vercel.com/docs/deployments).

No account, repository, environment variable, domain, or Vercel setting has been changed as part of this local preparation.
