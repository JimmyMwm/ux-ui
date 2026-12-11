# Sticky 吸顶

吸顶容器，使用 position: sticky。

## 基本用法

```
<u-sticky :offset-top="0">
  <u-text text="吸顶标题"></u-text>
</u-sticky>
```

## 说明

写在 scroll-view 内或目标端不支持 sticky 时可能无效。请在页面滚动容器中验证。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `offsetTop` | [number,string] | 0 | 吸顶时距顶部的距离 |
| `zIndex` | number | 99 | 层级 |
| `bgColor` | string | '' | 背景色 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
