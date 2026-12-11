# Slider 滑块

对官方 slider 的封装，用 v-model 绑定当前值。

## 基本用法

```
<u-slider v-model="percent" :show-value="true" :min="0" :max="100"></u-slider>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | number | 0 | 当前值，配合 v-model 使用 |
| `min` | number | 0 | 最小值 |
| `max` | number | 100 | 最大值，或徽标封顶数字 |
| `step` | number | 1 | 步进值 |
| `disabled` | boolean | false | 是否禁用 |
| `activeColor` | string | '' | 激活态颜色 |
| `inactiveColor` | string | '#e6e8eb' | 未激活态颜色 |
| `blockSize` | number | 20 | 滑块大小 |
| `showValue` | boolean | false | 是否在图上标注数值 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
| `changing` | 拖动过程中触发 |
