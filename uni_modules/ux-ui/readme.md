# ux-ui

面向 **uni-app x 蒸汽模式** 的自研 UI 组件库。所有组件均为独立实现，不依赖任何第三方组件库。

当前版本 **1.6.48**。把本目录放到目标项目的 `uni_modules/ux-ui` 后，按下面四步即可使用。

实战「商品列表 / 购物车 / 确认下单」的加购、改规格、删除确认和合计逻辑在 `libs/shop-cart.ts`，页面 import 后即可复用。

## 引入即用

1. 确认目标工程是 uni-app x，并已在 `manifest.json` 开启蒸汽模式：

```json
"uni-app-x": {
  "vapor": true,
  "styleIsolationVersion": "2",
  "vapor-render-target": "bytecode",
  "vapor-default-script-lang": "ts"
}
```

2. 复制整个 `uni_modules/ux-ui` 到项目（不要拆散里面的 `components` / `libs`）。组件目录符合 easycom 规范（`components/u-button/u-button.uvue`）。只要 `pages.json` 没有把 `easycom.autoscan` 设为 false，页面里可以直接写 `<u-button>`，一般不必再配 `easycom.custom`。

3. 在项目根目录 `uni.scss` 末尾导入主题（可先覆盖变量）。不要把 `uni.scss` 放到本插件目录里。

```scss
// 内置默认主色是 #2A63D4（brand-600），如需覆盖可先写：
// $ux-color-primary: #007aff;
@import "@/uni_modules/ux-ui/index.scss";
```

4. 在 `App.uvue` 里初始化一次（让运行时 `setTheme` 能改写页面 CSS 变量）：

```ts
import { initUxUI } from '@/uni_modules/ux-ui/index.ts'

onLaunch(() => {
  initUxUI()
})
```

命令式提示需要页面宿主（蒸汽模式没有 Teleport）。在页面根节点末尾放一行：

```uvue
<u-feedback></u-feedback>
```

```ts
import { showToast, setTheme } from '@/uni_modules/ux-ui/index.ts'

setTheme({ mode: 'dark' }) // 切换暗色；也可 setTheme({ colorPrimary: '#007aff' }) 覆盖主色
showToast({ title: '操作成功', type: 'success' })
```

设计规范见 [`docs/design-spec.md`](./docs/design-spec.md)。完整组件 API 与起步指南在本目录的 [`docs/`](./docs/README.md)。权威数据源是 `docs/docs-data.ts`，同目录下的 Markdown 方便在编辑器里直接阅读。本仓库演示宿主的 `pages/docs` 文档页会引用这份数据；把库拷到其它项目时，文档会随模块一起带走。

宿主工程里还有一份总览 `README-USAGE.md`（演示仓库说明，不必随库拷贝）。运行本仓库的 `pages/docs/docs` 可在浏览器里交互查看。


## 图标

组件图标为线型风格，来自 [Tabler Icons](https://github.com/tabler/tabler-icons) v3.55.0（MIT License，Copyright (c) 2020-2026 Paweł Kuna）。子集字体在 `static/ux-icons.ttf`，完整许可见 `static/tabler-icons-LICENSE.txt`。使用方式不变：`<u-icon name="search">`，颜色跟随 `color` 或主题文字色。旧 `name` 继续可用。

## 与其它 u- 库共存

本库组件前缀是 `u-`，与其它同样使用 `u-` 前缀的组件库可能冲突。不要在同一项目里同时 easycom 扫描多套同名 `u-*` 组件。若必须共存，在 `pages.json` 里用 `easycom.custom` 把 `^u-(.*)` 明确指向 `@/uni_modules/ux-ui/components/u-$1/u-$1.uvue`，或给另一套库改前缀。本库不会悄悄改名。

## 本插件目录里不要放这些文件

按 uni_modules 规范，插件内不包含 `pages.json`、`App.uvue`、`main.ts`、`manifest.json`、`uni.scss`。需要改这些文件时，请按上文在**宿主项目**中修改。
