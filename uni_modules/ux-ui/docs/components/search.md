# Search 搜索

搜索栏。可显示右侧操作按钮，回车或点击「搜索」触发 search。

## 基本用法

```
<u-search v-model="keyword" placeholder="搜索组件" @search="onSearch"></u-search>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | string | '' | 当前值，配合 v-model 使用 |
| `placeholder` | string | '请输入搜索内容' | 占位文字 |
| `showAction` | boolean | true | 是否显示右侧操作按钮 |
| `actionText` | string | '搜索' | 右侧操作按钮文字 |
| `disabled` | boolean | false | 是否禁用 |
| `clearable` | boolean | true | 是否显示清除按钮 |
| `bgColor` | string | '' | 背景色 |
| `shape` | string | 'round' | 形状 |
| `confirmType` | string | 'search' | 键盘完成按钮类型 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
| `search` | 点击搜索或键盘搜索时触发 |
| `custom` | 点击右侧操作按钮时触发 |
| `clear` | 点击清除时触发 |
| `focus` | 获得焦点时触发 |
| `blur` | 失去焦点时触发 |

## 实战示例

## 实战：搜索筛选

搜索商品页：页面头、搜索栏、筛选标签和结果列表，可按热销、新品或价格查看。适合商品列表、内容检索等场景。

```
<template>
  <view class="page">
    <u-search v-model="keyword" placeholder="搜索商品" @search="onSearch"></u-search>
    <view class="filters">
      <view class="filter-item" v-for="item in filters" :key="item.id">
        <u-tag :text="item.name" :type="item.id === filterId ? 'primary' : 'info'" :plain="item.id !== filterId" @click="onFilter(item.id)"></u-tag>
      </view>
    </view>
    <u-cell-group>
      <u-cell v-for="item in results" :key="item.id" :title="item.title" :value="item.price" :label="item.desc" :is-link="true" @click="onOpen(item.title)"></u-cell>
    </u-cell-group>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const keyword = ref('')
const filterId = ref('all')
const filters = [
  { id: 'all', name: '全部' },
  { id: 'hot', name: '热销' },
  { id: 'new', name: '新品' },
  { id: 'price', name: '价格' }
]
const results = [
  { id: '1', title: '无线耳机', price: '¥199', desc: '降噪 · 30 小时续航' },
  { id: '2', title: '机械键盘', price: '¥329', desc: '热插拔 · 三模' }
]
const onSearch = (v: string) => {
  showToast({ title: v !== '' ? v : '请输入关键词', type: 'info' })
}
const onFilter = (id: string) => { filterId.value = id }
const onOpen = (title: string) => { showToast({ title, type: 'info' }) }
</script>
```

筛选结果应结合自己的列表数据过滤。长列表请在页面里用官方 list-view，不要封装 list-item。

