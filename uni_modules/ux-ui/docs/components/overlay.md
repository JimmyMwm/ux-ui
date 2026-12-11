# Overlay 遮罩

全屏遮罩。z-index 规则与弹层一致：遮罩本身为 0（相对根节点）。可单独使用。

## 基本用法

```
<u-overlay v-model:show="show" @click="show = false"></u-overlay>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示遮罩 |
| `zIndex` | number | 10070 | 层级 |
| `opacity` | number | 0.55 | 遮罩透明度 |
| `duration` | number | 200 | 动画或间隔时长（毫秒） |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
| `update:show` | 用于 v-model:show 同步显隐 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
