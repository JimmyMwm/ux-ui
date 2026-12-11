# Loadmore 加载更多

列表底部状态。status 为 loadmore / loading / nomore。

## 基本用法

```
<u-loadmore :status="status" @loadmore="onLoadmore"></u-loadmore>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | string | 'loadmore' | 状态，如 loadmore / loading / nomore |
| `loadingText` | string | '正在加载...' | 加载中文案 |
| `loadmoreText` | string | '加载更多' | 加载更多文案 |
| `nomoreText` | string | '没有更多了' | 没有更多文案 |


### Events

| 事件 | 说明 |
| --- | --- |
| `loadmore` | 点击加载更多时触发 |
