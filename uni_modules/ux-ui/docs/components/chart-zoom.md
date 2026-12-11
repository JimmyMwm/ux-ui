# 缩放图

折线、面积、柱和条形可开底部缩放条，左右拖拽平移。zoomWindow / dataZoom.windowSize 是窗口内显示的类目条数，不是 0–1。

## 基本用法

```
<u-charts
  type="line"
  :categories="dayCats"
  :series="zoomSeries"
  title="折线缩放（60天 PV/UV，左右拖拽）"
  :height="420"
  :show-legend="true"
  :show-tooltip="true"
  :enable-scroll="true"
  :data-zoom="true"
  :zoom-window="18"
  :zoom-start="0"
  :x-axis="xAxis"
  :y-axis="yAxis"
></u-charts>

<script setup lang="ts">
const dayCats: string[] = []
const pvData: number[] = []
const uvData: number[] = []
for (let i = 1; i <= 60; i++) {
  dayCats.push(i + '日')
  const pv = Math.round(520 + 260 * Math.sin(i / 6) + 160 * Math.sin(i / 3.2) + (i % 7) * 18)
  const uv = Math.round(pv * (0.38 + 0.12 * Math.sin(i / 5)) + 30)
  pvData.push(Math.max(180, Math.min(980, pv)))
  uvData.push(Math.max(80, Math.min(700, uv)))
}
const zoomSeries = [
  { name: 'pv', data: pvData, color: '#4B54D9' },
  { name: 'uv', data: uvData, color: '#ff6b9d' }
]
const xAxis = { name: '日期' }
const yAxis = { name: '值', max: 1000, format: 'compact' }
</script>

<u-charts type="group" :categories="dayCats" :series="zoomSeries" title="柱状缩放（60天 PV/UV，左右拖拽）" :height="420" :show-legend="true" :show-tooltip="true" :enable-scroll="true" :data-zoom="true" :zoom-window="18"></u-charts>

<u-charts
  type="line"
  :categories="longCats"
  :series="longSeries"
  title="长标签缩放（左右拖拽）"
  :height="420"
  :show-legend="true"
  :show-tooltip="true"
  :enable-scroll="true"
  :data-zoom="true"
  :zoom-window="18"
  :label-rotate="-40"
></u-charts>
```

## 说明

dataZoom 为 true，或传入 { start, windowSize, end }，或设置 enableScroll / zoomWindow 都会打开缩放。zoomStart 是起点下标。长标签可用 labelRotate。窗口变化会触发 zoomChange。

## u-charts Props（通用）

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | string | 'line' | 图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页 |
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
