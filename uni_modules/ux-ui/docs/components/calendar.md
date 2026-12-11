# Calendar 日历

月历。支持单日和区间选择。

## 基本用法

```
<u-calendar v-model:show="show" v-model="value" mode="single" title="选择日期" @confirm="onConfirm"></u-calendar>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `modelValue` | [number,string,array] | '' | 当前值，配合 v-model 使用 |
| `mode` | string | 'single' | single 单日或 range 区间 |
| `minDate` | [number,string] | '' | 可选最小日期 |
| `maxDate` | [number,string] | '' | 可选最大日期 |
| `title` | string | '选择日期' | 标题 |
| `confirmText` | string | '确定' | 确定按钮文字 |
| `cancelText` | string | '取消' | 取消按钮文字 |
| `weekStart` | number | 1 | 一周起始，0 为周日，1 为周一 |
| `closeOnClickOverlay` | boolean | true | 点击遮罩是否关闭 |
| `color` | string | '' | 颜色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `update:modelValue` | 用于 v-model 同步值 |
| `confirm` | 点击确定或键盘完成时触发 |
| `cancel` | 点击取消时触发 |
| `close` | 关闭时触发 |
