# Waterfall 瀑布流

真正的两列瀑布流：每次把新数据放进**当前更矮**的一列，而不是按奇偶下标硬拆。用法包含 `v-model`、`add-time`、`id-key`、`clear` / `remove`，以及 left / right 作用域插槽，并带开箱即用的默认卡片 UI。

## 基本用法

```
<u-waterfall v-model="flowList" :add-time="80" id-key="id">
</u-waterfall>

<script setup lang="ts">
const flowList = ref([
  { id: '1', title: '春山浅黛', desc: '说明', image: '/static/ux-ui/waterfall-1.png' },
  { id: '2', title: '夜雨寄北', desc: '说明', image: '/static/ux-ui/waterfall-2.png' }
])
</script>
```

不写插槽时，组件会按 `image` / `title` / `desc`（可用 `srcKey` 等改字段名）渲染默认卡片。右侧预览可追加、移除、清空，能看到左右列高度错落。

## 自定义左右列（官方插槽）

```
<u-waterfall v-model="flowList" id-key="id">
  <template v-slot:left="{ leftList }">
    <view v-for="item in leftList" :key="item.id">...</view>
  </template>
  <template v-slot:right="{ rightList }">
    <view v-for="item in rightList" :key="item.id">...</view>
  </template>
</u-waterfall>
```

## 移除 / 清空

通过 ref 调用：

- `remove(id)`：按 `idKey` 指定的唯一值移除
- `clear()`：清空两列，并同步清空 v-model

## 兼容

仍可用 `:list="arr"` 单向传入（不改父数组）。推荐新代码用 `v-model`。

文档手机预览里的 `phone-inner` 有 `transform: scale`，测高用的是两列相对高度，缩放不影响「谁更矮」的判断。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` / `v-model` | array | [] | 瀑布流数据（推荐） |
| `list` | array | [] | 兼容：单向列表 |
| `addTime` | number \| string | 200 | 单条入队间隔（ms） |
| `idKey` | string | id | 唯一键名，供 remove 使用 |
| `srcKey` | string | image | 默认卡片图片字段 |
| `titleKey` | string | title | 默认卡片标题字段 |
| `descKey` | string | desc | 默认卡片描述字段 |
| `gap` | number \| string | 8 | 列内间距（rpx，下边距为 2×gap） |
| `borderRadius` | number \| string | 8 | 默认卡片圆角（rpx） |

## Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击默认卡片，回调 `{ item, index }` |
| `update:modelValue` | v-model 同步 |

## Methods（ref）

| 方法 | 说明 |
| --- | --- |
| `clear` | 清空 |
| `remove(id)` | 按唯一值移除 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| `left` | 左列，作用域参数 `leftList` |
| `right` | 右列，作用域参数 `rightList` |
