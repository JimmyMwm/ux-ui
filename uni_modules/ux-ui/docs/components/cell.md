# Cell 单元格

列表单元格与分组。可显示标题、值、说明和右侧箭头。

## 基本用法

```
<u-cell-group title="常用入口">
  <u-cell title="个人资料" value="已完善" :is-link="true" @click="onClick"></u-cell>
  <u-cell title="账号安全" label="建议开启两步验证" :is-link="true"></u-cell>
</u-cell-group>
```

## u-cell Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |
| `value` | [string,number] | '' | 右侧内容 |
| `label` | string | '' | 标题下方的说明文字 |
| `icon` | string | '' | 图标名称，对应 u-icon 的 name |
| `isLink` | boolean | false | 是否显示右侧箭头 |
| `clickable` | boolean | false | 是否可点击 |
| `border` | boolean | true | 是否显示边框 |
| `required` | boolean | false | 是否必填，显示红色星号 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `right` | 右侧内容 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `value-class` | 内部右侧数值文字的扩展样式类。用法：value-class="your-class"。 |
| `right-class` | 内部右侧区域的扩展样式类。用法：right-class="your-class"。 |


## u-cell-group Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |
| `border` | boolean | true | 是否显示边框 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |

## 实战示例

## 实战：设置页

设置页：页面头、账号卡片，再用单元格分组放置资料入口、通知开关和通用选项。右侧插槽可放 u-switch。

```
<template>
  <view class="page">
    <u-cell-group title="账号">
      <u-cell title="个人资料" value="已完善" :is-link="true" @click="onOpen('个人资料')"></u-cell>
      <u-cell title="账号安全" label="建议开启两步验证" :is-link="true" @click="onOpen('账号安全')"></u-cell>
    </u-cell-group>
    <u-cell-group title="通知">
      <u-cell title="消息通知">
        <template #right>
          <u-switch v-model="notifyOn"></u-switch>
        </template>
      </u-cell>
      <u-cell title="声音与振动">
        <template #right>
          <u-switch v-model="soundOn"></u-switch>
        </template>
      </u-cell>
    </u-cell-group>
    <u-cell-group title="其他">
      <u-cell title="清除缓存" value="12.4 MB" :is-link="true" @click="onClear"></u-cell>
      <u-cell title="关于" value="ux-ui 1.6.0" :is-link="true"></u-cell>
    </u-cell-group>
    <u-feedback></u-feedback>
  </view>
</template>

<script setup lang="ts">
import { showToast } from '@/uni_modules/ux-ui/index.ts'
const notifyOn = ref(true)
const soundOn = ref(false)
const onOpen = (name: string) => { showToast({ title: name, type: 'info' }) }
const onClear = () => { showToast({ title: '缓存已清除', type: 'success' }) }
</script>
```

开关放在单元格的 right 插槽里。若某个端不识别 #right，可改成 <view slot="right">...</view>。

