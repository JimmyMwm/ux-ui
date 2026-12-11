# Picker 选择器

通用选择器。底部弹层内使用 picker-view（蒸汽模式已移除原生 picker）。支持多列和联动列。

## 基本用法

```
<u-button text="打开选择器" @click="show = true"></u-button>
<u-picker v-model:show="show" v-model="value" :columns="columns" title="选择时段" @confirm="onConfirm"></u-picker>

<script setup lang="ts">
const show = ref(false)
const value = ref<any[]>([])
const columns = [
  ['周一', '周二', '周三'],
  ['上午', '下午', '晚上']
]
</script>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `modelValue` | array | () => [] | 当前值，配合 v-model 使用 |
| `columns` | array | () => [] | 选择器列数据或表格列配置 |
| `title` | string | '' | 标题 |
| `confirmText` | string | '确定' | 确定按钮文字 |
| `cancelText` | string | '取消' | 取消按钮文字 |
| `loading` | boolean | false | 是否显示加载状态 |
| `cascade` | boolean | false | 是否作为联动列 |
| `keyName` | string | 'text' | 选项文本字段名 |
| `valueName` | string | 'value' | 选项值字段名 |
| `defaultIndex` | array | () => [] | 默认选中的列索引 |
| `closeOnClickOverlay` | boolean | true | 点击遮罩是否关闭 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `update:modelValue` | 用于 v-model 同步值 |
| `confirm` | 点击确定或键盘完成时触发 |
| `cancel` | 点击取消时触发 |
| `change` | 值变化时触发 |
| `close` | 关闭时触发 |
