# TimeLine 时间轴

时间轴。在 u-time-line 中放置多个 u-time-line-item。

## 基本用法

```
<u-time-line>
  <u-time-line-item title="已下单" time="10:00"></u-time-line-item>
  <u-time-line-item title="已发货" time="12:30"></u-time-line-item>
</u-time-line>
```

## u-time-line Props

### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


## u-time-line-item Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |
| `time` | string | '' | 倒计时毫秒数，或时间文案 |
| `color` | string | '' | 颜色 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
