# TopTips 顶部提示

顶部提示条。页面放置 <u-feedback> 或 <u-top-tips> 后调用 showTopTips / hideTopTips。type 支持 primary / success / warning / error / info。

## 基本用法

```
<u-feedback></u-feedback>

<script setup lang="ts">
import { showTopTips } from '@/uni_modules/ux-ui/index.ts'
showTopTips({ title: '这是顶部提示', type: 'primary', duration: 2000 })
</script>
```

## 说明

推荐用 u-feedback 作为宿主，不必单独再放 u-top-tips。组件本身无需传 props。

## showTopTips 参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 提示文字 |
| `type` | string | 'primary' | 背景类型：primary / success / warning / error / info |
| `duration` | number | 2000 | 显示时长，毫秒 |
