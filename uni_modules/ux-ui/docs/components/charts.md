# Charts 图表

Canvas 2d 自绘图表，不依赖 ECharts。type 决定图形：饼图（含环、玫瑰、嵌套环、进度）、折线/面积、柱状（含混合、条形、分组、堆叠、百分比及其横向类型）、缩放、仪表盘和雷达。theme 可为 light 或 dark。浅色默认色板已同步主色 #4B54D9。本页下方是配置清单：每个字段写在哪个对象上、不写时怎样、画出来是哪一块。

## 基本用法

```
<u-charts type="pie" :data="data" title="消费分类占比" :height="420" :show-legend="true"></u-charts>

<script setup lang="ts">
const data = [
  { name: '餐饮', value: 17.0, color: '#4B54D9' },
  { name: '交通', value: 9.6, color: '#1f8a44' },
  { name: '住房', value: 13.8, color: '#c88800' },
  { name: '娱乐', value: 7.4, color: '#dc3d3d' },
  { name: '购物', value: 31.9, color: '#9b59b6' },
  { name: '教育', value: 4.3, color: '#00c9a7' },
  { name: '医疗', value: 5.3, color: '#3498db' },
  { name: '通信', value: 3.5, color: '#e67e22' },
  { name: '旅行', value: 4.8, color: '#ff6b9d' },
  { name: '其他', value: 2.4, color: '#7bed9f' }
]
</script>

<u-charts type="line" :categories="categories" :series="series" :loading="loading" loading-text="加载中"></u-charts>

<script setup lang="ts">
const loading = ref(true)
const categories = ref([])
const series = ref([])
// 请求结束后：categories / series 赋值，再把 loading 设为 false
</script>
```

## 说明

progress 是 12 点顺时针的 360° 环形进度；gauge 是 270° 马蹄仪表盘；gauge-half 是 180° 半环。样式用 gauge：color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor。马蹄也可以写 shape: 'half'。不要和 progress 混用。缩放用 dataZoom / enableScroll / zoomStart / zoomWindow：zoomWindow 和 dataZoom.windowSize 是窗口内显示的类目条数，不是 0–1。触控坐标在部分端需要 getBoundingClientRect（蒸汽 5.23+）。未指定仪表盘底轨时源码固定为 #404040，浅色页面建议写成 #ebebeb。图表默认会播放入场绘制动画：饼图/环形/玫瑰/嵌套环从 12 点沿顺时针转一圈画出（扇区依次展开），折线沿路径描绘、面积跟随铺开，柱状和条形依次生长，雷达与仪表盘沿弧展开。不必打开 loading。不想要动画时把 animation 设为 false。改变 playId 或调用 replay() 可重播。请求数据尚未返回时把 loading 设为 true，图表内部会显示加载层，不必再叠一层；数据就绪后设为 false，会接着播放入场绘制动画，而不是整图弹出。loadingText 默认为「加载中」，传空字符串可只保留加载层图形。打开 showValue 后，折线、面积、柱状、条形和混合图上的数值会自动避让，避免互相重叠；过密时合并几乎重合的相同值，或省略一部分标签，优先保留各类目的最高点和最低点。

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | string | 'line' | 图表类型，如 line / bar / pie / gauge / radar 等 |
| `data` | array | () => [] | 饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories |
| `series` | array | () => [] | 图表系列 |
| `categories` | array | () => [] | 图表类目轴 |
| `width` | [number,string] | 702 | 宽度 |
| `height` | [number,string] | 420 | 高度 |
| `colors` | array | () => [] | 自定义颜色。不写时浅色主题用 #4B54D9、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等 |
| `showLegend` | boolean | true | 是否显示图例 |
| `legend` | [boolean,object] | null | 图例配置，或布尔值 |
| `showValue` | boolean | false | 是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住 |
| `title` | string | '' | 标题 |
| `theme` | string | 'light' | 主题，light 或 dark |
| `xAxis` | [string,object] | '' | 横轴配置，字符串时就是轴标题 |
| `yAxis` | [string,object] | '' | 纵轴配置，字符串时就是轴标题 |
| `stackMode` | string | '' | 堆叠模式，如 stack / percent / group。写在 type="bar" 或 type="hbar" 上 |
| `dataZoom` | [boolean,object] | false | 缩放配置，或布尔值。true 开启底部缩放条 |
| `enableScroll` | boolean | false | 是否允许拖拽平移，效果同打开 dataZoom |
| `zoomStart` | number | 0 | 缩放窗口起点下标（类目索引），不是 0–1 |
| `zoomWindow` | number | 0 | 窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1 |
| `labelRotate` | number | 0 | 类目标签旋转角度，单位度 |
| `showTooltip` | boolean | false | 是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启 |
| `gauge` | object | null | 仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor |
| `area` | boolean | false | 折线是否绘制面积；雷达设为 true 时等同 radar-area |
| `loading` | boolean | false | 为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出 |
| `loadingText` | string | '加载中' | 仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字 |
| `animation` | boolean | true | 是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开 |
| `animationDuration` | number | 900 | 入场绘制动画时长，单位毫秒 |
| `playId` | number | 0 | 改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法 |


### Events

| 事件 | 说明 |
| --- | --- |
| `tooltip` | 触达图表提示时触发 |
| `zoomChange` | 缩放窗口变化时触发 |


## type 取值

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `pie` | type | — | 饼图。数据用 data |
| `ring` | type | — | 环形图。数据用 data |
| `rose` | type | — | 玫瑰图。数据用 data |
| `nest / nested-ring` | type | — | 嵌套环。数据用 series，每项 data 是一圈 |
| `progress` | type | — | 环形进度，12 点起顺时针。数据用 data，满分看 max |
| `line` | type | line | 折线。数据用 data 或 series，类目用 categories |
| `area` | type 或 area | false | 面积图。也可 type="line" 且 area 为 true |
| `bar / column` | type | — | 竖向柱。column 与 bar 相同 |
| `mix` | type | — | 柱折混合。每条系列用 series.type：bar / line / area |
| `hbar` | type | — | 横向条形 |
| `group` | type 或 stackMode | — | 分组柱。也可 type="bar" 且 stackMode="group" |
| `stack` | type 或 stackMode | — | 堆叠柱。也可 type="bar" 且 stackMode="stack" |
| `percent / stack-percent` | type 或 stackMode | — | 百分比柱。也可 type="bar" 且 stackMode="percent" |
| `group-hbar / stack-hbar / percent-hbar` | type 或 stackMode | — | 横向的分组、堆叠、百分比。也可 type="hbar" 且 stackMode 为 group / stack / percent |
| `gauge` | type | — | 270° 马蹄仪表盘。样式写在 gauge |
| `gauge-half` | type 或 gauge.shape | — | 180° 半环。别名 half-gauge、gauge_half、semicircle；或 gauge.shape 为 half / semi / semicircle |
| `radar` | type | — | 雷达折线 |
| `radar-area` | type | — | 雷达面积。别名 radar_area、radarArea；也可 type="radar" 且 area 为 true |


## data 每一项

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | data[] | 项1、项2… | 名称。饼图扇区、图例、类目文字 |
| `value` | data[] | 0 | 数值。写成 data 字段时同样认 |
| `color` | data[] | colors 或内置色板 | 这一项的颜色，盖过 colors 数组 |
| `max` | data[] | 100 | 满分。环形进度和仪表盘用，柱状折线不用 |


## series 每一项

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | series[] | 系列1、系列2… | 系列名，显示在图例 |
| `type` | series[] | 随图表 type | 只在 mix 里区分：bar 柱、line 线、area 面积 |
| `data` | series[] | [] | 数值数组。嵌套环时改为 { name, value, color } 数组，一圈一个 series |
| `color` | series[] | colors 或内置色板 | 整条系列的颜色 |


## categories 与坐标轴

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `categories` | 组件 prop | 用 data 的 name | 类目文字，按下标对齐 series.data |
| `xAxis / yAxis 字符串` | 组件 prop | '' | 写成字符串时就是轴标题 |
| `name` | xAxis / yAxis | '' | 轴标题。纵轴画在绘图区左上，横排 |
| `max` | xAxis / yAxis | 按数据取整 | 刻度最大值 |
| `unit` | xAxis / yAxis | '' | 刻度后缀，如 元。百分比轴不加 |
| `format` | xAxis / yAxis | max≥1000 时 compact | plain 原数字，percent 加 %，compact 显示 k |
| `labelRotate` | 组件 prop | 0 | 类目标签旋转角度，单位度 |


## 图例、缩放、提示

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showLegend` | 组件 prop | true | 是否画图例 |
| `legend` | 组件 prop | null | false 或 { show: false } 关闭图例，优先于 showLegend |
| `showValue` | 组件 prop | false | 是否把数值标在柱或点上。多系列或点较密时会自动避让，过密则合并相同值或省略部分标签 |
| `colors` | 组件 prop | 内置色板 | 系列颜色数组，按顺序取。单项 color 优先。浅色默认 #4B54D9、#1f8a44、#c88800、#dc3d3d 等，深色默认 #4c8dff、#ff9f43、#2ed573 等 |
| `dataZoom` | 组件 prop | false | true 开启底部缩放条。折线、面积、柱和条形可用 |
| `show` | dataZoom | true | 对象里写 false 关闭 |
| `start` | dataZoom | 0 | 窗口起点下标（类目索引），与 zoomStart 同一含义，不是 0–1 |
| `windowSize` | dataZoom | 最多 18 条 | 窗口里显示几条，与 zoomWindow 同一含义，不是 0–1 |
| `end` | dataZoom | — | 和 start 一起算窗口长度：end - start |
| `enableScroll` | 组件 prop | false | 允许拖拽平移，效果同打开 dataZoom |
| `zoomStart` | 组件 prop | 0 | 缩放窗口起点下标（类目索引），不是 0–1 |
| `zoomWindow` | 组件 prop | 0 | 窗口内显示的类目条数；0 表示按最多 18 条自动取 |
| `showTooltip` | 组件 prop | 分组/堆叠/百分比默认开 | 触控提示。分组、堆叠、百分比柱和对应条形默认开启 |


## gauge 仪表盘字段

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `shape` | gauge | 马蹄 | half、semi、semicircle 画 180° 半环 |
| `color` | gauge | 未指定时 #4c8dff | 弧的纯色。写了它就不用数据项上的 color。不写且没有渐变时，源码默认 #4c8dff |
| `colors` | gauge | — | 渐变色数组，从起点铺到终点 |
| `startColor / midColor / endColor` | gauge | — | 渐变的起、中、止。和 colors 二选一 |
| `trackColor` | gauge | #404040 | 底轨颜色。不写时固定为 #404040；浅色页面建议写成 #ebebeb |
| `lineWidth` | gauge | 约 10–18 | 弧线宽，像素，大约限制在 4–40 |
| `pointer` | gauge | true | 是否画指针 |
| `tick` | gauge | true | 是否画刻度 |
| `round` | gauge | true | false 时弧的两端是平的 |
| `labelColor` | gauge | 主题文字色 | 名称颜色 |
| `valueColor` | gauge | 主题文字色 | 中间数值的颜色 |
| `value / max / label` | gauge 或 data[0] | 取 data 第一项 | 当前值、满分、名称。写在 gauge 上时盖过 data |
