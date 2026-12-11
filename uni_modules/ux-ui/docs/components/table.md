# Table 表格

表格。支持列配置、边框、对齐、横向滚动；设置高度后表头不随表体竖向滚动。

## 基本用法

```
<u-table :columns="columns" :data="data" @row-click="onRow"></u-table>

<script setup lang="ts">
const columns = [
  { title: '订单号', key: 'id', width: 180 },
  { title: '金额', key: 'amount', width: 140, align: 'right' }
]
const data = [{ id: 'A001', amount: '128.00' }]
</script>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns` | array | () => [] | 选择器列数据或表格列配置 |
| `data` | array | () => [] | 表格行数据或图表数据 |
| `border` | boolean | true | 是否显示边框 |
| `stripe` | boolean | true | 是否斑马纹 |
| `height` | [string,number] | '' | 高度 |
| `maxHeight` | [string,number] | '' | 最大高度 |
| `emptyText` | string | '暂无数据' | 空数据文案 |
| `rowKey` | string | '' | 行数据的键名 |
| `headerBgColor` | string | '' | 表头背景色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `rowClick` | 点击行时触发 |
| `cellClick` | 点击单元格时触发 |
