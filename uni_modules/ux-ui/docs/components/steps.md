# Steps 步骤条

步骤条。list 提供 title / desc，current 表示当前步骤（从 0 起，已完成项小于等于 current）。可横向或纵向。

## 基本用法

```
<u-steps :list="[{ title: '下单' }, { title: '发货' }, { title: '签收' }]" :current="1"></u-steps>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `list` | array | () => [] | 数据列表 |
| `current` | number | 0 | 当前索引或当前步骤 |
| `direction` | string | 'row' | 方向，row 或 column |
| `activeColor` | string | '' | 激活态颜色 |
| `inactiveColor` | string | '' | 未激活态颜色 |
