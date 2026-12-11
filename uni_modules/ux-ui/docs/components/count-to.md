# CountTo 数字滚动

数字滚动到目标值，可设置起始值、时长和小数位。

## 基本用法

```
<u-count-to :start-val="0" :end-val="1280" :duration="1200"></u-count-to>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `startVal` | number | 0 | 起始数字 |
| `endVal` | number | 0 | 结束数字 |
| `duration` | number | 1500 | 动画或间隔时长（毫秒） |
| `decimals` | number | 0 | 小数位数 |
| `color` | string | '' | 颜色 |
| `size` | number | 40 | 尺寸 |
| `bold` | boolean | true | 是否加粗 |
| `autoplay` | boolean | true | 是否自动播放或自动开始 |


### Events

| 事件 | 说明 |
| --- | --- |
| `end` | 结束时触发 |
