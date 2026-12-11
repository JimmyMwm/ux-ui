# Alert 警告提示

内嵌警告条，支持类型、标题、描述和关闭。

## 基本用法

```
<u-alert type="warning" title="请注意" description="这是一条警告提示。" :closable="true"></u-alert>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | string | 'warning' | 主题类型，如 primary / success / warning / error / info |
| `title` | string | '' | 标题 |
| `description` | string | '' | 描述文字 |
| `closable` | boolean | false | 是否可关闭 |
| `showIcon` | boolean | true | 是否显示图标 |


### Events

| 事件 | 说明 |
| --- | --- |
| `close` | 关闭时触发 |
