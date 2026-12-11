# Empty 空状态

空状态占位。mode 支持 data / search / error / network / message / cart / favor / permission / order，也可自定义 icon 和 text。默认插槽可放按钮。

## 基本用法

```
<u-empty mode="search" text="这里演示空状态"></u-empty>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | string | '' | 文字内容 |
| `mode` | string | 'data' | 空状态类型：data / search / error / network / message / cart / favor / permission / order |
| `icon` | string | '' | 图标名称，对应 u-icon 的 name |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，可在文案下方放置按钮等操作 |
