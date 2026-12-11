# 介绍

ux-ui 是面向 uni-app x 蒸汽模式的自研 UI 组件库。所有组件均为独立实现，不依赖任何第三方组件库。当前版本 1.6.1。线型图标来自 Tabler Icons（MIT）。请在顶部打开「组件」，在左侧点具体组件，即可查看该组件的 Props、Events、Slots 和 externalClasses。右侧手机框是可交互的真实组件，不是截图。

## 基本用法

```
// 1. 把 uni_modules/ux-ui 拷到目标项目
// 2. 在项目根目录 uni.scss 末尾导入主题（默认主色 #2A63D4）
@import "@/uni_modules/ux-ui/index.scss";

// 3. 在 App.uvue 里初始化
import { initUxUI } from '@/uni_modules/ux-ui/index.ts'
onLaunch(() => {
  initUxUI()
})

// 4. 页面里直接写组件；需要命令式提示时加上反馈宿主
<u-button text="主要按钮" type="primary"></u-button>
<u-feedback></u-feedback>
```

## 说明

蒸汽模式没有 DOM Teleport，因此不做 RootPortal。主题请在 uni.scss 导入 index.scss，并在 App.uvue 调用 initUxUI()；运行时用 setTheme。局部隔离页面可用可选组件 u-config-provider。Color 不是独立组件，见「Color 色彩」。
