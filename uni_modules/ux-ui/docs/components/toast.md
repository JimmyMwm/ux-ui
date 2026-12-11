# Toast 轻提示

轻提示。页面放置 <u-feedback> 或 <u-toast> 后，调用 showToast / hideToast。成功、失败、警告、信息带彩色圆形图标，加载为转圈。可用 position 出现在顶部、中部或底部。未挂载时回退到 uni.showToast。

## 基本用法

```
<u-feedback></u-feedback>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
showToast({ title: '操作成功', type: 'success' })
showToast({ title: '请检查', type: 'error' })
showToast({ title: '说明一下', type: 'info' })
showToast({ message: '加载中', type: 'loading' })
// hideToast()
</script>
```

## 说明

推荐用 u-feedback 作为宿主，不必单独再放 u-toast。

## u-toast Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `zIndex` | number | 10090 | 层级 |


## showToast 参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 提示文字。也可传 message，两者等价 |
| `message` | string | '' | 提示文字，对齐官方 message，与 title 等价 |
| `type` | string | 'default' | 类型：default / success / error / warning / info / loading |
| `position` | string | 'center' | 出现位置：center / top / bottom |
| `loading` | boolean | false | 为 true 时等同 type=loading，需自行 hideToast |
| `duration` | number | 2000 | 显示时长，毫秒。loading 类型不会自动关闭 |
| `overlay` | boolean | false | 是否显示透明遮罩 |
