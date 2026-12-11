# Navbar 导航栏

自定义导航栏。建议页面 navigationStyle 为 custom。fixed + placeholder 可避免内容顶入状态栏。

## 基本用法

```
<u-navbar title="组件文档" :left-arrow="true" :auto-back="true" :placeholder="true" :fixed="true"></u-navbar>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |
| `leftArrow` | boolean | false | 是否显示左侧返回箭头 |
| `leftText` | string | '' | 左侧文字 |
| `rightText` | string | '' | 右侧文字 |
| `fixed` | boolean | true | 是否固定定位 |
| `placeholder` | boolean | true | fixed 时是否占位，避免内容顶到导航下 |
| `safeAreaInsetTop` | boolean | true | 是否预留顶部状态栏 |
| `border` | boolean | false | 是否显示边框 |
| `bgColor` | string | '' | 背景色 |
| `titleColor` | string | '' | 标题颜色 |
| `autoBack` | boolean | false | 点击左侧是否自动返回 |
| `leftIcon` | string | '' | 左侧图标名。设置 leftArrow 时默认 arrow-left |
| `rightIcon` | string | '' | 右侧图标名，取值同 u-icon |
| `leftIconColor` | string | '' | 左侧图标和左右文字颜色 |
| `height` | [string,number] | 44 | 导航内容高度，单位 px，不含状态栏 |


### Events

| 事件 | 说明 |
| --- | --- |
| `leftClick` | 点击左侧时触发 |
| `rightClick` | 点击右侧时触发 |


### Slots

| 插槽 | 说明 |
| --- | --- |
| `left` | 左侧内容 |
| `center` | 中间内容 |
| `right` | 右侧内容 |


### externalClasses

| 名称 | 说明 |
| --- | --- |
| `title-class` | 内部标题文字的扩展样式类。用法：title-class="your-class"。 |
