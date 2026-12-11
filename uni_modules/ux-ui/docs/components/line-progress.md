# LineProgress 线形进度

横向进度条，可显示百分比文字。

## 基本用法

```
<u-line-progress :percentage="45" :show-percent="true"></u-line-progress>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `percentage` | number | 0 | 进度百分比，0-100 |
| `height` | number | 16 | 高度 |
| `activeColor` | string | '' | 激活态颜色 |
| `inactiveColor` | string | '' | 未激活态颜色 |
| `showPercent` | boolean | true | 是否显示百分比 |
| `rounded` | boolean | true | 是否圆角 |
