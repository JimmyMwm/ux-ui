# Tabs 选项卡

顶部选项卡，支持滚动与均分，底部有可滑动指示条。

## 基本用法

```
<u-tabs :list="['推荐', '热门', '关注']" v-model:current="current"></u-tabs>
```

## 滑动动画

`animation` 默认 `true`。指示条用 JS 插值从当前项滑到目标项；设为 `false` 则即时跳切。时长用 `duration`（默认 300ms）。

```
<u-tabs :list="list" v-model:current="current" :animation="true" :duration="300"></u-tabs>
```

动画不用 CSS `transition`（文档模拟器 `transform: scale` 下会冻结），与 Subsection 同套 JS 插值方案。下划线位置仍按官方算法：前序宽度之和 + (当前项宽 − 线宽) / 2，并做 scale 校正。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `list` | array | () => [] | 选项列表 |
| `current` | number / string | 0 | 当前索引 |
| `scrollable` | boolean | true | 是否可横向滚动；false 为均分 |
| `animation` | boolean | true | 指示条是否滑动动画 |
| `duration` | number / string | 300 | 动画时长，单位 ms |
| `lineWidth` | number / string | 20 | 指示条宽度（px） |
| `lineHeight` | number / string | 3 | 指示条高度（px） |
| `activeColor` | string | '' | 激活文字颜色 |
| `inactiveColor` | string | '' | 未激活文字颜色 |
| `lineColor` | string | '' | 指示条颜色 |
| `bgColor` | string | '' | 背景色 |
| `keyName` | string | name | 对象项读取的键名 |

## Events

| 事件 | 说明 |
| --- | --- |
| `update:current` | v-model:current |
| `change` | 切换时触发 |
| `click` | 点击项 |
| `longPress` | 长按项 |
