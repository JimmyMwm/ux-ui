# Image 图片

对官方 image 的封装。支持宽高、圆角、裁剪模式、懒加载；加载失败时显示占位。清单中的 LazyLoad 已并进本组件的 lazyLoad。

## 基本用法

```
<u-image src="/static/logo.png" width="200" height="200" :radius="12" :lazy-load="true" error-text="加载失败"></u-image>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | string | '' | 图片地址 |
| `mode` | string | 'aspectFill' | 图片裁剪模式，同官方 image |
| `width` | [string,number] | 200 | 宽度 |
| `height` | [string,number] | 200 | 高度 |
| `radius` | [string,number] | 0 | 圆角 |
| `lazyLoad` | boolean | true | 是否懒加载 |
| `errorText` | string | '' | 加载失败时的占位文字 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
| `error` | 加载失败时触发 |
| `load` | 加载成功时触发 |
