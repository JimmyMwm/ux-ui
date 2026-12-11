# DatetimePicker 日期时间

日期时间选择。mode 支持 date / time / datetime / year-month，同样基于 picker-view + u-popup。

## 基本用法

```
<u-datetime-picker v-model:show="show" v-model="value" mode="date" title="选择日期" @confirm="onConfirm"></u-datetime-picker>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `modelValue` | [number,string] | '' | 当前值，配合 v-model 使用 |
| `mode` | string | 'date' | date / time / datetime / year-month |
| `minDate` | [number,string] | '' | 可选最小日期 |
| `maxDate` | [number,string] | '' | 可选最大日期 |
| `title` | string | '选择日期' | 标题 |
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
