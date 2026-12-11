# ReadMore 展开阅读

长文本展开与收起。可用 text 或默认插槽，showHeight 为收起高度（rpx）。

## 基本用法

```
<u-read-more text="很长的一段说明文字……" :show-height="80"></u-read-more>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | string | '' | 文字内容 |
| `showHeight` | number | 120 | 收起时的内容高度，单位 rpx |
| `openText` | string | '展开阅读全文' | 展开按钮文字 |
| `closeText` | string | '收起' | 收起按钮文字 |


### Events

| 事件 | 说明 |
| --- | --- |
| `open` | 打开时触发 |
| `close` | 关闭时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
