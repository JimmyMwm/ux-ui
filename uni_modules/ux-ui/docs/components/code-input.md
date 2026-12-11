# CodeInput 验证码输入

验证码格输入（清单中的 MessageInput）。v-model 为已输入字符串，输入满 maxlength 后触发 finish。

## 基本用法

```
<u-code-input v-model="code" :maxlength="4" @finish="onFinish"></u-code-input>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | string | '' | 当前值，配合 v-model 使用 |
| `maxlength` | number | 4 | 最大字符数 |
| `dot` | boolean | false | 是否用圆点隐藏已输入字符 |
| `disabled` | boolean | false | 是否禁用 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:modelValue` | 用于 v-model 同步值 |
| `change` | 值变化时触发 |
| `finish` | 完成时触发 |
| `focus` | 获得焦点时触发 |
