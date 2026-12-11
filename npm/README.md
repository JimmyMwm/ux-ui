# ux-ui

面向 **uni-app x 蒸汽模式（Vapor）** 的 UI 组件库，**104 个组件**，零第三方依赖，MIT 许可。

在线演示：<https://jimmymwm.github.io/ux-ui/>

## 安装

```bash
npm install ux-ui
```

安装完成后会自动把组件同步到项目的 `uni_modules/ux-ui` 目录（uni-app x 的 easycom 只识别该路径，因此必须同步后才能编译）。

## 三步接入

**1. 引入主题**

项目根 `uni.scss` 末尾：

```scss
@import "@/uni_modules/ux-ui/index.scss";
```

**2. 初始化**

`App.uvue` 的 `onLaunch`：

```ts
import { initUxUI } from '@/uni_modules/ux-ui/index.ts'

onLaunch(() => {
  initUxUI()
})
```

**3. 直接使用**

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

组件路径符合 easycom 规范，`pages.json` 的 `easycom.autoscan` 为 `true`（默认）时无需额外配置。若关闭了 autoscan，加上：

```json
"easycom": {
  "custom": {
    "^u-(.*)": "@/uni_modules/ux-ui/components/u-$1/u-$1.uvue"
  }
}
```

## 主题定制

```ts
import { setTheme } from '@/uni_modules/ux-ui/index.ts'

setTheme({ colorPrimary: '#007aff' })
```

默认主色 `#2A63D4`，支持亮/暗双主题。

## 更新

```bash
npm install ux-ui@latest
```

更新时 `uni_modules/ux-ui` 会被覆盖。**不要直接修改该目录内的文件**，否则下次更新会丢失。

## 环境要求

- uni-app x（蒸汽模式，`vapor: true`）
- HBuilderX 5.21+（在 input / textarea 上稳定使用 CSS 变量建议 5.25+）

## 许可

MIT。第三方资源署名见仓库 `NOTICE.md`。
