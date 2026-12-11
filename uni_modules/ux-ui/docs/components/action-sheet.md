# ActionSheet 动作面板

底部动作面板。选项可带描述、禁用、加载和自定义颜色，取消按钮与选项之间有间隔条。

## 基本用法

```
<u-action-sheet v-model:show="show" title="请选择操作" :actions="actions" cancel-text="取消" @select="onSelect"></u-action-sheet>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | boolean | false | 是否显示 |
| `title` | string | '' | 标题 |
| `description` | string | '' | 描述文字 |
| `actions` | array | () => [] | 选项列表。对象可含 name、subname、disabled、loading、color、fontSize |
| `cancelText` | string | '取消' | 取消按钮文字，不为空时显示。默认仍显示「取消」 |
| `closeOnClickAction` | boolean | true | 点击选项后是否关闭 |
| `closeOnClickOverlay` | boolean | true | 点击遮罩是否关闭 |
| `safeAreaInsetBottom` | boolean | true | 是否预留底部安全区 |
| `round` | [boolean,number,string] | true | 圆角，默认开启 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:show` | 用于 v-model:show 同步显隐 |
| `select` | 选中选项时触发 |
| `close` | 关闭时触发 |
| `cancel` | 点击取消时触发 |
