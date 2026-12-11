# ux-ui

面向 **uni-app x 蒸汽模式（Vapor）** 的自研 UI 组件库。**104 个组件**，零第三方组件依赖，全部独立实现。

[![License: MIT](https://img.shields.io/badge/License-MIT-2A63D4.svg)](./uni_modules/ux-ui/license.md)
![Components](https://img.shields.io/badge/components-104-2A63D4.svg)
![uni-app x](https://img.shields.io/badge/uni--app%20x-Vapor-2A63D4.svg)

## 在线演示

> 部署 GitHub Pages 后即可访问：**https://jimmymwm.github.io/ux-ui/**

## 界面预览

<table>
  <tr>
    <td align="center"><img src="simulator-shots/01-home.png" width="200" alt="首页"><br><sub>首页</sub></td>
    <td align="center"><img src="simulator-shots/02-demo.png" width="200" alt="组件总览"><br><sub>组件总览</sub></td>
    <td align="center"><img src="simulator-shots/04-demo-charts.png" width="200" alt="图表"><br><sub>图表</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="simulator-shots/08-demo-modal.png" width="200" alt="弹窗"><br><sub>弹窗</sub></td>
    <td align="center"><img src="simulator-shots/09-demo-popup.png" width="200" alt="弹出层"><br><sub>弹出层</sub></td>
    <td align="center"><img src="simulator-shots/05-demo-me.png" width="200" alt="我的"><br><sub>我的</sub></td>
  </tr>
</table>

## 特性

- **104 个组件**：基础、表单、数据展示、反馈、导航、图表全覆盖
- **统一设计令牌**：品牌蓝 `#2A63D4` + 冷中性灰阶 + 四组语义色，亮/暗双主题
- **蒸汽模式原生**：真机、小程序、H5 一致渲染，无 DOM 兼容层
- **零第三方依赖**：不依赖 uView 等任何组件库，MIT 许可
- **TypeScript**：`<script setup lang="ts">`，完整类型提示

## 快速开始

适用于 **uni-app x + 蒸汽模式**（建议 HBuilderX 5.21+）。

### 方式一：npm 安装（推荐）

```bash
npm install ux-ui
```

安装后组件会自动同步到项目的 `uni_modules/ux-ui`，随后直接跳到下方第 2 步。

### 方式二：拷贝 uni_modules

把 `uni_modules/ux-ui` 复制到目标项目的 `uni_modules/` 下。

**2. 导入主题**

在项目根 `uni.scss` 末尾：

```scss
@import "@/uni_modules/ux-ui/index.scss";
```

**3. 初始化**

在 `App.uvue` 的 `onLaunch` 中调用一次：

```ts
import { initUxUI } from '@/uni_modules/ux-ui/index.ts'

onLaunch(() => {
  initUxUI()
})
```

**4. 直接使用**

```vue
<template>
  <view>
    <u-button type="primary" text="主要按钮" @click="onClick" />
    <u-cell title="单元格" value="内容" is-link />
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'

function onClick() {
  showToast({ title: '操作成功', type: 'success' })
}
</script>
```

> 需要 `showToast` 等反馈 API 时，在页面根节点末尾放一行 `<u-feedback></u-feedback>`。

## 主题定制

```ts
import { setTheme } from '@/uni_modules/ux-ui/index.ts'

setTheme({ colorPrimary: '#007aff' })
```

设计令牌分编译期（`theme.scss` 的 `$ux-*`）与运行期（`libs/theme.ts` 的 `theme` 对象）两层，详见 [使用说明](./README-USAGE.md)。

## 文档

- 完整接入与主题说明：[README-USAGE.md](./README-USAGE.md)
- 组件知识库：`uni_modules/ux-ui/docs/`（`docs-data.ts` 为权威数据源）

## 许可

[MIT](./uni_modules/ux-ui/license.md)。第三方资源署名见 [NOTICE.md](./uni_modules/ux-ui/NOTICE.md)。
