# Transition 动画

轻量显隐过渡。目前实现 show + fade。若某端 view 的 CSS transition 无效，则只有显隐没有动画。

## 基本用法

```
<u-transition :show="visible" mode="fade" :duration="250">
  <u-text text="淡入内容"></u-text>
</u-transition>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `mode` | string | 'fade' | 目前支持 fade |
| `duration` | number | 250 | 动画或间隔时长（毫秒） |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |
