# Fab 悬浮按钮

默认停在右下角的悬浮按钮，可展开一组子按钮。bottom / right 会叠加底部安全区，需避开 tabbar。

## 基本用法

```
<u-fab :list="list" :bottom="140" @select="onSelect"></u-fab>

<script setup lang="ts">
const list = [
  { icon: 'edit', text: '编辑', name: 'edit' },
  { icon: 'share', text: '分享', name: 'share' }
]
const onSelect = (e: any) => {}
</script>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icon` | string | 'plus' | 图标名称，对应 u-icon 的 name |
| `type` | string | 'primary' | 主题类型，如 primary / success / warning / error / info |
| `position` | string | 'bottom-right' | 弹出位置，如 top / bottom / left / right / center |
| `list` | array | () => [] | 数据列表 |
| `bottom` | number | 140 | 距底部距离 |
| `right` | number | 24 | 距右侧距离 |
| `left` | number | 24 | 距左侧距离或左侧文字 |


### Events

| 事件 | 说明 |
| --- | --- |
| `trigger` | 点击主按钮时触发 |
| `select` | 选中选项时触发 |
