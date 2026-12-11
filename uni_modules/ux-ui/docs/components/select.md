# Select 选择器

单行触发器，内部复用已有 u-picker，不要用它替换 picker 本身。适合表单里「点一行弹出选择」。

## 基本用法

```
<u-select v-model="fruit" :options="['苹果', '香蕉', '橙子']" title="选择水果" placeholder="请选择水果"></u-select>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [string,number,array] | '' | 当前值，配合 v-model 使用 |
| `options` | array | () => [] | 选项数组，或传给 u-picker 的 columns |
| `title` | string | '请选择' | 标题 |
| `placeholder` | string | '请选择' | 占位文字 |
| `disabled` | boolean | false | 是否禁用 |
| `error` | boolean | false | 是否显示校验错误底边；在 u-form-item 内校验失败时会自动生效 |
| `border` | boolean | true | 是否显示触发器底边。放在带分割线的 u-form-item 里时可设为 false |
| `align` | string | 'left' | 选项文字对齐，left 或 right |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `confirm` | 点击确定或键盘完成时触发 |
| `cancel` | 点击取消时触发 |
