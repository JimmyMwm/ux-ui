# Pagination 分页

简易分页，显示上一页 / 当前页 / 下一页。

## 基本用法

```
<u-pagination v-model:current="page" :total="48" :page-size="10" @change="onChange"></u-pagination>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `current` | number | 1 | 当前索引或当前步骤 |
| `total` | number | 0 | 总条数 |
| `pageSize` | number | 10 | 每页条数 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:current` | 用于 v-model:current 同步当前项 |
| `change` | 值变化时触发 |
