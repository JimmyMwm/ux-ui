# Icon 图标

线型（outline）与实心（filled）图标组件。字形来自 [Tabler Icons](https://github.com/tabler/tabler-icons) v3.55.0，MIT License，子集化到 `static/ux-icons.ttf`。蒸汽模式用 `@font-face` + `<text>` 直显 Unicode。

- 线型、实心都跟随 `color`（CSS color / currentColor），未传时用主题文字色
- 名称以 `-fill` 结尾的是实心图标，可任意着色（如主色 `#4B54D9`、成功/警告/危险）
- `name` 使用映射表中的键；未命中时直接显示传入的字符。旧名称与常用别名均保留
- 每个内置图标会带上稳定 class：`u-icon-{name}`，例如 `u-icon-camera`、`u-icon-home-fill`。文档预览点击图标即可复制该 class

## 基本用法

```
<u-icon name="home" size="40"></u-icon>
<u-icon name="home-fill" size="40" color="#4B54D9"></u-icon>
<u-icon name="heart-fill" size="40" color="#AE1320"></u-icon>
<u-icon name="star-fill" size="40" color="#7C5500"></u-icon>
<u-icon name="cart-fill" size="40" color="#4B54D9"></u-icon>
```

## 复制 class

文档预览中点击任一图标，会把对应 class 复制到剪贴板，并提示「已复制 u-icon-xxx」。

```
<u-icon name="camera"></u-icon>  <!-- 根节点 class 含 u-icon-camera -->
<u-icon name="home-fill" color="#4B54D9"></u-icon>  <!-- u-icon-home-fill -->
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| name | 图标名，如 home / home-fill | string | '' |
| size | 尺寸，纯数字默认 rpx | string \| number | 32 |
| color | 颜色，线型/实心均生效 | string | '' |
| bold | 自定义字符时是否加粗；字体图标忽略 | boolean | false |

## 事件

| 事件 | 说明 |
| --- | --- |
| click | 点击时触发 |

完整名称见文档预览分组与搜索。
