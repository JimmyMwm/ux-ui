# Subsection 分段器

分段控制器，适合少量互斥选项。切换时滑块可从当前项滑到目标项。

## 基本用法

```
<u-subsection :list="['按日', '按周', '按月']" v-model:current="current"></u-subsection>
```

## 滑动动画

`animation` 默认 `true`。滑块用位移动画划到新选项；设为 `false` 则即时切换。时长用 `duration`（默认 280ms）。

```
<u-subsection :list="list" v-model:current="current" :animation="true" :duration="280"></u-subsection>
```

文档预览里的开关可即时开关该属性。动画由 JS 插值驱动（不用 CSS `transition`），在文档模拟器 `transform: scale` 下同样能滑动。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `list` | array | () => [] | 选项数组，元素可为字符串或对象 |
| `current` | number / string | 0 | 当前选中索引 |
| `mode` | string | button | `button` 白底滑块 / `subsection` 色块分段 |
| `animation` | boolean | true | 是否开启动画，滑块划过去 |
| `duration` | number / string | 280 | 动画时长，单位 ms |
| `activeColor` | string | '' | 激活态颜色，默认主题色 |
| `inactiveColor` | string | '' | 未激活文字颜色 |
| `bgColor` | string | '' | 背景色，`mode` 为 button 时有效 |
| `fontSize` | number / string | 12 | 字号，单位 px |
| `bold` | boolean | true | 激活项是否加粗 |
| `keyName` | string | name | 从对象项读取的键名 |

## Events

| 事件 | 说明 |
| --- | --- |
| `update:current` | 用于 v-model:current 同步当前项 |
| `change` | 值变化时触发，回调为索引 |
