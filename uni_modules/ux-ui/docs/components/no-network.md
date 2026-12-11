# NoNetwork 无网络

无网络提示。auto 为 true 时监听网络状态；也可传入 show 强制展示。

## 基本用法

```
<u-no-network :auto="false" :show="true" @retry="onRetry"></u-no-network>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `tips` | string | '网络连接不可用' | 提示文案 |
| `auto` | boolean | true | 是否自动根据网络状态显示 |


### Events

| 事件 | 说明 |
| --- | --- |
| `retry` | 点击重新加载时触发 |
| `change` | 值变化时触发 |
