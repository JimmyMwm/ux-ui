# Row / Col 栅格

官方 12 分栏布局。u-row 提供 gutter（数字默认 px）与对齐，u-col 用 span / offset 分配宽度（1–12）。父子通过 provide/inject 传递间隔。

## 基本用法

```
<u-row :gutter="16">
  <u-col :span="6">
    <u-button text="左" type="primary" :block="true"></u-button>
  </u-col>
  <u-col :span="6">
    <u-button text="右" type="default" :block="true"></u-button>
  </u-col>
</u-row>
```

## u-row Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `gutter` | number | 0 | 列间距，单位 rpx |
| `justify` | string | 'start' | 主轴对齐方式 |
| `align` | string | 'stretch' | 对齐方式 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-col Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `span` | number | 24 | 栅格占据的列数，共 24 列 |
| `offset` | number | 0 | 栅格左侧间隔列数 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
