# 柱状图

柱状图放在一起：竖向柱、柱折混合、条形、分组、堆叠、百分比，以及对应的横向类型 group-hbar / stack-hbar / percent-hbar。column 是竖向别名。

## 基本用法

```
<u-charts type="bar" :categories="categories" :series="barSeries" title="月度柱状图" :height="420" :show-value="true" :x-axis="xAxis" :y-axis="salesAxis"></u-charts>

<script setup lang="ts">
const categories = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
const barSeries = [
  { name: '销售额', data: [23, 35, 18, 42, 31, 27, 68, 40, 5, 27, 80, 100], color: '#4B54D9' }
]
const xAxis = { name: '月份' }
const salesAxis = { name: '销售额(元)', max: 100, unit: '元' }
</script>

<u-charts type="mix" :categories="categories" :series="mixSeries" title="月度柱折混合" :height="420" :show-legend="true" :show-value="true" :x-axis="xAxis" :y-axis="salesAxis"></u-charts>

<script setup lang="ts">
const mixSeries = [
  { name: '销售额', type: 'bar', data: [23, 35, 18, 42, 31, 27, 68, 40, 5, 27, 80, 100], color: '#4B54D9' },
  { name: '目标', type: 'line', data: [30, 32, 35, 40, 38, 42, 55, 50, 36, 45, 70, 90], color: '#c88800' }
]
</script>

<u-charts type="hbar" :categories="categories" :series="barSeries" title="月度条形图" :height="420" :show-value="true"></u-charts>

<u-charts type="group" :categories="categories" :series="groupSeries" title="分组柱状图（销售 vs 成本）" :height="420" :show-legend="true" :show-tooltip="true" :x-axis="xAxis" :y-axis="groupAxis"></u-charts>

<script setup lang="ts">
const groupSeries = [
  { name: 'sales', data: [28, 36, 31, 42, 38, 55, 48, 62, 50, 70, 66, 80], color: '#4B54D9' },
  { name: 'cost', data: [16, 18, 20, 22, 24, 28, 26, 30, 27, 32, 34, 38], color: '#c88800' }
]
const groupAxis = { name: '销售额(元)', max: 100 }
</script>

<u-charts type="stack" :categories="categories" :series="groupSeries" title="堆叠柱状图（销售 vs 成本）" :height="420" :show-legend="true" :show-value="true"></u-charts>

<u-charts type="percent" :categories="categories" :series="groupSeries" title="百分比柱状图（销售 vs 成本）" :height="420" :show-legend="true" :show-value="true"></u-charts>

<u-charts type="group-hbar" :categories="categories" :series="groupSeries" title="分组柱状图（横向）" :height="560" :show-legend="true" :show-value="true"></u-charts>

<u-charts type="stack-hbar" :categories="categories" :series="groupSeries" title="堆叠柱状图（横向）" :height="560" :show-legend="true" :show-value="true"></u-charts>

<u-charts type="percent-hbar" :categories="categories" :series="groupSeries" title="百分比柱状图（横向）" :height="560" :show-legend="true" :show-value="true"></u-charts>
```

## 说明

分组、堆叠、百分比及其横向类型默认开启触控提示。也可用 type="bar" 或 type="hbar" 加 stackMode。长序列缩放见「缩放图」。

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
