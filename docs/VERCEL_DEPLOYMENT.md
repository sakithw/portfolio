# Vercel deployment preparation

**Status:** The repository is compatible with a standard Next.js deployment. Production settings and smoke-test steps are prepared below. No Vercel project has been created or connected, and the site has not been deployed.

## Local configuration

- `package.json` and `package-lock.json` declare Node.js `24.x`, the version used for local release checks.
- The repository root contains the Next.js App Router app and lockfile. Vercel should use the `Next.js` framework preset and this repository root.
- The existing `build` script runs `next build`; `npm run build` succeeds and prerenders `/`, `/projects/seek`, and `/projects/auto-downloader`.
- No environment variables are required by the current app.
- No custom `vercel.json` is needed: Vercel auto-detects Next.js and its build/output defaults, and uses the package build script when present. Keep configuration in the project dashboard unless a concrete routing or runtime need appears. See [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build).
- Node.js `24.x` is supported by Vercel and is declared in `package.json`. Vercel's current default is newer, but the package engine setting selects 24.x for this project; confirm the build log reports Node 24 after connecting. See [supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Checks before connecting a project

From the repository root, run:

```bash
npm ci
npx playwright install chromium firefox webkit
npm run lint
npm run typecheck
npm run test:e2e
npm run test:browser-matrix
npm run build
npm audit --audit-level=moderate
```

The visual comparison script needs the site running locally:

```bash
npm run dev
npm run test:visual
```

The standard E2E command runs Chromium; the browser matrix also includes Firefox and Playwright WebKit. Before public release, verify the project's product details and captures, public contact choices, and owner approval. Review the deployment preview before adding a production domain.

## Production environment checklist

- Framework preset: **Next.js**. Root directory: repository root.
- Production branch: `main`. Install command: `npm ci`. Build command: `npm run build`.
- Node.js: select **24.x** in project settings and confirm the package `engines.node` override is honored in the build log.
- Environment variables: none are required by the current application. Do not add secrets or personal contact information as deployment variables.
- Canonical URL: not configured because a public domain has not been chosen. Once selected, set `metadataBase` to that HTTPS origin and recheck canonical/Open Graph output.
- Social preview image: none is configured. Prepare and approve an original image before public release, then add its metadata and verify the generated Open Graph tags.
- Image delivery: the packaged extension icon is a local `next/image` asset, so it does not need a remote image host or allowlist.
- Keep deployment preview access and production-domain configuration consistent with the owner's publication choice. A connected `main` branch can deploy on every push.

## Post-deployment smoke test

Run this against the preview URL before making it the production domain:

1. Open `/`, `/projects/seek`, `/projects/auto-downloader`, `/icon.svg`, and a deliberately unknown route. Confirm the first four respond successfully and the unknown route shows the designed 404 page.
2. Confirm the extension source and v1.0.0 ZIP links resolve to the canonical GitHub repository/release. Check that the local extension icon loads without an image-optimizer error.
3. At desktop, tablet, and mobile viewport sizes, inspect navigation, project cards, detail pages, and the footer for overflow or clipped content.
4. Use Tab, Shift+Tab, Enter, Escape, and the command-palette shortcut. Confirm focus remains visible and menus/dialogs close and return focus as expected.
5. With reduced motion enabled, verify the semantic page remains usable without the cinematic canvas. In a WebGL-capable desktop browser, scroll through the laptop-to-Projects transition and inspect the start, handoff, and end for jumps or duplicate headings.
6. Test the unsupported-WebGL fallback and WebGL context-loss behavior. Check the browser console for hydration, image, font, or runtime errors.
7. Inspect the generated title, description, Open Graph tags, HTTPS certificate, and final redirect behavior. Recheck these after setting the canonical domain.
8. To run the browser matrix against the preview, set `PLAYWRIGHT_BASE_URL` to its HTTPS URL and run `npm run test:browser-matrix`. Playwright WebKit exercises the WebKit engine; it is not a physical Safari test.

## Connection and deployment behavior

After explicit authorization to publish, import the intended GitHub repository `sakithw/portfolio`, select the repository root and `main` as the production branch, and leave the detected Next.js install, build, and output settings at their defaults. First inspect a deployment preview and confirm all routes and assets; only then add a production domain.

Connecting Git enables automatic deployments from the selected repository and branch. A commit pushed to a connected production branch can therefore start a production build/deployment; do not connect or push until publication is approved. Vercel documents Git-triggered builds and deployment behavior in [Deploying to Vercel](https://vercel.com/docs/deployments).

No account, repository, environment variable, domain, or Vercel setting has been changed as part of this local preparation.
