# Dropdown 下拉菜单

下拉菜单。在 u-dropdown 中放置多个 u-dropdown-item，点击展开选项列表。

## 基本用法

```
<u-dropdown>
  <u-dropdown-item name="sort" title="排序" v-model="sort" :options="[{ text: '默认', value: 'default' }, { text: '价格', value: 'price' }]"></u-dropdown-item>
</u-dropdown>
```

## u-dropdown Props

### Events

| 事件 | 说明 |
| --- | --- |
| `open` | 打开时触发 |
| `close` | 关闭时触发 |
| `select` | 选中选项时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-dropdown-item Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | string | '' | 标识名称 |
| `title` | string | '' | 标题 |
| `options` | array | () => [] | 选项列表 |
| `modelValue` | [string,number] | '' | 当前值，配合 v-model 使用 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
