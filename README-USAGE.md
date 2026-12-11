# ux-ui 使用说明

ux-ui 是一套写给 **uni-app x 蒸汽模式** 的自研 UI 组件库（当前 **1.5.5**）。所有组件均为独立实现，不依赖任何第三方组件库。

本仓库（`study/webApp`）是库的演示与文档宿主：`uni_modules/ux-ui` 是可拷贝到其它项目的交付物，完整组件文档在 `uni_modules/ux-ui/docs/`（`docs-data.ts` 为权威源）。`pages/demo` 与 `pages/docs` 是示例和知识库界面，文档页引用模块内的 `docs-data.ts`。把库接到新项目时，只需要拷贝 `uni_modules/ux-ui`，不必把整个宿主工程复制过去。

## 1. 接入步骤（引入即用）

目标项目必须是 **uni-app x**，并已开启蒸汽模式（建议 HBuilderX 5.21+，若要在 input / textarea 上稳定使用 CSS 变量，建议 5.25+）：

```json
"uni-app-x": {
  "vapor": true,
  "styleIsolationVersion": "2",
  "vapor-render-target": "bytecode",
  "vapor-default-script-lang": "ts"
}
```

然后只需四步：

1. 把完整的 `uni_modules/ux-ui` 复制到目标项目的 `uni_modules/ux-ui`。
2. 在项目根目录 `uni.scss` 末尾导入主题（可先覆盖 `$ux-*`）。**不要**把 `uni.scss` 放进插件目录。

```scss
// 内置默认主色是 #2A63D4，如需覆盖可先写：
// $ux-color-primary: #007aff;
@import "@/uni_modules/ux-ui/index.scss";
```

3. 在 `App.uvue` 的 `onLaunch` 中调用一次 `initUxUI()`，让运行时主题写入页面 CSS 变量：

```ts
import { initUxUI } from '@/uni_modules/ux-ui/index.ts'

onLaunch(() => {
  initUxUI()
})
```

也可以调用同文件导出的 `install()`，效果相同。库不会挂载 `uni.$u`。

4. 页面里直接写 `<u-button>`、`<u-cell>` 等标签。组件路径符合 easycom 规范，`pages.json` 默认 `autoscan` 为 true 时不必再写 `easycom.custom`。若项目关闭了 autoscan，或要和其它 `u-` 前缀库区分，再加上：

```json
"easycom": {
  "autoscan": true,
  "custom": {
    "^u-(.*)": "@/uni_modules/ux-ui/components/u-$1/u-$1.uvue"
  }
}
```

需要 `showToast` / `showTopTips` / `showLoadingPopup` 时，在**当前页**根节点末尾放一行 `<u-feedback></u-feedback>`（蒸汽模式没有 Teleport，不能只指望 App.uvue）。没有宿主时这些 API 会回退到 `uni.showToast` 等原生提示。

```ts
import { showToast, setTheme } from '@/uni_modules/ux-ui/index.ts'
setTheme({ colorPrimary: '#007aff' }) // 示例：覆盖默认主色 #2A63D4
showToast({ title: '操作成功', type: 'success' })
```

脚本语言是 TypeScript（`<script setup lang="ts">`），与 `vapor-default-script-lang = ts` 一致。

查看本仓库的完整示例：用 HBuilderX 打开本工程，运行到浏览器或 App，从首页进入 `pages/demo/demo`（组件 / 图表 / 我的）或 `pages/docs/docs`（组件知识库）。新项目不强制拷贝这些页面。

## 2. 主题变量

主题分两层，需要同时理解：

- **编译期**：`theme.scss` 里的 `$ux-*`（均带 `!default`）。宿主在 `uni.scss` 里先赋值再 `@import "@/uni_modules/ux-ui/index.scss"`。`index.scss` 会把变量写到 `page { --ux-*: ... }`。
- **运行期**：`libs/theme.ts` 里的响应式 `theme` 对象。`setTheme` 会更新该对象，并调用 `applyThemeVars()` 把值写到 Web 根节点和各页面的 `page` 上，因此 **CSS 类里的 `var(--ux-*)` 和 JS 内联颜色都会变**。

```ts
import { setTheme, theme, initUxUI } from '@/uni_modules/ux-ui/index.ts'
// App onLaunch 里先 initUxUI()
setTheme({ colorPrimary: '#007aff' }) // 示例：覆盖默认主色 #2A63D4
```

组件样式使用 `var(--ux-color-primary, #{$ux-color-primary})` 这种写法：有 CSS 变量时跟运行时主题走，没有时回退到编译期 SCSS 值。Canvas 图表（`u-charts`）仍读取十六进制的 `theme.colorPrimary` 等，因为画布不解析 CSS 变量。

若页面设置了 `styleIsolation: 'isolated'`，App / `uni.scss` 里的 `page` 变量传不进该页，可用 `<u-config-provider>` 包裹页面内容。日常页面默认是 `app`，不必加这一层。

只改 `uni.scss` 而不调用 `setTheme`，影响的是下次编译后的默认值；只调用 `setTheme` 而不导入 `index.scss`，类名里的 `var(--ux-*)` 仍有 SCSS 回退色，但新页面可能拿不到你刚改的运行时变量。推荐两步都做。

## 3. 轻提示 API（u-toast）

蒸汽模式没有 DOM，不能像传统 Vue 那样把 toast 挂到 `body`。用法是：

1. 在需要提示的页面根节点末尾加上 `<u-feedback></u-feedback>`（内部已包含 `u-toast`、`u-top-tips`、`u-loading-popup`）。也可以继续只放 `<u-toast></u-toast>`，旧写法仍然有效。
2. 在脚本中调用：

```ts
import { showToast, hideToast } from '@/uni_modules/ux-ui/index.ts'

showToast({ title: '保存成功', type: 'success', duration: 2000 })
showToast('简单写法')
hideToast()
```

`type` 支持：`default` / `success` / `error` / `warning` / `info` / `loading`。

`loading` 不会自动关闭，需再调 `hideToast()`。

如果页面上没有放置 `<u-toast>`，`showToast` 会回退到 `uni.showToast`。原生提示样式更简单，且对 warning/info 等类型支持有限。

也可以给组件写 ref，直接调用 `toastRef.value.show(...)`。

## 4. 表单校验

```uvue
<u-form ref="formRef" :model="formModel" :rules="formRules">
  <u-form-item label="姓名" prop="name" :required="true">
    <u-input v-model="formModel.name" placeholder="请输入姓名"></u-input>
  </u-form-item>
</u-form>
```

```ts
formRef.value.validate().then(() => {
  // 通过
}).catch(() => {
  // 未通过
})
formRef.value.validateField('name')
formRef.value.clearValidate()
formRef.value.resetFields()
```

规则字段：`required`、`type`、`pattern`、`min`、`max`、`len`、`message`、`trigger`、`validator`。

- `type`：`string` / `number` / `boolean` / `array` / `email` / `mobile` / `url`
- `mobile` 按中国大陆 11 位手机号校验
- `trigger` 可为 `'blur' | 'change' | 'submit'` 或数组。输入框失焦、开关变化时会按 trigger 校验，提交时校验全部
- `validator(rule, value)` 可返回 `true` / `false` / 错误文案，也可以返回 Promise
- `prop` 支持 `'user.name'` 这种点路径
- `resetFields()` 恢复为表单项挂载时记录的值

这不是完整的 async-validator，不支持 callback 风格的 `callback(new Error())`。

## 5. 组件清单与主要 API

以下 `v-model` 一律对应 `modelValue` + `update:modelValue`。弹层类使用 `v-model:show`（`show` + `update:show`）。

### u-button

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| type | primary / success / warning / error / info / default | default |
| size | large / normal / small / mini | normal |
| plain | 镂空 | false |
| disabled | 禁用 | false |
| loading | 加载中，此时不触发点击 | false |
| shape | square / circle | square |
| block | 通栏 | false |
| hairline | 细边框 | false |
| text | 按钮文字，也可用默认插槽 | '' |

事件：`@click`

### u-input

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| v-model | 输入内容 | '' |
| placeholder | 占位 | 请输入 |
| password | 密码，可点「显 / 隐」 | false |
| clearable | 显示清除按钮 | false |
| disabled | 禁用 | false |
| type | 原生 input 的 type，如 text / number / digit / idcard / tel | text |
| maxlength | 最大长度 | 140 |
| border | surround / bottom / none，或布尔 | surround |
| confirmType | 键盘确认类型 | done |

事件：`@input` `@change` `@focus` `@blur` `@confirm` `@clear`

### u-textarea

`v-model`、`placeholder`、`maxlength`、`count`（计数）、`disabled`、`autoHeight`、`height`、`border`。事件：`@input` `@change` `@focus` `@blur` `@confirm`。

### u-form / u-form-item

- u-form：`model`、`rules`、`labelWidth`、`labelPosition`（left / top）
- 方法：`validate()`、`validateField(prop)`、`clearValidate()`、`resetFields()`
- u-form-item：`label`、`prop`、`required`、`labelWidth`、`borderBottom`

### u-cell / u-cell-group

- u-cell：`title`、`value`、`label`、`icon`、`isLink`、`clickable`、`border`；`@click`；右插槽 `right`
- u-cell-group：`title`、`border`

### u-popup

`v-model:show`，`position` 或 `mode`（top / bottom / left / right / center），`overlay`，`round`，`closeOnClickOverlay`，`safeAreaInsetBottom`。事件：`@open` `@close`。

### u-modal

`v-model:show`，`title`，`content`，`showCancelButton`，`confirmText`，`cancelText`，`closeOnClickOverlay`（默认 false）。事件：`@confirm` `@cancel` `@close`。默认插槽可自定义内容。

### u-navbar

`title`，`leftArrow`，`leftText`，`rightText`，`fixed`，`placeholder`，`safeAreaInsetTop`，`bgColor`，`autoBack`。事件：`@leftClick` `@rightClick`。插槽：`left` / `center` / `right`。

状态栏高度用 `uni.getWindowInfo().statusBarHeight`（单位 px）。示例页建议在 `pages.json` 把该页设为 `"navigationStyle": "custom"`。

### u-tabbar / u-tabbar-item

- u-tabbar：`v-model` 当前项，`fixed`，`placeholder`，`safeAreaInsetBottom`，`activeColor`，`inactiveColor`，`@change`
- u-tabbar-item：`name`，`text`，`icon`，`badge`，`dot`，`@click`
- 示例页用三个 Tab 切换内容：`home` 为组件，`charts` 为全部图表示例（由原「消息」改名），`me` 为我的。图表只在进入「图表」Tab 时用 `v-if` 挂载，以便 canvas 初始化。

`icon` 不要依赖外部 iconfont。可传入内置名称（home / user / list / star / cart / close / arrow / check 等），或直接传入要显示的符号文本。

### u-tag

`text`，`type`，`plain`，`size`（mini / medium / large），`closable`，`shape`（square / circle）。事件：`@click` `@close`。

### u-loading

`show`，`mode`（spinner / dots），`size`，`text`，`color`，`vertical`。App 蒸汽模式对 CSS animation 支持有限，转圈使用定时器更新 `transform`。

### u-badge

`value`，`dot`，`max`，`showZero`，`absolute`，`bgColor`。

### u-switch

`v-model`（布尔，也可用 `activeValue` / `inactiveValue`），`disabled`，`activeColor`，`size`。事件：`@change`。

### u-checkbox / u-checkbox-group

- 分组：`u-checkbox-group` 使用 `v-model`（数组），`disabled`，`placement`（row / column），`activeColor`，`shape`
- 子项：`name`，`label`，`disabled`，`shape`，`activeColor`
- 也可单独使用 `u-checkbox` 并绑定布尔 `v-model`

### u-radio / u-radio-group

`u-radio-group` 的 `v-model` 为当前 `name`；子项 `u-radio` 使用 `name`、`label`。其余与复选框类似。

### u-divider

`text`，`hairline`，`dashed`，`color`，`lineColor`。

### u-empty

`text`，`mode`（data / search / error / network / wifi / message / cart / favor / permission / order），`icon`。

### u-avatar

`src`，`size`（数值 rpx，或 large / default / small / mini），`shape`（circle / square），`text`（无图时的文字），`bgColor`。

### u-gap

`height`（默认 20，数字按 rpx），`bgColor`。

## 6. API 约定

| 约定 | ux-ui | 说明 |
| --- | --- | --- |
| 组件名前缀 | `u-` | 与常见 uni-app 组件库同名，easycom 自动扫描 |
| `v-model` | `modelValue` + `update:modelValue` | 未使用可能不兼容的 `defineModel` 宏，写法等价 |
| `v-model:show` | 支持 | popup / modal / 可用 `:show` + `@update:show` |
| 提示调用 | `showToast` 等需 import | 蒸汽模式不挂全局实例 |
| 图标 | 内置字体符号 / 本地名称 | 不请求 CDN，保证脱机可用 |
| 表单校验 | 内置轻量校验 | 见第 4 节 |
| 全局注册 | 不需要 | easycom 自动注册组件 |

## 7. 已知限制

- 只面向 uni-app x。`package.json` 中 uni-app（非 x）平台标为不支持。
- 蒸汽模式只支持组合式 API，组件都是 `<script setup lang="ts">`。
- 文字都写在 `<text>` 里。App 端样式不继承，颜色和字号加在文字节点上。
- 视图默认纵向 flex，横向布局已写 `flex-direction: row`。
- App 蒸汽模式选择器能力有限：组件内部避免了后代选择器、标签选择器和伪类。不要用 `.u-button .xxx` 这种嵌套规则去改内部结构；请改主题变量、props、内联样式，或使用组件声明的 `externalClasses`（如 `text-class`、`content-class`）。
- 组件脚本不使用 `document` / `window` 等浏览器 DOM API。Web 端 `applyThemeVars` 会在条件编译里写根节点 CSS 变量，这是官方允许的平台分支。
- 官方更建议字体和间距用 px，以适配宽屏。本库为移动端视觉，**尺寸以 rpx 为主**；导航栏状态栏、底部安全区仍用 API 返回的 px，避免和系统高度混算。
- 居中弹层使用 `transform: translate(-50%, -50%)`。
- `u-popup` / `u-modal` / `u-action-sheet` 目前仍是页内 `position: fixed` + z-index，公开的 `show` / `v-model:show` API 不变。官方更推荐内置 `page-container`（能拦截返回、处理滚动穿透），但本版未改写：一是要保留 `mode="full"`，二是 `page-container` 在各端行为不完全一致，改写风险会破坏现有示例。后续若迁移会单独发版说明。
- 不要封装「带 list-item 的列表组件」。蒸汽模式下 `list-item` 必须与 `list-view` 写在同一个 uvue 文件内才能复用。请在页面里直接写内置 `list-view`，见文档页「长列表指南」。
- 仍不提供 RootPortal（蒸汽模式没有 DOM Teleport）。`u-config-provider` 只用于挂 CSS 变量，不是跨页的 ConfigProvider。
- 若同时引入其它同样导出 `u-xxx` 的组件库，easycom 会冲突，需要自定义 easycom 或给其中一套改前缀。本库前缀保持 `u-`。
- 自定义 CSS 变量在 App 蒸汽模式的 input / textarea / loading 上需要 HBuilderX 5.25+。运行时改 `page` 的 style，在 Web / 微信小程序上能力有限，`initUxUI` 已尽量做了根节点和页面补写。

## 8. 拷贝时注意

- 交付物是 `uni_modules/ux-ui`。本仓库可以作为独立的 uni-app x 演示工程用 HBuilderX 打开。
- 接到其它项目时，只拷贝 `uni_modules/ux-ui`，再按第 1 节改宿主的 `uni.scss` 和 `App.uvue`。不要覆盖对方已有的 `App.uvue`、`main.ts`、`uni.scss`、`pages.json`、`manifest.json`，
- 示例页 `pages/demo/demo.uvue` 和文档页 `pages/docs/*` 是本仓库的演示界面，不是插件的运行时必需文件。组件知识库正文已在 `uni_modules/ux-ui/docs/` 里，拷贝模块即带文档。若还想一起看交互文档页，可以拷贝演示页后再自行登记到对方的 `pages.json`。
- `README-USAGE.md` 是说明文件，可以一并拷进项目备查，不必放进 `uni_modules/ux-ui`。插件自带的说明是 `uni_modules/ux-ui/readme.md` 与 `changelog.md`。

## 9. 第二批组件（1.1.0）

蒸汽模式已移除原生 `uni-picker` 模块，本库的选择器都建立在官方 **`picker-view` + `picker-view-column`** 和现有 `u-popup` 上，不使用会依赖 DOM 的第三方选择器。图表使用官方 **`uni.createCanvasContextAsync` + `getContext('2d')`** 自绘，不引入 ECharts / uCharts。

### u-picker

通用多列选择器，底部弹层风格与 `u-popup` 一致。

| 属性 / 事件 | 说明 |
| --- | --- |
| `v-model:show` | 是否显示弹层 |
| `v-model` | 选中值数组（对应每列的 `value`，确认时回写） |
| `columns` | 多列二维数组；或带 `children` 的树（联动） |
| `cascade` | 强制按联动列处理，默认会自动识别 `children` |
| `title`、`confirmText`、`cancelText`、`loading` | 工具栏与加载遮罩 |
| `keyName` / `valueName` | 对象字段，默认 `text` / `value`（也识别 label / name / code） |
| `defaultIndex` | 打开时的默认下标数组 |
| `closeOnClickOverlay` | 点击遮罩关闭，默认 true |
| `@confirm` | `{ indexs, value, values, texts }` |
| `@cancel` `@change` | 取消；滚动过程中的当前结果 |

列数据可以是字符串，也可以是 `{ text, value, children }`。确认前不会回写 `v-model`，滚动只触发 `@change`。

### u-datetime-picker

| 属性 / 事件 | 说明 |
| --- | --- |
| `mode` | `date`（默认）/ `time` / `datetime` / `year-month` |
| `v-model` | **date / datetime / year-month 使用毫秒时间戳（number）**；也接受可解析字符串如 `2026-11-29`、`2026-11-29 09:30`、`2026-11`。**time 模式建议用 `'HH:mm'` 字符串**，也接受时间戳（只取时分） |
| `minDate` / `maxDate` | 最小 / 最大日期，同 v-model 的取值格式。默认当前年向前 / 向后 10 年 |
| `v-model:show`、`title` | 弹层 |
| `@confirm` | `{ value, text, date, mode }`，`text` 为格式化文案，`date` 为时间戳 |

默认输出：除 `time` 回写 `'HH:mm'` 外，其余 mode 回写时间戳。

### u-calendar

月历面板，支持单日和区间。若只需要滚轮选日期，用 `u-datetime-picker` 即可。

| 属性 / 事件 | 说明 |
| --- | --- |
| `mode` | `single`（默认）或 `range` |
| `v-model` | 单日为时间戳；区间为 `[start, end]` 时间戳数组。也接受日期字符串 |
| `minDate` / `maxDate`、`weekStart` | 范围；`weekStart` 默认 `1`（周一开始） |
| `v-model:show`、`title`、`color` | 弹层与选中色 |
| `@confirm` | 单日 `{ value, text, mode }`；区间另有 `start`、`end` |

区间需选齐开始和结束才能确认。

### u-region-picker

三级（可配置到省 / 市）中国大陆及港澳台省市区选择。

| 属性 / 事件 | 说明 |
| --- | --- |
| `v-model` | **区划代码字符串数组**，如 `['330000','330100','330106']`。也接受 `{ codes, names }` 对象，回写时仍是代码数组 |
| `level` | `1` 省 / `2` 省市 / `3` 省市区（默认） |
| `v-model:show`、`title` | 弹层 |
| `@confirm` | `{ codes, names, texts, value, nodes }`，`names` / `texts` 为中文名称 |

内置数据在 `uni_modules/ux-ui/libs/region-data.ts`，整理自开源包 **china-area-data@5.0.1**（MIT）：34 个省级、375 个地级、3397 个区县，行政区划代码口径（含港澳台），约对应 **2020 年前后** 区划，之后新设区县可能未收录。直辖市在数据里常见「市辖区」这一级，属于原数据口径，不是缺失。

辅助方法可从该文件引入：`getRegionTree`、`findRegionByCodes`、`regionNames`。

### u-table

不使用 HTML `table` 或浏览器 DOM，用 `view` + `scroll-view` 排布。

| 属性 / 事件 | 说明 |
| --- | --- |
| `columns` | `{ title, key 或 name, width, align, formatter? }` |
| `data` | 行对象数组 |
| `border` / `stripe` | 边框与斑马纹，默认 true |
| `height` / `maxHeight` | 设置后表体竖向滚动，**表头固定在表体上方**（不随竖向滚动） |
| `emptyText`、`rowKey`、`headerBgColor` | 空数据文案、行键、表头背景 |
| `@rowClick` | `{ row, index }` |

`width` 数字按 rpx。横向滚动：外层 `scroll-view` 的 `direction="horizontal"`，表头与表体会一起横滑以保持对齐。未设置高度时，表头不会在页面级竖向滚动中吸顶（这是蒸汽模式下列表吸顶的限制，见下文）。

### u-charts

Canvas 2d 自绘。1.1.0 已支持 `line` / `bar` / `pie`，调用方式保持兼容（`bar` 仍是竖向柱状图）。1.2.0 扩展了类型、主题与坐标轴，详见第 10 节。

| 属性 | 说明 |
| --- | --- |
| `type` | 见下方类型表。默认 `line`。`bar` / `column` 都是竖向柱状图 |
| `categories` | 横轴（条形图为纵轴）类目，如 `['1月','2月']` |
| `series` | 系列数据，见第 10 节。折线 / 柱状 / 面积 / 混合 / 条形使用此项 |
| `data` | 简便数据。折线 / 柱状可以是数字数组；饼图系列为 `[{ name, value, color? }]` |
| `width` / `height` | 默认 702 / 420，数字按 rpx，也可传 `300px` |
| `colors`、`showLegend`、`showValue` | 调色板、图例、数值标签（饼图为外侧引线+名称+百分比） |
| `title` | 画布内居中标题 |
| `legend` | `true` / `false`，或 `{ show: boolean }`。未传时回退到 `showLegend` |
| `theme` | `light`（默认，兼容已有示例）/ `dark`（近黑底，贴近示例截图） |
| `xAxis` / `yAxis` | 字符串当作轴名称，或 `{ name, min, max, format }`。目前数值下限固定从 0 起，`min` 预留；`max` 可锁定刻度上限；`format` 为 `compact`（如 `1.0k`）或 `percent` / `plain`。竖向图中 `yAxis` 是数值轴；`hbar` 仍用 `yAxis` 表示数值轴（刻度画在底部），便于同一套数据在 `bar` / `hbar` 间切换 |
| `stackMode` | 在 `bar` / `hbar` 上指定 `group` / `stack` / `percent`，等价于使用对应 type |
| `dataZoom` / `enableScroll` | 开启窗口缩放与左右拖拽。`dataZoom` 可为 `true` 或 `{ show, start, windowSize, end }` |
| `zoomStart` / `zoomWindow` | 窗口起始下标与可见点数。拖拽时由组件内部更新 |
| `labelRotate` | X 轴标签旋转角度（度），长标签建议 `-40` |
| `showTooltip` | 点击/点按类目显示 tooltip。`group` / `stack` / `percent` 及其横向类型默认开启 |
| `gauge` | 仪表盘附加项：`{ value, max, label, startColor, midColor, endColor, colors, pointer }` |
| `area` | 在 `radar` 上开启填充，等价于 `type="radar-area"` |
| `loading` / `loadingText` | 仅用于等待数据：为 true 时显示加载层，数据就绪后设为 false，不必再叠一层；文案默认「加载中」，空字符串只保留加载图形 |
| `animation` / `animationDuration` / `playId` | 入场绘制动画，默认开启，时长 900ms。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，柱状依次生长。设为 false 可关闭；改变 playId 或调用 replay() 可重播 |

已验证的用法（官方文档）：

- 在组件内调用 `uni.createCanvasContextAsync({ id, component: getCurrentInstance().proxy })`，再 `getContext('2d')`
- 按 `uni.getDeviceInfo().devicePixelRatio` 设置 `canvas.width/height` 并 `scale(dpr, dpr)` 处理高清屏
- 绘制使用 `clearRect` / `fillRect` / `beginPath` / `moveTo` / `lineTo` / `arc` / `fill` / `stroke` / `fillText` / `measureText`
- **`arc` 的 `anticlockwise` 请显式传 `false`**：文档默认值是 `true`，与常见 W3C 默认相反
- `setLineDash` 在 App 与 Web 上效果有差异，本组件网格用实线，避免虚线不一致
- 画完后若存在 `ctx.draw()` 会调用（部分 App 端需要）
- 可 `ref.redraw()` 手动重绘，`ref.replay()` 重新播放入场绘制动画
- 兼容性：Canvas 2d 在 Web 4.21+、Android / iOS 4.25+、HarmonyOS 4.61+；蒸汽模式 App 需达到对应蒸汽版本（Android 5.21+、iOS 5.11+、鸿蒙 5.0+）
- 支付宝小程序需在 canvas `onReady` 中取上下文；本组件同时在页面 `onReady` 与 `onMounted` 中初始化并做一次失败重试
- 同一页多个图表会自动生成不同 canvas `id`

### 第二批限制补充

- 原生弹出式 `<picker>` 在蒸汽模式已移除，不要在本库或业务里指望它。iOS 上官方 `picker-view` 的 change 时机偶尔不稳定，联动列已做越界下标钳制，若仍错位可升级 HBuilderX（5.36 蒸汽模式修过动态高度偏移）。
- `u-table` 不做冻结列、合并单元格、复杂分组表头。`direction="all"` 的双向同滚在部分端上不可靠，因此采用「外层横滑、内层定高竖滑、表头放在竖滑外面」的方案。
- `u-charts` 是基础图表，不做缩放、提示框拖拽、交互动画或模糊网格。不要接入未验证的 ECharts / uCharts（它们常依赖 DOM 或小程序旧 canvas 规范）。完整类型与数据结构见第 10 节。
- 省市区数据不是实时民政接口，新区划需自行更新 `region-data.ts`。

## 10. 图表类型扩展（1.2.0）

`type` 名称一览（均可传给 `u-charts` 的 `type`）：

| type | 系列 | 说明 |
| --- | --- | --- |
| `pie` | 饼图系列 | 实心饼图。`showValue` 时在扇区外侧画折线引线，线端显示「名称 + 百分比」，顶部为彩色圆点图例 |
| `ring` | 饼图系列 | 环形图（甜甜圈），数据格式与饼图相同 |
| `rose` | 饼图系列 | 玫瑰图：扇区角度均分，半径随数值变化 |
| `nest` | 饼图系列 | 嵌套环（多层同心环）。别名 `nested-ring` |
| `progress` | 饼图系列 | 环形进度条（arcbar）。取第一项的 `value` / `max`（默认 100）画 360° 完整圆环，从 12 点顺时针，圆角端点；已完成段用 `color`（默认亮蓝 `#4c8dff`），未完成段为浅灰；正中只显示百分比（如 `85%`）。标题仍用 `title`。与马蹄形仪表盘 `gauge` 不是同一类型 |
| `line` | 折线 | 多条折线、图例、轴标题、浅色网格、空心圆点（彩色描边 + 主题色实心），`showValue` 时在点旁标数值 |
| `area` | 折线 | 面积图：折线下方半透明渐变填充，点样式与折线相同 |
| `bar` | 柱状图系列 | 竖向柱状图（与 1.1.0 兼容）。圆角柱，自下而上由深到浅的渐变，柱顶可标数值 |
| `column` | 柱状图系列 | `bar` 的别名，同样是竖向柱 |
| `mix` | 柱状图系列 | 柱折混合。`series` 每一项可写 `type: 'bar' \| 'line'`（也可 `'area'`）；未写时默认按柱绘制 |
| `hbar` | 柱状图系列 | 水平条形图。类目在左侧，数值向右延伸，条端可标数值 |

### 数据结构

饼图 / 环形 / 玫瑰 / 进度（`data` 优先，也可把数组放到 `series`）：

```
[
  { name: '购物', value: 31.9, color: '#ff8c3a' },
  { name: '餐饮', value: 17.0 }
]
```

环形进度条取 `data` 第一项，可加 `max`（默认 100）：`[{ name: '完成率', value: 85, max: 100, color: '#4c8dff' }]`。正中显示整数百分比，不再画名称或横向分类条。

嵌套环请用 `series`（一层一个环）：

```
[
  { name: '大类', data: [{ name: '生活', value: 62.7 }, { name: '出行', value: 17.9 }] },
  { name: '细项', data: [{ name: '购物', value: 31.9 }, { name: '餐饮', value: 17.0 }] }
]
```

也支持 `data` 为「数组的数组」。只有一层时，退化为单环。

折线 / 面积 / 柱状 / 条形：

```
categories: ['1月', '2月', '3月']
series: [
  { name: 'sales', data: [18, 26, 22], color: '#4c8dff' },
  { name: 'cost', data: [12, 16, 14], color: '#ff9f43' }
]
```

柱折混合：

```
series: [
  { name: '销售额', type: 'bar', data: [23, 35, 18], color: '#7a5cff' },
  { name: '目标', type: 'line', data: [30, 32, 35], color: '#ff9f43' }
]
```

简单柱状图仍可用 `data: [23, 35, 18]` 的数字数组。

示例：

```
<u-charts
  type="pie"
  theme="dark"
  title="消费分类占比"
  :data="consumeData"
  :show-legend="true"
  :show-value="true"
  :width="654"
  :height="560"
></u-charts>

<u-charts
  type="line"
  theme="dark"
  title="多条折线（销售/成本/利润）"
  :categories="monthCats"
  :series="lineSeries"
  :show-value="true"
  :x-axis="{ name: '月份' }"
  :y-axis="{ name: '值', max: 80 }"
  :width="654"
  :height="480"
></u-charts>
```

可 `ref.redraw()` 手动重绘，`ref.replay()` 重新播放入场绘制动画。同一页多个图表会自动生成不同 canvas `id`，不要写死同一个 `id`。

### 相对截图的能力边界（蒸汽模式 Canvas 2d）

- 网格是半透明实线，**没有可靠的模糊网格**（蒸汽/App 的 `shadowBlur`、滤镜并不统一，且 `setLineDash` 在 App 与 Web 上效果不一致，本组件不用虚线）。
- 1.3.0 已支持类目 tooltip 与窗口拖拽缩放；仍不做图例点击隐藏、扇区动画或惯性滚动。双指缩放为尽力而为，窗口大小请优先用 `zoomWindow` 固定。
- 饼图引线会尽量上下错开，类目很多时仍可能贴近或略出画布，需要给足 `height`（示例用 560 rpx）。
- 渐变在支持 `createLinearGradient` 的端上生效，不支持时回退为纯色。
- `arc` 一律显式传入 `anticlockwise=false`（官方文档默认 `true`，与常见 W3C 相反）。
- 高清屏按 `devicePixelRatio` 放大 `canvas.width/height` 并 `scale(dpr, dpr)`。

## 11. 分组柱、缩放、仪表盘与雷达（1.3.0）

### 新 type 一览

| type | 说明 |
| --- | --- |
| `group` | 竖向分组柱（同一类目多系列并排）。也可用 `bar` + `stackMode="group"` |
| `stack` | 竖向堆叠柱 |
| `percent` | 百分比堆叠柱（每组加总为 100%）。别名 `stack-percent` |
| `group-hbar` | 横向分组条。也可用 `hbar` + `stackMode="group"` |
| `stack-hbar` | 横向堆叠条 |
| `percent-hbar` | 横向百分比条 |
| `gauge` | 马蹄形仪表盘（约 270°：0 在左下、50 在顶、100 在右下）。刻度在环外侧；默认已完成段为纯亮蓝 `#4c8dff`，未完成段为中深灰底轨；可用 `startColor` / `endColor` 沿弧渐变。指针与下方 label + 数值保持不变 |
| `gauge-half` | 180° 半环仪表盘（0 在左、50 在顶、100 在右）。`gauge.shape = 'half'` 等价。样式见下 |
| `radar` | 雷达图（折线 + 空心圆点，同心圆刻度） |
| `radar-area` | 雷达面积（半透明填充）。也可用 `radar` + `area` |

数据结构与折线/柱状相同：`categories` + `series: [{ name, data, color? }]`。百分比柱不需要预先算好 100%，组件按每组合计换算。

仪表盘数据（`data` 或 `gauge`）：

```
data: [{ name: 'SCORE', value: 72, max: 100 }]

<!-- 自定义颜色 -->
<u-charts
  type="gauge"
  theme="dark"
  title="自定义颜色仪表盘"
  :data="[{ name: 'SCORE', value: 64, max: 100 }]"
  :gauge="{ startColor: '#ff9f43', midColor: '#f1c40f', endColor: '#ffd36b', pointer: true }"
></u-charts>

<!-- 半环，样式都可改 -->
<u-charts
  type="gauge-half"
  :data="[{ name: '完成率', value: 68, max: 100 }]"
  :gauge="{
    color: '#6b6eff',
    trackColor: '#e6e8ee',
    lineWidth: 18,
    pointer: true,
    tick: true,
    round: true,
    labelColor: '#909399',
    valueColor: '#303133'
  }"
></u-charts>
```

`gauge` 可改：`shape`（`horse` / `half`）、`color`、`colors`、`startColor`、`midColor`、`endColor`、`trackColor`、`lineWidth`（px）、`pointer`、`tick`、`round`、`labelColor`、`valueColor`。

雷达：

```
categories: ['Design', 'Development', 'Marketing', 'Users', 'Test', 'Language', 'Technology', 'Support']
series: [
  { name: 'a', data: [80, 70, 60, 75, 65, 70, 85, 60], color: '#9b7dff' },
  { name: 'b', data: [60, 85, 55, 70, 80, 60, 70, 90], color: '#2ed573' }
]
```

缩放示例（60 个点只显示窗口，左右拖拽平移，底栏为窗口指示条）：

```
<u-charts
  type="line"
  theme="dark"
  title="折线缩放（60天 PV/UV，左右拖拽）"
  :categories="dayCats"
  :series="zoomSeries"
  :enable-scroll="true"
  :data-zoom="true"
  :zoom-window="18"
  :zoom-start="0"
  :y-axis="{ name: '值', max: 1000, format: 'compact' }"
></u-charts>
```

`labelRotate={-40}` 用于长标签。可监听 `@zoomChange="{ start, windowSize, fullCount }"`、`@tooltip="{ index, category, items }"`。

### 触摸与坐标（已按官方文档实现）

官方 `canvas` 组件支持 `@touchstart` / `@touchmove` / `@touchend` / `@touchcancel` / `@longtap`，以及全局的 `@tap` / `@click`（Web 还有鼠标事件）。开启缩放时设置 `disable-scroll`，避免在画布上拖动时带动页面滚动或下拉刷新。

`UniTouch.clientX/clientY`（及 `@tap` 的 `clientX`，文档写明 `x`/`y` 等同 `clientX/clientY`）是相对页面可见区域，不是画布原点。本地坐标算法：`clientX - getBoundingClientRect().left`（见 [canvas](https://doc.dcloud.net.cn/uni-app-x/component/canvas.html)、[UniElement.getBoundingClientRect](https://doc.dcloud.net.cn/uni-app-x/api/dom/unielement.html)、[DOMRect](https://doc.dcloud.net.cn/uni-app-x/api/dom/domrect.html)）。

注意：`getBoundingClientRect` 在 Android / iOS **蒸汽模式需 5.23+** 才支持。低于此版本时：

- **拖拽平移仍可用**：只依赖 `clientX` 的差值，不需要画布原点。
- **tooltip 点击定位**需要把点换成画布坐标，会在没有 rect 时无法命中。请把 App 蒸汽基线升到 5.23+，或在 Web 上预览。

双指缩放会根据两指距离改 `zoomWindow`，多端表现不一定稳，窗口大小请用 `zoomWindow` 作为可靠控制。没有做惯性滑动、滑块动画或精确的双指中心锚定。

tooltip 画在 canvas 内（深色圆角卡片，标题为类目，下列系列名与值、带色点），避免再挂一层 DOM。

## 12. 1.4.0 新增组件

easycom 仍是 `^u-(.*)` → `@/uni_modules/ux-ui/components/u-$1/u-$1.uvue`，新组件按目录命名即可，不必改 `pages.json`。v-model 一律 `modelValue` + `update:modelValue`。弹层遮罩 z-index 为 0、内容为 1，与 `u-popup` 一致。

### JS API

- `setTheme(partial)`：改 JS 主题色（按钮、标签、进度等内联颜色会跟着变）。蒸汽模式下跨页 provide/inject 不可靠，因此不做 ConfigProvider，请继续用 `setTheme`。
- `showTopTips({ title, type, duration })` / `hideTopTips()`：页面需放置 `<u-top-tips>`。
- `showLoadingPopup(title?)` / `hideLoadingPopup()`：页面需放置 `<u-loading-popup>`。
- `showToast` 用法不变。另导出 `rpxToPx`、`getSafeAreaBottom`、`ICON_MAP` / `iconGlyph`（已补充常用字形，不引入字体文件）。

### 基础

| 组件 | 主要 API |
| --- | --- |
| u-icon | `name` / `size` / `color`，字形来自 `ICON_MAP` |
| u-image | `src`、`mode`、`width` / `height`、`radius`、`lazyLoad`，失败时显示占位 |
| u-text | `text`、`type`、`size`、`bold`、`lines`（裁切，能力取决于端） |
| u-fab | 默认右下悬浮；`list` 可展开子按钮；`bottom` 需避开底栏 |
| u-row / u-col | `gutter`，`span` 24 栅格，`offset` |

Color 不是独立组件，示例「组件」Tab 有 theme 色板。

### 表单

| 组件 | 主要 API |
| --- | --- |
| u-search | `v-model`，`showAction`，`@search` |
| u-rate | `v-model`，`count`，`allowHalf` |
| u-number-box | `v-model`，`min` / `max` / `step` |
| u-upload | `v-model:fileList`，`maxCount`，调用 `uni.chooseImage`，支持预览与删除 |
| u-code | 验证码倒计时按钮，点击即开始；`startText` / `changeText`（含 `X`）/ `endText`，可 `start()` / `reset()` |
| u-slider | 包装官方 `slider`，`v-model`，`min` / `max` / `step` |
| u-keyboard | 数字键盘，`v-model:show`，`@change` / `@backspace` / `@confirm`，内部是底部 `u-popup` |
| u-select | 单行触发器 + 已有 `u-picker`，`v-model`，`options`；不要用它替换 picker 本身 |
| u-field | 左侧 label、右侧输入，`required` / `clearable`；不替代 `u-form` / `u-form-item` |

### 数据

| 组件 | 主要 API |
| --- | --- |
| u-circle-progress | `percentage`，自绘 12 点顺时针圆环（不用 conic-gradient，也不依赖 u-charts） |
| u-line-progress | `percentage`，`showPercent` |
| u-count-down | `time` 为毫秒，`format` 默认 `HH:mm:ss`，`autoStart`，可 `start` / `pause` / `reset` |
| u-count-to | `startVal` / `endVal` / `duration` / `decimals` |

### 反馈

| 组件 | 主要 API |
| --- | --- |
| u-action-sheet | `v-model:show`，`actions`（`name` / `subname` / `disabled` / `color`），`@select` |
| u-alert | `type`、`title`、`description`、`closable` |
| u-notice-bar | `text` 可为字符串或数组（多条轮播），`mode`：`closable` / `link` |
| u-top-tips | 页级组件 + `showTopTips` |
| u-collapse / u-collapse-item | `v-model`，`accordion`，item 的 `name` / `title` |
| u-swipe-action | `options`（`text` / `color`），左滑露出操作 |
| u-overlay / u-mask | `v-model:show`，遮罩 z-index 0；`u-mask` 是 `u-overlay` 的薄封装 |
| u-loading-popup | 页级遮罩 + 加载，`showLoadingPopup` / `hideLoadingPopup` |

全屏弹层请用已有 `u-popup` 的 `mode="full"`（或 `position="full"`），不要另做一套。

### 布局

| 组件 | 主要 API |
| --- | --- |
| u-line | `direction`：`row` / `col`，`color`，`hairline` |
| u-card | `title`，`extra` |
| u-grid / u-grid-item | `col`，`border` |
| u-swiper | 包装官方 `swiper`，`list`（字符串或 `{ image, title }`），`height`，`autoplay` |
| u-steps | `list`（`title` / `desc`），`current`，`direction` |
| u-time-line / u-time-line-item | `title`，`time` |
| u-skeleton | `loading`，`avatar`，`rows` |
| u-sticky | `offsetTop`。使用 `position: sticky`；写在 `scroll-view` 内或目标端不支持时可能无效 |
| u-no-network | `auto` 监听网络；也可 `show` 强制展示 |
| u-waterfall | `list`（`image` / `title` / `desc`），两列按奇偶分配，不做高度测算 |

### 导航

| 组件 | 主要 API |
| --- | --- |
| u-dropdown / u-dropdown-item | item 的 `name`、`title`、`options`、`v-model` |
| u-back-top | 传入页面 `scrollTop`，`threshold`，`@click` 里把滚动容器滚回顶部 |
| u-tabs | `list`，`v-model:current` |
| u-subsection | 分段控制器，`list`，`v-model:current` |
| u-index-list / u-index-anchor / u-index-item | `list` 为 `{ index, data }` 分组，或自己用 anchor 插槽；右侧字母跳转依赖 `scroll-into-view` |
| u-link | `text`，`href`（站内路径走 `navigateTo`，外链复制到剪贴板） |
| u-section | 标题行 +「查看更多」，`@click` |
| u-pagination | `current` / `total` / `pageSize`，`@change` |

TabsSwiper 不单独做超复杂组件，用 `u-tabs` + `u-swiper` 同步 `current` 即可。

### 其他

| 组件 | 主要 API |
| --- | --- |
| u-code-input | 验证码格输入（清单中的 MessageInput），`v-model`，`maxlength`，`dot` |
| u-loadmore | `status`：`loadmore` / `loading` / `nomore`，`@loadmore` |
| u-read-more | `text` 或默认插槽，`showHeight`，展开/收起 |
| u-safe-bottom | 底部安全区占位，高度来自 `getSafeAreaBottom()`（px） |
| u-transition | 轻量 `show` + fade。若某端 `view` 的 CSS transition 无效，则只有显隐没有动画 |

### 明确跳过

- **RootPortal**：蒸汽模式没有 DOM / Teleport，无法把节点传送到页面根节点，因此不做。
- **ConfigProvider**：不单独封装，请用 `setTheme`。
- **Color**：不是组件，示例页用色板展示 `theme` 色值。
- **LazyLoad**：并进 `u-image` 的 `lazyLoad`。
- **FullScreen**：复用 `u-popup` 的 `mode="full"`。
- 未改已有表单、选择器和图表组件的对外 API。`u-popup` 仅小幅兼容 `full` 位置。

## 13. 组件知识库文档页

组件知识库的权威数据在 `uni_modules/ux-ui/docs/docs-data.ts`（同目录 Markdown 便于直接阅读）。本仓库的 `pages/docs/docs-data.ts` 只做再导出；文档页会展示 Props / Events / Slots / externalClasses。

在 HBuilderX 中把项目运行到 **浏览器**（Web），宽屏（建议窗口宽度 ≥ 1100px）打开 `pages/docs/docs`，即可看到类似文档站的三栏布局：左侧组件目录、中间用法与 API 表格、右侧手机外壳里是可交互的真实 ux-ui 组件（不是截图）。点击左侧某一项，中间文档和右侧预览会一起切换。

入口：

- 首页「打开 ux-ui 组件文档」按钮（原「查看 ux-ui 组件示例」仍进入 `pages/demo/demo`，示例页和图表 Tab 都保留）。
- 或文档顶栏的「示例」可跳转到原演示页；从演示页也可再进文档（需从首页进入文档，或在 HBuilderX 里直接打开文档页）。
- 直接在 `pages.json` 中已登记的路由 `/pages/docs/docs` 打开。文档页使用 `navigationStyle: custom`。

窄屏或真机上不会硬挤成三列：左目录可收起（顶栏「目录」），中间文档与右侧预览用「预览 / 文档」切换。

右侧预览：宽屏下是一台浮在页面右侧的浅色 iPhone，外框约 330×700，不占满一整列。屏幕内容按 375 宽排版后缩进这块屏幕。窗口宽于 960px 时 rpx 已经按 375 计算；900–960px 时 rpx 仍跟随窗口，这时才先缩放到 375 再放进手机屏幕。弹层尽量裁切在手机框内（利用父级 `transform` 作为 `fixed` 的包含块）；若某端仍相对视口固定，弹层可能盖到文档区。

起步分组还包含安装、`u-feedback`、`u-config-provider`、主题/颜色与 list-view 使用说明。`u-config-provider` 是真实组件（默认插槽透传内容）；主题接入细节见第 1、14 节。

## 14. 1.5.0 引入即用与主题

相对 1.4.0 的产品化补强，不改组件前缀，也不破坏原有 props / 事件 / 主要 class。

- 接入变为「拷贝模块 + 一行主题 + `initUxUI` + 可选 `u-feedback`」，详见第 1 节。
- 主题链路见第 2 节。`import { setTheme, showToast } from '@/uni_modules/ux-ui/index.ts'` 保持不变，另导出 `initUxUI`、`install`、`themeCssVars`、`applyThemeVars`。
- `externalClasses` 见第 7 节。使用示例：`<u-button text="确定" text-class="my-btn-text"></u-button>`。
- 弹层实现未切换到 `page-container`，原因见第 7 节。
- 长列表请看文档页「长列表指南」，不要在库里包装 `list-item`。

