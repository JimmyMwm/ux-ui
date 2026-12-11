# SwipeAction 滑动操作

左滑露出操作按钮。options 提供按钮文案和颜色。

## 基本用法

```
<u-swipe-action :options="[{ text: '删除', name: 'delete', style: { backgroundColor: '#dc3d3d' } }]" @click="onClick">
  <view><u-text text="向左滑动显示删除"></u-text></view>
</u-swipe-action>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | array | () => [] | 选项列表 |
| `disabled` | boolean | false | 是否禁用 |
| `threshold` | number | 40 | 显示阈值或滑动阈值 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
| `open` | 打开时触发 |
| `close` | 关闭时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
