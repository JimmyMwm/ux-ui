# Popup 弹出层

基础弹出层。position 或 mode 控制方向（top / bottom / left / right / center），mode="full" 可全屏。可开启 closeable 关闭图标。遮罩 z-index 为 0，内容为 1。

## 基本用法

```
<u-popup v-model:show="show" position="bottom" :round="true">
  <view>
    <u-text text="底部弹层内容"></u-text>
    <u-button text="关闭" @click="show = false"></u-button>
  </view>
</u-popup>
```

## 说明

文档页右侧预览里，弹层会尽量裁切在手机框内（依赖父级 transform 成为 fixed 的包含块）。若某端仍按视口固定，弹层可能盖到文档区。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `position` | string | 'bottom' | 弹出位置，top / bottom / left / right / center |
| `mode` | string | '' | 可与 position 二选一；full / fullscreen 为全屏 |
| `overlay` | boolean | true | 是否显示遮罩 |
| `round` | [boolean,number,string] | true | 是否圆角，或圆角大小 |
| `closeOnClickOverlay` | boolean | true | 点击遮罩是否关闭 |
| `safeAreaInsetBottom` | boolean | true | 是否预留底部安全区 |
| `zIndex` | number | 10075 | 层级 |
| `bgColor` | string | '' | 背景色 |
| `closeable` | boolean | false | 是否显示关闭图标 |
| `closeIconPos` | string | 'top-right' | 关闭图标位置：top-right / top-left / bottom-left / bottom-right |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `open` | 打开时触发 |
| `close` | 关闭时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `content-class` | 内部内容容器的扩展样式类。用法：content-class="your-class"。 |
