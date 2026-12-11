# CircleProgress 环形进度

独立的环形进度。用 Canvas 从 12 点顺时针绘制，不依赖 conic-gradient，也不要求改用 u-charts。

## 基本用法

```
<u-circle-progress :percentage="70" :width="160"></u-circle-progress>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `percentage` | number | 0 | 进度百分比，0-100 |
| `width` | number | 160 | 宽度 |
| `strokeWidth` | number | 16 | 圆环线宽 |
| `activeColor` | string | '' | 激活态颜色 |
| `inactiveColor` | string | '#e6e8eb' | 未激活态颜色 |
