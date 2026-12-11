# Textarea 文本域

多行输入。可显示字数统计、自动增高或固定高度。字数到达上限时计数变红；校验失败时边框变为危险色。

## 基本用法

```
<u-textarea v-model="intro" placeholder="请填写简介" :maxlength="120" :count="true"></u-textarea>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | string | '' | 当前值，配合 v-model 使用 |
| `placeholder` | string | '请输入' | 占位文字 |
| `maxlength` | number | 140 | 最大字符数 |
| `count` | boolean | false | 是否显示字数统计 |
| `disabled` | boolean | false | 是否禁用 |
| `autoHeight` | boolean | false | 是否自动增高 |
| `height` | [string,number] | 160 | 高度 |
| `border` | boolean | true | 是否显示边框 |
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


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `field-class` | 内部输入控件的扩展样式类。用法：field-class="your-class"。 |
