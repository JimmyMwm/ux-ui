# Radio 单选框

单选框与单选框组。组的 v-model 是当前选中的 name。

## 基本用法

```
<u-radio-group v-model="gender">
  <u-radio name="male" label="男"></u-radio>
  <u-radio name="female" label="女"></u-radio>
</u-radio-group>
```

## u-radio-group Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [string,number,boolean] | '' | 当前值，配合 v-model 使用 |
| `disabled` | boolean | false | 是否禁用 |
| `placement` | string | 'row' | 排列方向，row 或 column |
| `activeColor` | string | '' | 激活态颜色 |
| `shape` | string | 'circle' | 形状 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-radio Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | [string,number,boolean] | '' | 标识名称 |
| `label` | string | '' | 选项文字 |
| `disabled` | boolean | false | 是否禁用 |
| `shape` | string | '' | 形状 |
| `activeColor` | string | '' | 激活态颜色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `change` | 值变化时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
