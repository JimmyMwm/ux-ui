# Badge 徽标

徽标。可显示数字、封顶值或小红点，常与头像、图标叠放。

## 基本用法

```
<view style="position: relative; width: 80rpx; height: 80rpx;">
  <u-avatar text="A"></u-avatar>
  <u-badge :value="8" :absolute="true"></u-badge>
</view>
<u-badge :dot="true" :absolute="false"></u-badge>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | [string,number] | '' | 徽标内容 |
| `max` | number | 99 | 最大值，或徽标封顶数字 |
| `dot` | boolean | false | 是否显示为小红点 |
| `showZero` | boolean | false | 值为 0 时是否仍显示徽标 |
| `bgColor` | string | '' | 背景色 |
| `color` | string | '#ffffff' | 颜色 |
| `absolute` | boolean | false | 是否绝对定位到右上角 |
| `type` | string | 'error' | 主题类型，如 error / primary / success / warning / info |
