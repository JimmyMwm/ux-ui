# Checkbox 复选框

复选框与复选框组。组的 v-model 是已选 name 组成的数组。

## 基本用法

```
<u-checkbox-group v-model="agree">
  <u-checkbox name="a" label="已阅读协议"></u-checkbox>
  <u-checkbox name="b" label="订阅通知"></u-checkbox>
</u-checkbox-group>
```

## u-checkbox-group Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | array | () => [] | 当前值，配合 v-model 使用 |
| `disabled` | boolean | false | 是否禁用 |
| `placement` | string | 'row' | 排列方向，row 或 column |
| `activeColor` | string | '' | 激活态颜色 |
| `shape` | string | 'square' | 形状 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-checkbox Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [boolean,string,number] | false | 当前值，配合 v-model 使用 |
| `name` | [string,number,boolean] | '' | 标识名称 |
| `label` | string | '' | 选项文字 |
| `disabled` | boolean | false | 是否禁用 |
| `shape` | string | '' | 形状 |
| `activeColor` | string | '' | 激活态颜色 |
| `labelDisabled` | boolean | false | 是否禁止点击文案切换 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
