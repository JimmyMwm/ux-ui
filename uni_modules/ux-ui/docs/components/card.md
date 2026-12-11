# Card 卡片

卡片组件一般用于多个列表条目，且风格统一的场景。头部可用参数配置，主体和底部通过插槽传入。

## 基本用法

```
<u-card title="素胚勾勒出青花，笔锋浓转淡" sub-title="2020-05-15" thumb="/static/ux-ui/album-1.png">
  <view class="body">卡片主体内容</view>
  <view slot="foot">30评论</view>
</u-card>
```

右侧预览可直接操作：基础卡片（缩略图、标题、副标题、主体、底部）、阴影、通栏/无头、圆形缩略图。点击头部、主体或底部会分别提示。

## 间距与通栏

`margin` 需带单位，如 `30rpx`、`20rpx 30rpx`。`full` 为 `true` 时左右边距失效，卡片拉满屏幕宽度。

## 缩略图

`thumb` 为左上角图片路径。`thumb-width` 控制宽高（默认 60rpx），`thumb-circle` 可切成圆形。

## 边框与阴影

- `border` 控制卡片外边框
- `head-border-bottom` / `foot-border-top` 控制内部分割线
- `box-shadow` 为阴影 CSS；也可写 `:shadow="true"` 使用内置浅影

## 显示头部 / 底部

`show-head`、`show-foot` 默认 true。没有底部插槽时不会画出空的底栏。可用 `head` 插槽完全自定义头部。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `full` | boolean | false | 是否通栏（左右不留白） |
| `title` | string | '' | 头部左侧标题 |
| `titleColor` | string | #303133 | 标题颜色 |
| `titleSize` | string \| number | 30 | 标题字号，数字为 rpx |
| `subTitle` | string | '' | 头部右侧副标题 |
| `subTitleColor` | string | #909399 | 副标题颜色 |
| `subTitleSize` | string \| number | 26 | 副标题字号，数字为 rpx |
| `extra` | string | '' | 兼容别名，等同 subTitle（当 subTitle 为空时生效） |
| `border` | boolean | true | 是否显示外边框 |
| `index` | string \| number | '' | 点击回调中的卡片标识 |
| `margin` | string | 30rpx | 外边距，需带单位 |
| `borderRadius` | string \| number | 16 | 圆角，数字为 rpx |
| `headStyle` / `bodyStyle` / `footStyle` | object | {} | 头部 / 主体 / 底部自定义样式 |
| `headBorderBottom` | boolean | true | 是否显示头部下边框 |
| `footBorderTop` | boolean | true | 是否显示底部上边框 |
| `thumb` | string | '' | 左上角缩略图路径 |
| `thumbWidth` | string \| number | 60 | 缩略图边长，数字为 rpx |
| `thumbCircle` | boolean | false | 缩略图是否圆形 |
| `padding` | string \| number | 30 | 头、身、底内边距，数字为 rpx |
| `showHead` | boolean | true | 是否显示头部 |
| `showFoot` | boolean | true | 是否显示底部（需提供 foot 插槽） |
| `boxShadow` | string | none | 外围阴影 |
| `shadow` | boolean \| string | '' | true 时使用内置浅影，或传入阴影 CSS |

## Events

| 事件 | 说明 |
| --- | --- |
| `click` | 卡片任意位置被点击，回调 index |
| `headClick` | 点击头部，回调 index |
| `bodyClick` | 点击主体，回调 index |
| `footClick` | 点击底部，回调 index |

## Slots

| 插槽 | 说明 |
| --- | --- |
| `head` | 自定义头部（传入后不再渲染默认标题/缩略图） |
| `body` / `default` | 主体内容 |
| `foot` | 底部内容 |
