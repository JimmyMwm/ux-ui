# 安装与引入

把完整的 uni_modules/ux-ui 目录拷到目标 uni-app x 蒸汽模式项目即可。组件符合 easycom 目录规范，pages.json 只要没关闭 autoscan，就可以直接写 <u-button>，不必手写 easycom.custom。再在 uni.scss 导入主题、在 App.uvue 调用 initUxUI()，需要命令式提示时在页面放一行 <u-feedback>。

## 基本用法

```
// 1) 拷贝 uni_modules/ux-ui 到项目
// 2) uni.scss 末尾导入主题。内置默认主色是 #2A63D4，如需覆盖可先写：
// $ux-color-primary: #007aff;
@import "@/uni_modules/ux-ui/index.scss";

// 3) App.uvue
import { initUxUI } from '@/uni_modules/ux-ui/index.ts'
onLaunch(() => {
  initUxUI()
})

// 4) 页面里直接用组件；命令式 API 先放宿主
<u-button text="确定" type="primary"></u-button>
<u-feedback></u-feedback>

import { showToast, setTheme } from '@/uni_modules/ux-ui/index.ts'
setTheme({ colorPrimary: '#007aff' }) // 示例：覆盖默认主色 #2A63D4
showToast({ title: '操作成功', type: 'success' })

// 仅当关闭了 easycom.autoscan，或要和其它 u- 库区分时，才需要：
"easycom": {
  "autoscan": true,
  "custom": {
    "^u-(.*)": "@/uni_modules/ux-ui/components/u-$1/u-$1.uvue"
  }
}
```

## 说明

v-model 一律使用 modelValue + update:modelValue。不要同时引入其它同样以 u- 开头的组件库，easycom 会冲突；如需共存，用上面的 custom 规则把 u- 明确指到 ux-ui，或给另一套库改前缀。本库不改 u- 前缀。弹层仍是页内 fixed + z-index（尚未改写成 page-container，以保持全屏 mode 与各端兼容）。样式以 rpx 为主；本知识库文档页的左中右外壳在宽屏上使用 px。请用 HBuilderX 将项目运行到浏览器，宽屏（建议 ≥ 1100px）即可看到三栏布局。
