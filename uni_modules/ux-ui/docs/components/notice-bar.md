# NoticeBar 通知栏

通知栏。默认使用对应主题的浅色底。text 可以是字符串或字符串数组（多条轮播）。mode 支持 closable / link。

## 基本用法

```
<u-notice-bar :text="['第一条通知', '第二条通知']" mode="closable"></u-notice-bar>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | [string,array] | '' | 文字内容 |
| `type` | string | 'warning' | 主题类型，如 primary / success / warning / error / info |
| `icon` | string | 'bell' | 图标名称，对应 u-icon 的 name |
| `mode` | string | '' | 模式 |
| `speed` | number | 80 | 多条文案轮播间隔相关 |
| `color` | string | '' | 颜色 |
| `bgColor` | string | '' | 背景色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
| `close` | 关闭时触发 |
