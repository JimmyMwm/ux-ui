# Input 输入框

单行输入。支持清除、密码、禁用、校验错误和边框风格，使用 v-model 绑定。

## 基本用法

```
<u-input v-model="value" placeholder="请输入姓名" :clearable="true"></u-input>
<u-input v-model="password" placeholder="请输入密码" :password="true" :clearable="true"></u-input>

<script setup lang="ts">
const value = ref('')
const password = ref('')
</script>
```

## 说明

放在 u-form-item 内时，校验失败会自动把边框变成危险色，也可手动传 error。完整登录、资料等页面片段见 Form 表单文档中的实战示例。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [string,number] | '' | 当前值，配合 v-model 使用 |
| `placeholder` | string | '请输入' | 占位文字 |
| `password` | boolean | false | 是否为密码输入 |
| `clearable` | boolean | false | 是否显示清除按钮 |
| `disabled` | boolean | false | 是否禁用 |
| `type` | string | 'text' | 原生输入类型，如 text / number / digit / idcard / tel，与官方 input 一致 |
| `maxlength` | number | 140 | 最大字符数 |
| `border` | [boolean,string] | 'surround' | 边框风格，surround 包围或 boolean |
| `confirmType` | string | 'done' | 键盘完成按钮类型 |
| `color` | string | '' | 颜色 |
| `error` | boolean | false | 是否显示校验错误边框；在 u-form-item 内校验失败时会自动生效 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `input` | 输入时触发 |
| `change` | 值变化时触发 |
| `focus` | 获得焦点时触发 |
| `blur` | 失去焦点时触发 |
| `confirm` | 点击确定或键盘完成时触发 |
| `clear` | 点击清除时触发 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `field-class` | 内部输入控件的扩展样式类。用法：field-class="your-class"。 |
