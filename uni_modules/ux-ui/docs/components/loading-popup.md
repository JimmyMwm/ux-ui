# LoadingPopup 加载弹层

屏中遮罩加加载。页面放置 <u-loading-popup> 后调用 showLoadingPopup / hideLoadingPopup。

## 基本用法

```
<u-loading-popup></u-loading-popup>

<script setup lang="ts">
import { showLoadingPopup, hideLoadingPopup } from '@/uni_modules/ux-ui/index.ts'
showLoadingPopup('请稍候')
// 结束后 hideLoadingPopup()
</script>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `text` | string | '加载中' | 文字内容 |
| `zIndex` | number | 10080 | 层级 |
