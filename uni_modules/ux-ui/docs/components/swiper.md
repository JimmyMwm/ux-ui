# Swiper 轮播

对官方 swiper 的封装。list 可以是图片地址字符串，或 { image, title } 对象。

## 基本用法

```
<u-swiper :list="[{ image: '/static/logo.png', title: '轮播 1' }]" height="280" :autoplay="false"></u-swiper>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `list` | array | () => [] | 数据列表 |
| `height` | [number,string] | 300 | 轮播高度，数字按 rpx |
| `autoplay` | boolean | true | 是否自动播放或自动开始 |
| `circular` | boolean | true | 是否衔接滑动 |
| `interval` | number | 3000 | 自动播放间隔（毫秒） |
| `duration` | number | 500 | 动画或间隔时长（毫秒） |
| `indicator` | boolean | true | 是否显示指示点 |
| `indicatorColor` | string | 'rgba(255,255,255,0.5)' | 指示点颜色 |
| `indicatorActiveColor` | string | '#ffffff' | 当前指示点颜色 |
| `current` | number | 0 | 当前索引或当前步骤 |
| `imgMode` | string | 'aspectFill' | 图片裁剪模式 |
| `keyName` | string | 'image' | 选项文本字段名 |
| `titleName` | string | 'title' | titleName |


### Events

| 事件 | 说明 |
| --- | --- |
| `change` | 值变化时触发 |
| `click` | 点击时触发 |
| `update:current` | 用于 v-model:current 同步当前项 |
