# u-config-provider 主题容器

可选根节点，把当前 theme 写成 CSS 变量挂在本节点上，子组件可以继承。日常主题仍靠 uni.scss 的 page 变量和 initUxUI / setTheme。仅当页面 styleIsolation 为 isolated，或只想在局部覆盖主题时再使用。

## 基本用法

```
<u-config-provider>
  <u-button text="主按钮" type="primary"></u-button>
</u-config-provider>

<script setup lang="ts">
import { setTheme } from '@/uni_modules/ux-ui/index.ts'
setTheme({ colorPrimary: '#007aff' }) // 示例：覆盖默认主色 #2A63D4
</script>
```

## 说明

这不是跨页 provide/inject，也不能替代 initUxUI。它只解决「变量挂在哪一层」的问题。

## Slots

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
