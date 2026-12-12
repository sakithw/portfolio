# Verified browser bug report

**Audit date:** 12 December 2026. Only observed defects are listed. Design opportunities are in the gap analysis, not presented as bugs.

## OBS-001 — Intermittent 500 on Seek detail navigation

- **Severity:** P1 (route availability; intermittent)
- **Affected page:** `/projects/seek`
- **Evidence:** During the initial Playwright sweep, a navigation response was HTTP 500, with no page heading and the Next.js error overlay. The captured page-level exception was `Unexpected end of JSON input`. Evidence records: `evidence/browser-results.json` and `evidence/seek.png` (error-state capture if produced).
- **Reproduction:** Open the homepage, wait for network idle, then open `/projects/seek`; in one audit run it failed. Immediately opening the URL directly in a fresh Chrome page returned 200 and rendered the project content. Failure was not deterministic on retry.
- **Expected:** A generated project slug resolves to its detail page on every navigation and refresh.
- **Actual:** One 500 and client-side JSON parse exception in a route-sweep run; immediate direct retry returned 200.
- **Root cause:** Unknown. No `JSON.parse` call was found in the app's `app`, `components`, or `lib` source. A clean optimized build returned 200 for 20/20 subsequent direct requests, but this does not identify or rule out the cause of the initial transient. Do not treat suspicion as diagnosis or current stability as proof of resolution.
- **Relevant files:** `app/projects/[slug]/page.tsx`, `lib/projects.ts`, and runtime/build output (needs a reproducible trace to pinpoint).
- **Recommended fix:** First reproduce with server logs and a clean production build; capture response body, React/Next server stack, and client chunk request timing. Only fix after root cause is established.
- **Verification:** Repeat direct route, homepage card navigation, refresh, and back/forward at least 20 times in Chromium and Firefox/WebKit; require zero 5xx, unhandled rejections, or hydration errors.

## Counts

- Critical: 0 verified
- High (P1): 1 intermittent route error
- Medium (P2): 0 verified functional bugs
- Low (P3): 0 verified functional bugs
- Unverified suspicions: none reported as bugs

The home route and Auto Downloader detail route returned 200. In the follow-up clean production run, 20/20 direct Seek requests returned 200 and the E2E Seek detail check passed. The initial page exception remains unexplained. No failed network request appeared in either recorded sweep.
