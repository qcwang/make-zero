# 归零微信小游戏：方案 2 首页验收

Date: 2026-09-25

final result: passed

## Scope and evidence

Only the homepage achievement strip and cloud-save footer were redesigned. Existing scenery, heading, arithmetic tiles, navigation, game rules and cloud backend remain the source of truth.

- Selected reference: `/Users/wangqingchen/Documents/make-zero/code/apps/wechat/preview/home-badges/selected-design.png` (853 × 1844).
- Actual native simulator capture: `/Users/wangqingchen/Documents/make-zero/code/apps/wechat/preview/home-badges/simulator-window.png` (780 × 1906).
- App-only crop: `/Users/wangqingchen/Documents/make-zero/code/apps/wechat/preview/home-badges/implemented-home.png` (780 × 1688; crop excludes developer-tool chrome).
- Full comparison: `/Users/wangqingchen/Documents/make-zero/code/apps/wechat/preview/home-badges/comparison-full.png`.
- Focused comparison: `/Users/wangqingchen/Documents/make-zero/code/apps/wechat/preview/home-badges/comparison-details.png`.
- Save interaction: `/Users/wangqingchen/Documents/make-zero/code/apps/wechat/preview/home-badges/save-details.jpg`.

Viewport: iPhone 12/13 (Pro), 390 × 844 logical pixels, device pixel ratio 3. Screenshot captured at 2 pixels per logical pixel. The source was resized to the same 780 × 1688 display size; both full screen and aligned component crops were inspected together. State: homepage, 22/60 completed, 64/180 stars, continue level 23, cloud synced. User progress was not altered for QA.

## Visual checks

| Check | Result |
| --- | --- |
| Typography | Native sans-serif retained; current count 25 px/800, total 13 px/600, captions 13 px/650. Three-digit current counts reduce to 23 px to fit. No wrapping or clipping. |
| Hierarchy | Counts lead; totals and captions are secondary. Mint check and gold star distinguish achievement categories. |
| Layout | Two 148 × 72 cards, 14 px gap, aligned to the existing secondary buttons. Cards remain 17 px above the continue button. Existing safe-area placement takes precedence over the concept's regenerated header spacing. |
| Color and surfaces | Mint and cream diagonal gradients, subtle tint borders, inset white highlights and soft shadows. Navy and warm brown numerals follow the selected direction. |
| Assets | Three actual transparent PNG assets, generated using the selected reference, verified RGBA and visually inspected. No placeholder glyphs for the check medal, gold star or saved cloud. |
| Footer | Centered blue cloud, saved label, chevron and horizontal rules. Reassurance remains below; footer is subordinate to play actions. |
| Copy | 已过关, 已收集, 云端已保存, 随时停下，回来接着想。 match the selected direction. Actual counts are live data. |
| Interaction | Save status retains a 250 × 46 logical-pixel touch area. Native simulator tap opened the existing cloud details dialog successfully. |
| Status accuracy | Cloud-check asset appears only for a successful cloud sync and no local save failure. Pending, offline, account/conflict and failure states use accurate alternate labels. |
| Responsive behavior | Existing small-screen/iPad checks passed for all five configured viewport sizes. Card placement also maintains clearance below the arithmetic tiles. |

## Findings and fixes

- Initial cloud appeared undersized because the PNG includes transparent padding. Increased its drawing box from 33 × 26 to 42 × 33; final comparison confirms balanced visual weight.
- Increased mint medal drawing box from 44 to 48 px to match the star's perceived size.
- Replaced flat card fills with gentle diagonal gradients to better match the selected source.
- No unresolved P0/P1/P2 findings in the requested two regions. The reference regenerated the header, background crop and play buttons; these were intentionally not copied outside the requested scope.

## Verification and limitations

- `npm run build:wechat`: passed; runtime resources 3.04 MB, within the build's 4 MB limit.
- `npm run test:wechat`: 19/19 passed after final source changes, including save/cloud behavior, startup, touch handling and small-screen layout checks.
- Actual cloud synced state and save-details interaction verified in the WeChat developer tool. Physical-device rendering was not tested in this pass.
- Simulator console logged an internal `getMenuButtonBoundingClientRect:fail global.windowMap is not iterable` diagnostic in the existing safe-area lookup. The lookup is already guarded; the game continued and the screenshot confirms safe layout. No new asset-loading error was observed.
- The CLI screenshot endpoint returned a 2 × 2 placeholder after the simulator was detached. Final evidence was captured directly from the native simulator window instead.

