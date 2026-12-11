# BackTop 返回顶部

返回顶部按钮。需传入页面 scrollTop，并在 click 里把滚动容器滚回顶部。

## 基本用法

```
<scroll-view scroll-y :scroll-top="scrollTop" @scroll="onScroll">
  <!-- 内容 -->
</scroll-view>
<u-back-top :scroll-top="pageScroll" :threshold="200" @click="backToTop"></u-back-top>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `scrollTop` | number | 0 | 页面滚动距离，用于控制返回顶部显示 |
| `threshold` | number | 200 | 显示阈值或滑动阈值 |
| `bottom` | number | 240 | 距底部距离 |
| `right` | number | 24 | 距右侧距离 |
| `text` | string | '' | 文字内容 |
| `icon` | string | 'top' | 图标名称，对应 u-icon 的 name |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
