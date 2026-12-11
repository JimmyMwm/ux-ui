# Text 文本

文本组件。可设置类型色、字号、粗细、对齐和行数裁切。所有可见文字仍渲染在内部的 text 节点上，符合蒸汽模式约束。

## 基本用法

```
<u-text text="主标题" :bold="true" size="32"></u-text>
<u-text text="辅助说明文字" type="info" size="24" :lines="1"></u-text>
```

## 说明

lines 裁切依赖端上的多行省略能力，个别端可能只表现为普通换行。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | string | '' | 文字内容 |
| `type` | string | '' | 主题类型，如 primary / success / warning / error / info |
| `size` | [string,number] | 28 | 尺寸 |
| `color` | string | '' | 颜色 |
| `bold` | boolean | false | 是否加粗 |
| `align` | string | 'left' | 对齐方式 |
| `decoration` | string | 'none' | 文字装饰，如 underline |
| `lines` | number | 0 | 最大行数，超出裁切；0 为不限制 |
| `lineHeight` | [string,number] | '' | 行高 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `text-class` | 内部文字节点的扩展样式类。用法：text-class="your-class"，并在页面样式中定义该类。 |
