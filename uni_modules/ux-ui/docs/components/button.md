# Button 按钮

按钮。配色六种：默认 default、主要 primary、成功 success、警告 warning、危险 error、信息 info。另有尺寸、镂空、加载、禁用、细边、块级和圆角。点击触发 click。

## 基本用法

```
<u-button text="主要按钮" type="primary"></u-button>
<u-button text="成功" type="success"></u-button>
<u-button text="警告" type="warning"></u-button>
<u-button text="危险" type="error"></u-button>
<u-button text="信息" type="info"></u-button>
<u-button text="默认" type="default"></u-button>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | string | 'default' | 配色：default 默认、primary 主要、success 成功、warning 警告、error 危险、info 信息 |
| `size` | string | 'normal' | 尺寸，large / normal / small / mini |
| `plain` | boolean | false | 是否为镂空样式 |
| `disabled` | boolean | false | 是否禁用 |
| `loading` | boolean | false | 是否显示加载状态 |
| `shape` | string | 'square' | 形状，square 或 circle |
| `block` | boolean | false | 是否为块级按钮 |
| `hairline` | boolean | false | 是否使用细边框 |
| `text` | string | '' | 文字内容 |
| `icon` | string | '' | 可选，左侧图标名，取值同 u-icon 的 name |
| `iconColor` | string | '' | 可选，图标颜色 |
| `color` | string | '' | 可选，自定义按钮颜色，可覆盖 type |
| `loadingText` | string | '' | 可选，加载中显示的文字 |
| `hover` | boolean | true | 是否开启点击态 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `default` | 默认插槽，自定义内容 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `text-class` | 内部文字节点的扩展样式类。用法：text-class="your-class"，并在页面样式中定义该类。 |
