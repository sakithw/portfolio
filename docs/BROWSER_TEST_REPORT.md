# Round 05 browser test report

## Production target

The optimized local site remained available at `http://127.0.0.1:3001`. Port 3000 was occupied by a process whose identity could not be established; it was left untouched.

## Chromium

`npm run test:e2e` against the production server completed with 26 passed and 10 skipped. The suite covered the homepage and sections, Projects interactions, project case studies, command palette, keyboard skip link, reduced motion, WebGL and fallback behavior, desktop resizing, mobile navigation, responsive overflow, Journey progress, contact aperture, and the laptop-to-Projects handoff. Skips are tests marked inapplicable to the mobile project or desktop project.

The separate desktop WebKit Playwright suite completed with 17 passed and one mobile-navigation test skipped as not applicable. This tests the available Playwright WebKit engine, not Safari on a physical Apple device.

Direct routes `/projects/seek` and `/projects/auto-downloader` each returned HTTP 200 and displayed their expected title and h1. Responsive browser captures at 390 × 844, 430 × 932, 768 × 1024, 1366 × 768, 1440 × 900, and 1920 × 1080 showed no horizontal overflow. No page errors or failed requests were observed in those captures.

## Handoff frames

At 1440 × 900, progress 0.80, 0.85, 0.90, 0.91, 0.95, 0.98, and 1.00 were captured. Progress 0.85, 0.91, 0.95, 0.98, and 1.00 were captured at 1366 × 768 and 1920 × 1080. The mirrored heading matched the live heading geometry at the tested sizes; the maximum measured discrepancy was 0.05 px at 1366 × 768. The project content becomes pointer-interactive at progress 1.00. The visual double exposure at intermediate progress is the designed crossfade. The settled 1.00 frame is clean.

## Firefox and platform limits

A single minimal Firefox launch attempt failed at `browser.newPage: Target crashed`, before application assertions. No retry was made. Chromium and WebKit browser automation are emulation and do not constitute physical-device or assistive-technology testing.

## Artifacts

See `audit/evidence/round05/` for the viewport screenshots, handoff frames, and JSON geometry/error reports. The opening screenshot taken during entrance motion contains an intermediate overlap; the settled 390 × 844 capture is clear.
