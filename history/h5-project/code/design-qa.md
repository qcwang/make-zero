# 数字归零挑战：方案 1 首页验收

Date: 2026-09-26

final result: passed

## Reference and evidence

Selected visual: `apps/wechat/preview/home-title/selected-design.png` (853 × 1844), copied from the first displayed image of the latest three-option Product Design set (`exec-51296d3c-c723-4afa-9cb7-1ca5cf4998fd.png`).

Actual WeChat simulator evidence:
- `apps/wechat/preview/home-title/home.jpg` — final homepage, 592 × 1280.
- `apps/wechat/preview/home-title/storage.jpg` — cloud icon opens storage details.
- `apps/wechat/preview/home-title/settings.jpg` — gear icon opens settings.
- `apps/wechat/preview/home-title/comparison-full.png` — source and implementation together, normalized to 390 × 844 logical pixels each.
- `apps/wechat/preview/home-title/comparison-details.png` — aligned content crops, normalized to the same density.

Runtime viewport is 390 × 844 logical pixels, DPR capped at 3; screenshot output density is approximately 1.517 px per logical pixel. Both images were resized to 390 × 844 for comparison. Native WeChat capsule, notch and home indicator remain platform-owned. Live state: 44 completed levels, 117 stars, continue level 45; reference values 31/83/32 are illustrative and were not written into player data.

## Visual and interaction review

| Area | Result |
| --- | --- |
| Title | Single-line 数字归零挑战, 44 px navy bold, measured and constrained to 310 px. English eyebrow removed. |
| Hierarchy and spacing | Title, tagline, arithmetic row, achievements, primary action and utility row follow the selected composition. Main action at approximately y508; utility row at y581. |
| Actions | Continue text increased to 20 px; level selection to 18 px. Mint main button matches the selected direction. |
| Utilities | Wide level selection followed by gear and cloud buttons. Cloud is an actual transparent raster asset without a checkmark. Existing game settings icon retained for consistency. |
| Footer | Old label, rules, chevron and reassurance text removed. Bottom area contains only existing scenery. |
| Sync behavior | Cloud icon stays static across idle, syncing, synced and offline. Amber dot only for local save failure, account change or conflict. Local failure retains retry; cloud details retain manual sync and conflict handling. |
| Responsive | Five existing viewport cases pass: 320×568, 375×667, 390×844, 430×932, 1024×1366. Icon targets remain at least 44×44 physical logical-screen pixels. |
| Navigation | Actual simulator taps open both storage and settings; tested callback assertions agree. |

## Findings and resolution

- Increased primary and secondary text sizes after the initial render to match the selected design hierarchy.
- Kept generated cloud aspect ratio 4:3 when rendering; no stretching or opaque image rectangle.
- Removed unused cloud-saved runtime asset. Final runtime resources: 2.52 MB (was 3.04 MB).
- Reused established scenery, tile artwork, badges and gear icon. Minor differences in font rasterization, scenery crop, and gear style are P3 visual differences, with no interaction or readability impact.
- No unresolved P0/P1/P2 findings.

## Verification

- `npm run build:wechat`: passed.
- `npm run test:wechat`: 24/24 passed after final build.
- Native simulator screenshot and both icon interactions visually inspected.
- Simulator console `grep -i error`: no matching entries returned.
- Physical device not tested in this pass.
- Previous badge-only QA preserved at `apps/wechat/preview/home-badges/design-qa.md`.
