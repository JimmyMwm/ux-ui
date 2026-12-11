# IndexList 索引列表

带右侧字母的索引列表。可传 list: { index, data } 自动渲染，或自己使用 u-index-anchor / u-index-item。跳转依赖 scroll-into-view。

## 基本用法

```
<u-index-list :list="[{ index: 'A', data: [{ name: '阿里' }] }, { index: 'B', data: [{ name: '北京' }] }]" :height="400"></u-index-list>
```

## 说明

部分端对 scroll-into-view 支持不稳定，右侧字母跳转需真机确认。

## u-index-list Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `list` | array | () => [] | 数据列表 |
| `indexList` | array | () => [] | 右侧索引字母列表 |
| `height` | [number,string] | 520 | 高度 |


### Events

| 事件 | 说明 |
| --- | --- |
| `select` | 选中选项时触发 |
| `click` | 点击时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-index-anchor Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `index` | string | '' | index |


## u-index-item Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
