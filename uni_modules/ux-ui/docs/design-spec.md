# 开源 UI 组件库 · 设计规范

> 风格定位：**现代极简 · 开发者工具风（Developer-Tool Minimal）**
> 克制的中性灰阶打底，单一高饱和品牌色作为唯一强调，细边框 + 小圆角 + 几乎无阴影；用排版层级替代装饰。
> 目标：可在任意产品中「无痕嵌入」，同时具备可识别的品牌记忆点。

---

## 0. 设计原则

| 原则 | 含义 | 落到具体 |
| --- | --- | --- |
| 一个强调色 | 界面上只有一种「有彩色」在引导注意力 | 品牌色只用于主操作、选中态、链接、焦点环；其余全部走中性灰 |
| 灰色分级即层级 | 不用阴影和渐变堆层级，用背景灰阶 + 文本灰阶 | 4 级文本色、3 级背景色、2 级边框 |
| 排版承担设计 | 字号 / 字重 / 行高 / 字距四件套可读性优先 | 14px 为 UI 基准，负字距只给大标题 |
| 暗色是同一套语言 | 暗色不是简单反色，而是同一色相下的明度重排 | 品牌色在暗色下升 1~2 阶（600 → 400） |
| 无障碍是默认项 | 任意 token 组合都要能过 WCAG AA | 正文 ≥ 4.5:1，大字/图形 ≥ 3:1 |

---

## 1. 色彩系统

### 1.1 色阶总表

所有色阶按 OKLCH 明度等距生成（明度步进均匀，避免「中间发脏」），并在 sRGB 色域内做色度收敛。每种色阶 12 阶（25 起、950 止）。色相全系统统一：品牌蓝 258°，中性灰 258°（中性色带极轻的冷调，是「工具感」的关键）。信息色为独立青蓝 196°，避免与主要按钮同色，全库共 6 个色相。

| Step | Brand（品牌） | Neutral（中性） | Success | Warning | Danger | Info |
| --- | --- | --- | --- | --- | --- | --- |
| 25 | `#F7F9FE` | `#FCFCFD` | `#F7FDF9` | `#FFFCF5` | `#FFF9F8` | `#F4FCFE` |
| 50 | `#F2F6FD` | `#F7F8FA` | `#EFFAF3` | `#FFF8EC` | `#FEF4F3` | `#E7F8FD` |
| 100 | `#E5EDFB` | `#EFF1F5` | `#DCF4E4` | `#FEEED3` | `#FDE5E3` | `#D0F1FA` |
| 200 | `#CCDCF8` | `#DEE2E9` | `#B7E7C8` | `#FBDDA6` | `#FAC9C6` | `#A6E4F5` |
| 300 | `#A6C2F1` | `#C4CAD5` | `#86D3A4` | `#F5C467` | `#F2A19C` | `#6FD0EC` |
| 400 | `#75A0E7` | `#9BA3B2` | `#4CB87A` | `#EAA42B` | `#E4716B` | `#35B5DB` |
| 500 | `#477FDD` | `#6E7686` | `#1E9A5B` | `#D18708` | `#D64A46` | `#1296BD` |
| 600 | `#2A63D4` | `#555D6C` | `#0E7A47` | `#B45B00` | `#C9353A` | `#0E7490` |
| 700 | `#2150AF` | `#3E4552` | `#0B6139` | `#8F4700` | `#A6252C` | `#0C5D74` |
| 800 | `#1A408A` | `#282E39` | `#084A2C` | `#6B3500` | `#7D1B22` | `#0A4A5D` |
| 900 | `#142F65` | `#181C25` | `#06351F` | `#472300` | `#551217` | `#083A49` |
| 950 | `#0B1B3C` | `#0B0E14` | `#031F12` | `#241100` | `#2C090C` | `#04232D` |

**品牌主色 `#2A63D4`（brand-600）**，白字对比度 5.48:1；链接文字优先用 brand-700 `#2150AF`（7.4:1）。

### 1.2 亮色主题 Token 映射

| Token | 值 | 用于 | 对比度 |
| --- | --- | --- | --- |
| `--color-bg-canvas` | `#FFFFFF` | 页面底色 | — |
| `--color-bg-subtle` | `#F7F8FA` | 分区、侧栏、表头 | — |
| `--color-bg-muted` | `#EFF1F5` | 按下态、代码块底、输入框内衬 | — |
| `--color-border` | `#DEE2E9` | 默认分隔线、输入框描边 | 1.31（装饰） |
| `--color-border-strong` | `#C4CAD5` | hover 边框、强调分割 | 1.77（装饰） |
| `--color-text-primary` | `#181C25` | 标题、正文 | 17.0（AAA） |
| `--color-text-secondary` | `#555D6C` | 次要说明、表单标签 | 6.63（AA） |
| `--color-text-muted` | `#6E7686` | 时间戳、占位符、辅助元信息 | 4.56（AA） |
| `--color-text-disabled` | `#C4CAD5` | 禁用态文本 | 1.65（仅禁用） |
| `--color-primary` | `#2A63D4` | 主按钮、选中态、链接 | 5.48（AA） |
| `--color-primary-hover` | `#2150AF` | hover / pressed | 7.40（AAA） |
| `--color-primary-active` | `#1A408A` | 按下 | 9.80（AAA） |
| `--color-primary-subtle` | `#F2F6FD` | 选中行、轻提示底 | — |
| `--color-primary-subtle-border` | `#CCDCF8` | 轻提示描边、Tag 描边 | — |
| `--color-primary-subtle-text` | `#2150AF` | 浅底上的品牌文字 | 7.40（AAA） |
| `--color-on-primary` | `#FFFFFF` | 品牌实底上的文字 | 5.48（AA） |

### 1.3 暗色主题 Token 映射

| Token | 值 | 对比度 |
| --- | --- | --- |
| `--color-bg-canvas` | `#0B0E14` | — |
| `--color-bg-surface` | `#12161F` | — |
| `--color-bg-subtle` | `#181C25` | — |
| `--color-bg-muted` | `#232A37` | — |
| `--color-border` | `#2A3140` | 1.46（装饰） |
| `--color-border-strong` | `#3B4354` | 2.04（装饰） |
| `--color-text-primary` | `#F5F7FA` | 18.02（AAA） |
| `--color-text-secondary` | `#C0C6D1` | 11.25（AAA） |
| `--color-text-muted` | `#8E96A5` | 6.49（AA） |
| `--color-text-disabled` | `#4E5665` | 2.61（仅禁用） |
| `--color-primary` | `#75A0E7` | 7.31（AA，文字/图标/链接） |
| `--color-primary-solid` | `#75A0E7` 底 + `#0B1B3C` 字 | 6.45（AA） |
| `--color-primary-hover` | `#A6C2F1` 底 + `#0B1B3C` 字 | 9.40（AAA） |
| `--color-primary-subtle` | `#142F65` 底 + `#A6C2F1` 字 | 7.15（AAA） |
| `--color-on-primary` | `#0B1B3C` | 6.45（AA） |

> 暗色下品牌按钮是「亮底深字」，避免高饱和蓝紫大面积铺底造成的发光感；这是与亮色主题唯一的结构性差异。

### 1.4 语义色映射

| 语义 | 亮色：浅底 / 描边 / 文字 | 实心底色（白字） | 暗色文字 |
| --- | --- | --- | --- |
| Success | `#EFFAF3` / `#B7E7C8` / `#0B6139` | `#0E7A47`（5.39） | `#4CB87A`（7.77） |
| Warning | `#FFF8EC` / `#FBDDA6` / `#6B3500` | `#B45B00`（4.73） | `#EAA42B`（9.05） |
| Danger | `#FEF4F3` / `#FAC9C6` / `#C9353A` | `#C9353A`（5.18） | `#E4716B`（6.29） |
| Info | `#E7F8FD` / `#A6E4F5` / `#0C5D74` | `#0E7490`（5.34，独立青蓝） | `#35B5DB`（8.00） |

### 1.5 用色规则

1. **品牌色面积上限 10%**：一屏内实心品牌色块不超过 1 个主按钮 + 1 处选中态。
2. **删掉第二个强调色**：需要「成功/危险」时用语义色，但语义色只出现在反馈场景，不做装饰。
3. **边框永远比背景深一阶**：`bg-subtle` 配 `border`，`bg-muted` 配 `border`，不要两种灰相互接近。
4. **层级优先用背景色，而不是阴影**：只有浮层（Popover / Dropdown / Modal / Toast）才允许阴影。
5. **焦点环固定为 2px `--color-focus-ring`（亮 `#477FDD` / 暗 `#75A0E7`）+ 2px 内偏移**，禁止用 `outline: none` 了事。
6. **透明度色仅用于遮罩**：`rgba(11,14,20,0.48)` 弹窗遮罩；其余场景一律用实色 token。
7. **不要给灰阶加色相**：中性色已内置 275° 轻微冷调，手动调色会破坏整体一致性。

---

## 2. 字体与排版

### 2.1 字体族

```css
--font-sans: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI",
             "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC",
             sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas,
             "Liberation Mono", monospace;
```

- `Inter` 作为首选：字形紧凑、x-height 高、有完整可变字重，是开发者工具类产品的通用选择；未加载时回落到系统 UI 字体，观感不塌陷。
- 中文优先 `PingFang SC`（macOS）/ `Microsoft YaHei`（Windows），其后 `Noto Sans SC` 兜底。
- **等宽字体只用于**：代码、ID/Hash、快捷键、数字对齐表格。不要用于普通标签。

### 2.2 字号阶梯

基准 **14px**（UI 最密集的尺寸），配 4px 网格。行高按「中英混排 + 多行段落」抬高，中文行高普遍比纯西文高 0.1~0.15。

| Token | 字号 | 行高 | 字重 | 字距 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `text-display` | 48px | 56px | 600 | -0.022em | 官网首屏、空状态大标题 |
| `text-h1` | 36px | 44px | 600 | -0.020em | 页面主标题 |
| `text-h2` | 30px | 38px | 600 | -0.018em | 区块标题 |
| `text-h3` | 24px | 32px | 600 | -0.012em | 面板/卡片标题 |
| `text-h4` | 20px | 28px | 600 | -0.008em | 小节标题 |
| `text-h5` | 18px | 26px | 600 | -0.005em | 组件内标题、列表主项 |
| `text-body-lg` | 16px | 26px | 400 | -0.003em | 文档正文、说明段落 |
| `text-body` | 14px | 22px | 400 | 0 | **默认 UI 文本**（表格、表单、菜单） |
| `text-body-strong` | 14px | 22px | 500 / 600 | 0 | 强调正文、按钮文案、表单标签 |
| `text-sm` | 13px | 20px | 400 | 0.002em | 密集表格、次要说明 |
| `text-caption` | 12px | 18px | 400 | 0.004em | 时间戳、字数、脚注 |
| `text-overline` | 12px | 16px | 600 | 0.080em | 全大写分组标签（配合 `uppercase`） |
| `text-code` | 13px | 20px | 400 mono | 0 | 代码块、行内代码、ID |
| `text-code-sm` | 12px | 18px | 400 mono | 0 | 徽标内代码、密集行号 |

**为什么是这 12 档**：
- 只在 12 / 14 / 18 / 24 / 30 / 36 / 48 上停靠，相邻档位比值约 1.2，视觉跳跃明确，不出现「14 和 15 分不清」的情况。
- 13px 是 14px 的「密集降级档」，专给表格和高信息密度界面，不参与标题体系。
- 16px 只给长文正文，不给 UI 控件，避免组件内部尺寸失控。

### 2.3 字重

只用 **400 / 500 / 600 / 700** 四档，禁止 300（细体在暗色和低 DPI 屏上会糊）。

| 场景 | 字重 |
| --- | --- |
| 正文、说明 | 400 |
| 按钮、表单标签、表头、导航项 | 500 |
| 所有标题（h1–h5、display）、强调数字 | 600 |
| 极少数需要最大层级的营销数字 | 700 |

### 2.4 排版规则

1. **负字距只给 20px 以上**：小于 20px 一律 `0`，中文字形没有西文那样的侧边空隙，负字距会粘连。
2. **行高随字号反向变化**：48px 用 1.17，14px 用 1.57，12px 用 1.5。大标题收紧，小字放大。
3. **中英混排自动加 1/4 空格**：`v2.0 版本`、`使用 Button 组件`，中文与拉丁字母/数字之间留 4px 间隙（实现上可用 `text-spacing-trim` 或手写空格）。
4. **数字用等宽数字**：涉及金额、统计、表格列对齐时，`font-variant-numeric: tabular-nums`。
5. **最大行宽 72 个字符**（约 640px @14px / 720px @16px），超出即折行，长文档禁止通栏。
6. **段落间距 = 行高的一半**：14px/22px 的段落间距为 11px，不要用 8px 或 16px。
7. **禁止两端对齐**（`text-align: justify`）：中英混排会出现大片空洞，统一左对齐（RTL 环境相应右对齐）。
8. **全大写仅用于 `text-overline`**：12px + 0.08em 字距，否则全大写可读性急剧下降。
9. **禁止用字号表达强调**：强调用字重 500/600 或颜色，同一段落内字号保持一致。
10. **中文不使用斜体**：系统会伪斜体，字形失真；需要强调时用字重或背景高亮。
11. **组件内文本最小 12px**：低于 12px 在 1x 屏不可读（含 Badge、Tooltip）。
12. **尺寸不许用 rem 混搭**：组件内部统一 `px`，保证在任意 `html { font-size }` 下不变形；文档站可用 `rem`。

---

## 3. 支撑度量（配合排版使用）

### 3.1 间距

4px 基准网格：`0 / 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80 / 96`

- 组件内部（图标与文字、输入框内边距）：4、8、12
- 组件之间：8、12、16
- 区块之间：32、48、64

### 3.2 圆角

| Token | 值 | 用于 |
| --- | --- | --- |
| `radius-xs` | 4px | Tag、Badge、行内代码 |
| `radius-sm` | 6px | 输入框、按钮、选择器 |
| `radius-md` | 8px | 卡片内部元素、菜单项 |
| `radius-lg` | 12px | 卡片、Popover、Modal |
| `radius-full` | 999px | 头像、开关、圆形按钮 |

### 3.3 边框与阴影

- 边框统一 `1px solid`，**全库不做 0.5px 发丝线**（跨端渲染不一致）。
- 阴影只给浮层，且必须与边框同时存在：

```css
--shadow-sm: 0 1px 2px rgba(8, 10, 21, 0.06);
--shadow-md: 0 4px 12px rgba(8, 10, 21, 0.08), 0 1px 2px rgba(8, 10, 21, 0.06);
--shadow-lg: 0 12px 32px rgba(8, 10, 21, 0.12), 0 2px 6px rgba(8, 10, 21, 0.06);
```

暗色主题下阴影整体降为 `rgba(0,0,0,0.4~0.6)`，并依赖 `--color-border` 分离层级。

### 3.4 动效

| Token | 时长 | 用于 |
| --- | --- | --- |
| `duration-fast` | 120ms | hover、按下、颜色变化 |
| `duration-base` | 180ms | 展开折叠、淡入淡出 |
| `duration-slow` | 240ms | 抽屉、Modal 进出 |

缓动统一 `cubic-bezier(0.2, 0, 0, 1)`（标准减速），进出场都复用它，避免不同组件的节奏打架。**只动 `opacity` / `transform` / 颜色**，不动 `height`、`top`。

---

## 4. 组件应用示例

| 组件 | 关键取值 |
| --- | --- |
| **Button primary** | 高 32px（sm 28 / lg 40），内距 `0 12px`，`radius-sm`，`text-body-strong` 500，底 `#2A63D4`，hover `#2150AF`，active `#1A408A`，字 `#FFFFFF` |
| **Button secondary** | 透明底 + `border #DEE2E9` + 字 `#181C25`，hover 底 `#F7F8FA` |
| **Input** | 高 32px，`radius-sm`，底 `#FFFFFF`，边框 `#DEE2E9`，hover 边框 `#C4CAD5`，focus 边框 `#2A63D4` + 2px 环 `#477FDD`，占位符 `#6E7686` |
| **Card** | 底 `#FFFFFF`，边框 `#DEE2E9`，`radius-lg`，内距 16px，`shadow-sm`，标题 `text-h5`/600，正文 `text-body`/400 |
| **Badge / Tag** | 高 20px，`radius-xs`，`text-caption` 500，底 `#F2F6FD` 字 `#2150AF`（对比 7.40） |
| **Table** | 表头 `text-sm` 500 字 `#555D6C` 底 `#F7F8FA`，单元格 `text-sm` 400 字 `#181C25`，行 hover `#F7F8FA`，分隔线 `#DEE2E9` |
| **Code block** | 底 `#0B0E14`，字 `#EFF1F5`，`text-code` mono，`radius-md`，内距 16px；行内代码用底 `#EFF1F5` 字 `#181C25`，`radius-xs`，内距 `0 4px` |
| **Toast** | `radius-lg`，`shadow-lg`，左侧 3px 语义色条，正文 `text-body`，标题 `text-body-strong` 600 |

---

## 5. Token 命名与落地

命名采用 `--{类别}-{语义}-{变体}`，语义层与基础色阶分离：

```
--color-brand-600        /* 基础色阶：只允许在 token 定义里出现 */
--color-primary          /* 语义层：组件只允许消费这一层 */
--text-h3                /* 排版 */
--space-4                /* 间距（数值 = px / 4） */
--radius-sm
--shadow-md
--duration-base
```

**规则**：组件源码里禁止出现裸 hex 与裸 px 字号，必须引用语义 token；换肤/暗色只需重定义语义层，组件零改动。

---

## 6. 无障碍检查清单

- [ ] 正文文本对比度 ≥ 4.5:1；≥ 24px 或 ≥ 18.66px/600 的文本 ≥ 3:1
- [ ] UI 控件边框、图标、焦点环 ≥ 3:1（本规范 `--color-focus-ring` 亮色 3.93 / 暗色 7.31 均达标）
- [ ] 禁用态是唯一允许低于 3:1 的文本（1.65），且禁用态必须有非颜色提示（如 `cursor: not-allowed`）
- [ ] 信息不只用颜色传达（错误需同时有图标 + 文案）
- [ ] 键盘可达：所有交互元素有可见焦点环，Tab 顺序与视觉顺序一致
- [ ] 暗色主题下品牌色升阶（600 → 400），不直接复用亮色主色
- [ ] 支持 `prefers-reduced-motion`，开启时所有过渡降为 0ms
- [ ] 中文最小字号 12px，且 12px 文本不承载关键操作信息

---

## 附录：蒸汽模式落地说明

本文件正文是设计规范原文，色板与 token 表未改写。以下仅说明在 uni-app x 蒸汽模式 / ux-ui 中的适配约定：

- **单位换算**：规范以 px 书写，库内按现有约定 **1px ≈ 2rpx** 落地（例如 14px → `28rpx`，圆角 6px → `12rpx`，边框 1px → `2rpx`）。
- **中文最小字号 12px**（`24rpx`）。不设 11px / 22rpx 档；12px 文本不承载关键操作。
- **触控高度不压矮**：规范里的 28 / 32 / 40px 是桌面档位参考。按钮默认高度仍为 `100 / 80 / 60 / 44rpx`，输入框默认 `80rpx`，避免把移动端全库压矮。
- **蒸汽 CSS 限制**：不使用 `font-variant-numeric`（等宽数字改用 `--font-mono` 或省略）；不使用 `@keyframes`（用 `setInterval`）；不用 `%` 作为 `max-width`；`scroll-view` 使用 `direction` 而不是 `scroll-y`。
- **字体文件**：字体栈把 Inter、JetBrains Mono 放在最前，但不打包字体文件，未安装时回落到系统 UI / 等宽字体。
- **兼容别名**：组件与现有工程继续可以使用 `$ux-*` / `--ux-*`，它们映到本规范的语义 token（例如 `--ux-color-primary` = `--color-primary`，`--ux-color-error` = `--color-danger`，`--ux-color-bg` = `--color-bg-canvas`，`--ux-color-tips` / 占位符 = `--color-text-muted`）。新代码优先消费 `--color-*`、`--text-*`、`--radius-*`、`--shadow-*`、`--duration-*`。
