# CountDown 倒计时

倒计时。time 为毫秒，默认格式 HH:mm:ss，可自动开始，并暴露 start / pause / reset。

## 基本用法

```
<u-count-down :time="300000" format="HH:mm:ss" :auto-start="true"></u-count-down>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `time` | number | 0 | 剩余毫秒数 |
| `format` | string | 'HH:mm:ss' | 展示格式 |
| `autoStart` | boolean | true | 是否自动开始 |
| `color` | string | '' | 颜色 |
| `size` | number | 28 | 尺寸 |


### Events

| 事件 | 说明 |
| --- | --- |
| `change` | 值变化时触发 |
| `finish` | 完成时触发 |
