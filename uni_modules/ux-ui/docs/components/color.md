# Color 色彩

Color 不是独立组件。编译期在 uni.scss 覆盖 $ux-* 并导入 index.scss，会写入 page 上的 --color-* 语义变量以及兼容的 --ux-* 别名。组件消费语义 token。运行时 setTheme / setThemeMode 会同时更新响应式 theme 对象和页面 CSS 变量，可切换亮/暗并写入整套 token。请先在 App.uvue 调用 initUxUI()。Canvas 图表仍读取 theme 的十六进制色值。完整色阶与配方见 docs/design-spec.md。

## 基本用法

```
import { theme, setTheme, setThemeMode, typeColor } from '@/uni_modules/ux-ui/index.ts'

// 当前默认色
// colorPrimary: #2A63D4
// colorSuccess: #0E7A47
// colorWarning: #B45B00
// colorError: #C9353A
// colorInfo: #0E7490

setThemeMode('dark')
setTheme({ colorPrimary: '#2A63D4' })
const color = typeColor('primary')
```

## 说明

不要把 Color 当成 <u-color> 去用。右侧预览仅展示当前主题色板。setTheme({ mode: 'dark' }) 或 setThemeMode('dark') 切换暗色。页面若设置 styleIsolation 为 isolated，请用 u-config-provider 包裹页面内容。
