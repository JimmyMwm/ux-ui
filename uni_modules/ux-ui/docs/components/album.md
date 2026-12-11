# Album 相册

用于展示一组图片，超出数量时最后一张显示剩余张数。点击可调用系统预览。在蒸汽模式下独立实现。

## 基本用法

```
<u-album :urls="urls" :max-count="9"></u-album>
```

## 说明

urls 可以是字符串数组，或带 url / src 字段的对象数组。蒸汽模式没有 Teleport，预览走 uni.previewImage。
