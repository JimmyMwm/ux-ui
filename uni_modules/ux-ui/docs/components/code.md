# Code 验证码按钮

获取验证码倒计时按钮。点击即开始倒计时；也可调用 start() / reset()。changeText 中的 X 会被替换为剩余秒数。

## 基本用法

```
<u-code :seconds="60" start-text="获取验证码" change-text="X秒重新获取"></u-code>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `seconds` | number | 60 | 倒计时秒数 |
| `startText` | string | '获取验证码' | 开始前按钮文字 |
| `changeText` | string | 'X秒重新获取' | 倒计时中文字，可用 X 表示剩余秒数 |
| `endText` | string | '重新获取' | 结束后按钮文字 |
| `disabled` | boolean | false | 是否禁用 |
| `autoStart` | boolean | true | 点击后是否立即开始倒计时。登录发码前先校验时，可设为 false，校验通过后再调用 start() |
| `bgColor` | string | '' | 按钮背景色。传入后会变成圆角色块按钮，适合表单里的「获取验证码」 |
| `color` | string | '' | 按钮文字颜色，不传则使用主题主色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `start` | 开始时触发 |
| `end` | 结束时触发 |
| `change` | 值变化时触发 |
