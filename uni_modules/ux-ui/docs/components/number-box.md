# NumberBox 步进器

数字步进器。可限制最小、最大值和步长。

## 基本用法

```
<u-number-box v-model="count" :min="1" :max="9" :step="1"></u-number-box>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | number | 0 | 当前值，配合 v-model 使用 |
| `min` | number | 0 | 最小值 |
| `max` | number | 99 | 最大值，或徽标封顶数字 |
| `step` | number | 1 | 步进值 |
| `disabled` | boolean | false | 是否禁用 |
| `disableInput` | boolean | false | 是否禁止输入框编辑 |
| `inputWidth` | number | 80 | 输入框宽度 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
| `blur` | 失去焦点时触发 |
