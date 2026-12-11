# Skeleton 骨架屏

骨架屏。loading 为 true 时显示占位条并带轻微呼吸动画，为 false 时显示默认插槽内容。

## 基本用法

```
<u-skeleton :loading="loading" :avatar="true" :rows="3"></u-skeleton>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `loading` | boolean | true | 是否显示加载状态 |
| `avatar` | boolean | false | 是否显示头像占位 |
| `rows` | number | 3 | 标题下的占位行数 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
