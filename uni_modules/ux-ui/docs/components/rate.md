# Rate 评分

星级评分。支持半星、只读、自定义颜色，以及自定义选中 / 未选中图标。

## 基本用法

```
<u-rate v-model="score" :allow-half="true"></u-rate>
<u-rate v-model="score" active-icon="heart-fill" inactive-icon="heart" active-color="#AE1320"></u-rate>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | number | 0 | 当前值，配合 v-model 使用 |
| `count` | number | 5 | 星星总数，即最大可选数量 |
| `disabled` | boolean | false | 是否禁用 |
| `size` | number | 36 | 图标大小，单位 rpx |
| `activeColor` | string | '' | 选中颜色，默认警告色 |
| `inactiveColor` | string | '' | 未选中颜色 |
| `allowHalf` | boolean | false | 是否允许半星 |
| `readonly` | boolean | false | 是否只读 |
| `touchable` | boolean | true | 是否允许触摸滑动选择 |
| `activeIcon` | string | 'star-fill' | 选中图标名，同 u-icon / ICON_NAMES |
| `inactiveIcon` | string | 'star' | 未选中图标名，同 u-icon / ICON_NAMES |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
