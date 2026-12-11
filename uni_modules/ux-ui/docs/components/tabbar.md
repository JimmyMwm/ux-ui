# Tabbar 底部导航

底部标签栏。用 v-model 绑定当前 name，子项为 u-tabbar-item。

## 基本用法

```
<u-tabbar v-model="tab" :fixed="true" :placeholder="true">
  <u-tabbar-item name="home" text="组件" icon="home"></u-tabbar-item>
  <u-tabbar-item name="charts" text="图表" icon="list"></u-tabbar-item>
  <u-tabbar-item name="me" text="我的" icon="user"></u-tabbar-item>
</u-tabbar>
```

## u-tabbar Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [string,number] | 0 | 当前选中项的 name，配合 v-model |
| `fixed` | boolean | true | 是否固定定位 |
| `placeholder` | boolean | true | fixed 时是否占位 |
| `safeAreaInsetBottom` | boolean | true | 是否预留底部安全区 |
| `border` | boolean | true | 是否显示边框 |
| `bgColor` | string | '' | 背景色 |
| `activeColor` | string | '' | 激活态颜色 |
| `inactiveColor` | string | '' | 未激活态颜色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-tabbar-item Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | [string,number] | '' | 标识名称 |
| `text` | string | '' | 文字内容 |
| `icon` | string | '' | 图标名称，对应 u-icon 的 name |
| `badge` | [string,number] | '' | 徽标内容 |
| `dot` | boolean | false | 是否显示圆点徽标，或键盘是否带小数点 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
