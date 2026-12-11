# Collapse 折叠面板

折叠面板。accordion 为手风琴模式时，v-model 是当前 name；否则为 name 数组。

## 基本用法

```
<u-collapse v-model="open">
  <u-collapse-item title="标题一" name="1">
    <u-text text="内容一"></u-text>
  </u-collapse-item>
  <u-collapse-item title="标题二" name="2">
    <u-text text="内容二"></u-text>
  </u-collapse-item>
</u-collapse>
```

## u-collapse Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [string,number,array] | () => [] | 当前值，配合 v-model 使用 |
| `accordion` | boolean | false | 是否手风琴模式，同时只展开一项 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-collapse-item Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |
| `name` | [string,number] | '' | 标识名称 |
| `disabled` | boolean | false | 是否禁用 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
