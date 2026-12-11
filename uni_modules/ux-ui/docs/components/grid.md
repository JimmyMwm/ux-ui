# Grid 宫格

宫格布局。u-grid 设置列数，u-grid-item 为格子。

## 基本用法

```
<u-grid :col="4">
  <u-grid-item name="home">
    <u-icon name="home" size="36"></u-icon>
    <u-text text="首页" size="22"></u-text>
  </u-grid-item>
</u-grid>
```

## u-grid Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `col` | number | 3 | 每行列数 |
| `border` | boolean | true | 是否显示边框 |
| `gap` | number | 0 | gap |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-grid-item Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | [string,number] | '' | 标识名称 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
