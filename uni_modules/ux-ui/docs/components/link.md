# Link 链接

文字链接。站内路径（以 / 开头）走 navigateTo，外链会复制到剪贴板。

## 基本用法

```
<u-link text="打开说明" href="https://uniapp.dcloud.net.cn/"></u-link>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | string | '' | 文字内容 |
| `href` | string | '' | 链接地址 |
| `color` | string | '' | 颜色 |
| `underLine` | boolean | true | 是否显示下划线 |
| `lineColor` | string | '' | 线条颜色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
