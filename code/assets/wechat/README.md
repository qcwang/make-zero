# Home achievement assets

Generated with the built-in image generator for the user's selected Product Design option 2. Each PNG retains its original generated output with genuine RGBA transparency; the build copies active assets into `apps/wechat/assets`.

- `achievement-check.png`: 1254 × 1254. Reference-matched mint/jade circular medallion, centered white check, inset ring and soft highlights, no text or card.
- `achievement-star.png`: 512 × 512. Plump rounded five-point gold star, cream highlights and warm honey shading, no text or sparkles.
- `cloud-saved.png` (archived source, no longer packaged): 1448 × 1086. Pale blue softly dimensional cloud with a royal-blue check, front-facing, no surrounding UI or text.

All three prompts used the selected homepage image as a visual reference and requested transparent backgrounds. Output dimensions were determined by the generator; Canvas draws them at the component's logical size.

The 2026-09-26 homepage option 1 replaces the saved-check cloud with `cloud-menu.png` (512 × 384, approximately 104 KB), a plain softly dimensional cloud used as a stable menu icon. Generation provenance is in `cloud-menu.source.md`.

2026-12-03: The offline edition only packages achievement-check, achievement-star, home-play and home-levels. Cloud/sync source images are retained as historical design references and are not copied to the game package.

## 最优通关勋章（2026-12-05）

`optimal-medal.png` 使用用户选择的第一个庆祝方案作为图像生成参考：金色皇冠勋章、内刻“最优”、桂叶、金色光芒及少量彩带，透明背景。生成原件位于本机 `.codex/generated_images/01a24470-dd4f-70d0-b19d-84d4d1e34a63/exec-c684b495-56b5-491e-915e-27e3d5d5429e.png`；工程资源等比缩至512像素边长，保留RGBA，构建复制至小游戏包。运行时最大逻辑显示300像素，不改变已有背景和字体。

最优音效由构建脚本合成 `optimal.wav`，六音递升，非第三方录音。动画星光复用 `achievement-star.png`。
