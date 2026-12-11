# 长列表 list-view（用法指南）

蒸汽模式下 list-view 的复用有硬性限制：list-item 必须和 list-view 写在同一个 uvue 文件里，且只有第一组带 :key 的 v-for 才会被复用。因此 ux-ui 不会提供「包装 list-item 的列表组件」，否则会失去复用、内存和滚动性能。请在页面里直接使用内置 list-view。

## 基本用法

```
<list-view class="list">
  <list-item v-for="item in list" :key="item.id">
    <u-cell :title="item.title" :value="item.value" :is-link="true"></u-cell>
  </list-item>
</list-view>

<script setup lang="ts">
const list = ref([
  { id: '1', title: '标题一', value: '详情' },
  { id: '2', title: '标题二', value: '详情' }
])
</script>
```

## 说明

不要把 list-item 封装进 ux-ui 或自己的子组件后再放到 list-view 下。下拉刷新请使用页面或 scroll-view / list-view 所在端支持的 refresher 能力，本库暂不单独封装。u-sticky、u-waterfall 也不是官方 sticky-header / waterflow 的完整替代，复杂列表优先用官方组件。
