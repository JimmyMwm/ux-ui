# Line 线条

线条，可横向或纵向，支持发丝线。

## 基本用法

```
<u-line></u-line>
<u-line direction="col" length="80"></u-line>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | string | '' | 颜色 |
| `length` | [string,number] | '100%' | 线条长度 |
| `direction` | string | 'row' | 方向，row 或 column |
| `hairline` | boolean | true | 是否使用细边框 |
