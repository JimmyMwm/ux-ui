# Switch 开关

开关。可用 activeValue / inactiveValue 自定义打开和关闭时的值。

## 基本用法

```
<u-switch v-model="on"></u-switch>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | boolean | false | 当前值，配合 v-model 使用 |
| `disabled` | boolean | false | 是否禁用 |
| `activeColor` | string | '' | 激活态颜色 |
| `inactiveColor` | string | '' | 未激活态颜色 |
| `size` | number | 62 | 尺寸 |
| `activeValue` | [boolean,string,number] | true | 打开时的值 |
| `inactiveValue` | [boolean,string,number] | false | 关闭时的值 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
