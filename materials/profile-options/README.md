# 《归零》头像与介绍备选

生成方式：内置 image_gen 工具。两个方案沿用项目蓝天、薄荷绿、粉色数字块的柔和立体美术。

截图规格：PNG，单张不超过2MB，建议144×144；介绍不超过120字。上传版均为144×144 PNG。original文件仅供高清留存，上传请选144版本。

## 方案 A：清新零号

文件：avatar-a-144.png（上传版）；avatar-a-original.png（高清原图）。

薄荷绿立体0与嫩叶，侧重游戏名称识别。

介绍（87字，含标点）：

《归零》是一款数字策略解谜游戏。在3×3棋盘上移动数字，大数减小数，相同数字碰撞归零。挑战60个关卡，规划每一步，用更少步数清空棋盘。支持免费撤销与提示，轻松上手，慢慢推敲。

## 方案 B：碰撞归零

文件：avatar-b-144.png（上传版）；avatar-b-original.png（高清原图）。

两个粉色5与薄荷绿0，侧重相同数字归零的玩法。

介绍（89字，含标点）：

规则只有减法，难的是你先减谁。在《归零》里，拖动数字，让它们相遇、相减，直到棋盘清空。60个小谜题，随时来一局；卡住就撤销，换个思路继续。让数字归零，给忙碌的日常留一点解谜时光。

头像和介绍可自由组合。

## 生成提示词

### A 初始生成

Use case: logo-brand
Asset type: square avatar / app icon for the Chinese casual number puzzle game 归零 (ZERO).
Primary request: Create one polished, instantly recognizable 3D avatar built around a single large sculpted numeral 0. The game uses subtraction to clear numbers and has a fresh pastel toy-like visual identity.
Subject: a thick, upright mint-teal numeral 0 with a clearly open center, rounded smooth edges, gently bevelled ceramic-clay surface and restrained glossy highlights. A tiny fresh green leaf rests at its upper-right rim, matching the existing game's leaf accent. The 0 is the hero, large and centered, occupying about 62% of the canvas height.
Scene/backdrop: clean powder-blue background with a subtle brighter ivory-blue glow behind the number, no scenery. Soft contact shadow adds volume.
Style: beautifully art-directed soft 3D casual puzzle game icon, simple bold silhouette, daylight, premium tactile toy rendering, not a flat vector logo.
Palette: turquoise #2BBC94, rich teal shadows, pale sky blue, ivory and fresh leaf green.
Composition: square full bleed, no outer frame or icon container; everything important within central 76% so circular avatar cropping works. Must remain immediately readable at 144x144 px.
Text: only the single numeric glyph "0". No Chinese or English text.
Avoid: busy scenery, tiny details, sparkles, extra numbers, faces, animals, UI, watermark, lettering. Output one square PNG image.

### A 最终背景与构图调整

Use case: precise-object-edit. Edit this generated avatar. Keep the same beautiful mint-teal 3D numeric "0" and green leaf, the same silhouette, material, highlights and front-facing camera. Replace ALL transparent pixels and the existing fuzzy outer backdrop with a clean CONTINUOUS FULLY OPAQUE pale powder-blue background, subtle ivory blue glow near center. All four corners must be solid pale blue; no alpha transparency anywhere. Reduce the overall zero-and-leaf subject slightly so the whole silhouette occupies 72% of canvas height and lies safely inside a central circular avatar crop, centered horizontally and vertically, with generous clear space at edges. Keep a gentle grounding shadow only. One clean square app avatar for 归零, no words, no added symbols, only numeric 0.

### B 生成

Use case: stylized-concept
Asset type: one square avatar / app icon for the Chinese subtraction puzzle game 归零 (ZERO).
Primary request: a polished soft 3D casual-game avatar communicating that two matching numbers collide and become zero. Strong, playful composition, visually different from a single isolated numeral logo.
Subject: two chunky pink rounded-square number tiles, each with a very legible deep berry numeral "5", angled slightly toward one another at the upper-left and upper-right of the central composition. In the foreground between them is a larger chunky mint-turquoise numeral "0", the triumphant result of their collision. The zero remains a clear oval with open center, not a letter O with a face. Exactly three numeric glyphs in the artwork: 5, 5, 0. Three tiny soft gold sparkle shapes around their meeting point indicate a gentle disappearance effect.
Style/medium: high quality 3D toy / clay casual puzzle game render, smooth bevels, tactile soft material, restrained glossy highlights, pink tile faces #FF7297, deep berry digits, mint zero #2BBC94, soft daylight and contact shadows. Closely fits a fresh pastel game with blue sky, green hills and rounded number blocks.
Backdrop: a continuous fully opaque pale powder-blue square background with subtle ivory center glow. Background must fill all pixels including all corners. No transparent background, no black background, no scenery.
Composition/framing: a bold compact balanced cluster in central 72% of square, enough clear negative space at all edges. The pink tiles are at the back but their digits must both be clearly visible, the zero occupies lower center. All three complete shapes must fit safely inside a centered circular crop. Readable at 144x144 pixels. No border, frame, UI, mockup or rounded outer container.
Text: only "5", "5", "0". No words, equations, operators, Chinese or English labels. No watermark.
Generate one square PNG image.

