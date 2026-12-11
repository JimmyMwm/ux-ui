# Field 字段

左侧 label、右侧输入的轻量字段，带必填星号和清除。不替代 u-form / u-form-item，可单独用于简单行内填写。

## 基本用法

```
<u-field v-model="name" label="昵称" placeholder="请输入昵称" :required="true" :clearable="true"></u-field>
```

## 说明

获得焦点或校验失败时底边会变色。需要完整表单校验请用 u-form / u-form-item，可参考 Form 表单文档中的实战示例。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | [string,number] | '' | 当前值，配合 v-model 使用 |
| `label` | string | '' | 左侧标签文字 |
| `placeholder` | string | '请输入' | 占位文字 |
| `required` | boolean | false | 是否必填，显示红色星号 |
| `clearable` | boolean | true | 是否显示清除按钮 |
| `disabled` | boolean | false | 是否禁用 |
| `password` | boolean | false | 是否为密码输入 |
| `type` | string | 'text' | 输入类型，同官方 input |
| `maxlength` | number | 140 | 最大字符数 |
| `border` | boolean | true | 是否显示边框 |
| `labelWidth` | number | 160 | 标签宽度 |
| `error` | boolean | false | 是否显示校验错误底边；在 u-form-item 内校验失败时会自动生效 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
| `focus` | 获得焦点时触发 |
| `blur` | 失去焦点时触发 |
| `confirm` | 点击确定或键盘完成时触发 |
| `clear` | 点击清除时触发 |
