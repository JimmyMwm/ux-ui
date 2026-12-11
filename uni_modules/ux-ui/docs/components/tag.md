# Tag 标签

标签。支持主题类型、镂空、尺寸和可关闭。

## 基本用法

```
<u-tag text="组件库" type="primary"></u-tag>
<u-tag text="蒸汽模式" type="success" :plain="true" :closable="true" @close="onClose"></u-tag>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | string | '' | 文字内容 |
| `type` | string | 'primary' | 主题类型，如 primary / success / warning / error / info |
| `plain` | boolean | false | 是否为镂空样式 |
| `plainFill` | boolean | false | 镂空时是否使用浅色底 |
| `size` | string | 'medium' | 尺寸 |
| `closable` | boolean | false | 是否可关闭 |
| `shape` | string | 'square' | 形状 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
| `close` | 关闭时触发 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `text-class` | 内部文字节点的扩展样式类。用法：text-class="your-class"，并在页面样式中定义该类。 |
