# u-feedback 反馈宿主

蒸汽模式没有 DOM Teleport，showToast / showTopTips / showLoadingPopup 必须在当前页挂载对应组件，否则会回退到 uni.showToast 等原生提示。u-feedback 把 u-toast、u-top-tips、u-loading-popup 合成一个标签，放在页面根节点末尾即可。

## 基本用法

```
<template>
  <view>
    <u-button text="提示" @click="onOk"></u-button>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast, showTopTips, showLoadingPopup, hideLoadingPopup } from '@/uni_modules/ux-ui/index.ts'
const onOk = () => {
  showToast({ title: '操作成功', type: 'success' })
}
</script>
```

## 说明

本示例页和文档预览已改用 u-feedback。不要指望把宿主只放在 App.uvue 里就对所有页面生效（App 模板不会覆盖在每个页面之上）。没有宿主时 API 仍可调用，但会走原生兜底，样式更简单。

## 说明

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `—` | — | — | 无需传 props，内部自动挂载三个反馈组件 |
