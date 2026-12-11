# Modal 对话框

模态对话框。提供标题、内容和确定/取消，支持异步关闭、点击遮罩关闭和底部实心确定按钮。

## 基本用法

```
<u-modal v-model:show="show" title="确认提交" content="确定要提交吗？" :show-cancel-button="true" @confirm="onOk"></u-modal>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `title` | string | '提示' | 标题 |
| `content` | string | '' | 内容文案 |
| `showCancelButton` | boolean | true | 是否显示取消按钮，默认 true |
| `showConfirmButton` | boolean | true | 是否显示确定按钮 |
| `confirmText` | string | '确定' | 确定按钮文字 |
| `cancelText` | string | '取消' | 取消按钮文字 |
| `confirmColor` | string | '' | 确定文字颜色，默认主题主色 |
| `cancelColor` | string | '' | 取消文字颜色，默认次要文字色 #606266 |
| `closeOnClickOverlay` | boolean | false | 点击遮罩是否关闭 |
| `asyncClose` | boolean | false | 点击确定后不自动关闭，按钮进入加载态，需自行把 show 设为 false |
| `buttonReverse` | boolean | false | 是否对调取消和确定的位置 |
| `confirmButtonShape` | string | '' | 确定按钮形状，circle 或 square。设置后隐藏取消按钮，改为底部实心按钮 |
| `width` | [string,number] | '' | 对话框宽度，默认 80%。可传 650rpx 等，数字按 rpx |
| `zIndex` | number | 10080 | 层级 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `confirm` | 点击确定或键盘完成时触发 |
| `cancel` | 点击取消时触发 |
| `close` | 关闭时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `content-class` | 内部内容容器的扩展样式类。用法：content-class="your-class"。 |
