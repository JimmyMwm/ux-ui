# Loading 加载

加载指示器，支持转圈和点状，可附带文字。

## 基本用法

```
<u-loading :show="true" mode="spinner" text="加载中"></u-loading>
<u-loading :show="true" mode="dots" text="点状" :vertical="true"></u-loading>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | true | 是否显示 |
| `mode` | string | 'spinner' | spinner 或 dots |
| `size` | [string,number] | 40 | 尺寸 |
| `text` | string | '' | 文字内容 |
| `color` | string | '' | 颜色 |
| `vertical` | boolean | false | 是否纵向排列 |
