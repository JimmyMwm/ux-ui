# Gap 间隔

空白间隔。默认占满一行高度；传入 width 后可作为行内间距（1.4.0 小幅兼容）。

## 基本用法

```
<u-gap height="16"></u-gap>
<view style="flex-direction: row;">
  <u-text text="左"></u-text>
  <u-gap :width="16" :height="16"></u-gap>
  <u-text text="右"></u-text>
</view>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `height` | [string,number] | 20 | 高度，数字按 rpx |
| `width` | [string,number] | '' | 宽度；不传则默认 100% |
| `bgColor` | string | 'transparent' | 背景色 |
