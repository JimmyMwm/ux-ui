# RegionPicker 省市区

省市区选择，内置中国行政区划数据（china-area-data@5.0.1）。level 为 1-3 级。

## 基本用法

```
<u-region-picker v-model:show="show" v-model="codes" :level="3" title="选择省市区" @confirm="onConfirm"></u-region-picker>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `modelValue` | [array,object] | () => [] | 当前值，配合 v-model 使用 |
| `level` | number | 3 | 省市区层级，1-3 |
| `title` | string | '选择地区' | 标题 |
| `confirmText` | string | '确定' | 确定按钮文字 |
| `cancelText` | string | '取消' | 取消按钮文字 |
| `loading` | boolean | false | 是否显示加载状态 |
| `closeOnClickOverlay` | boolean | true | 点击遮罩是否关闭 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `update:modelValue` | 用于 v-model 同步值 |
| `confirm` | 点击确定或键盘完成时触发 |
| `cancel` | 点击取消时触发 |
| `change` | 值变化时触发 |
| `close` | 关闭时触发 |
