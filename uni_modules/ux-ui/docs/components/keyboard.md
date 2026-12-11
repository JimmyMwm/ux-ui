# Keyboard 键盘

数字键盘，内部是底部 u-popup。监听 change / backspace / confirm 自行拼接输入值。

## 基本用法

```
<u-button text="打开数字键盘" @click="show = true"></u-button>
<u-keyboard v-model:show="show" :dot="true" @change="onKey" @backspace="onDel" @confirm="onOk"></u-keyboard>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `title` | string | '数字键盘' | 标题 |
| `tooltip` | boolean | true | 是否显示键盘顶部工具栏 |
| `cancelText` | string | '取消' | 取消按钮文字 |
| `confirmText` | string | '完成' | 确定按钮文字 |
| `dot` | boolean | false | 是否显示小数点按键 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `change` | 值变化时触发 |
| `backspace` | 点击删除键时触发 |
| `confirm` | 点击确定或键盘完成时触发 |
| `cancel` | 点击取消时触发 |
