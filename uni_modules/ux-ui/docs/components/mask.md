# Mask 遮罩

u-overlay 的薄封装，API 接近，可按习惯选用其中一个。

## 基本用法

```
<u-mask v-model:show="show" @click="show = false"></u-mask>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `zIndex` | number | 10070 | 层级 |
| `opacity` | number | 0.55 | 遮罩透明度 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
| `update:show` | 用于 v-model:show 同步显隐 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
