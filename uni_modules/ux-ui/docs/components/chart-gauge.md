# 仪表盘

同一页包含基础马蹄、自定义渐变和 180° 半环。马蹄用 type="gauge"，半环用 type="gauge-half"，或在马蹄上写 gauge.shape = 'half'。不要和 progress 混淆。

## 基本用法

```
<u-charts type="gauge" :data="basic" title="基础仪表盘" :height="420"></u-charts>

<script setup lang="ts">
const basic = [
  { name: 'SCORE', value: 72, max: 100 }
]
</script>

<u-charts type="gauge" :data="gold" :gauge="goldOption" title="自定义颜色仪表盘" :height="420"></u-charts>

<script setup lang="ts">
const gold = [
  { name: 'SCORE', value: 64, max: 100 }
]
const goldOption = {
  label: 'SCORE',
  startColor: '#ff9f43',
  midColor: '#f1c40f',
  endColor: '#ffd36b',
  pointer: true,
  trackColor: '#ebebeb'
}
</script>

<u-charts type="gauge-half" :data="half" :gauge="halfOption" title="半环仪表盘" :height="420"></u-charts>

<script setup lang="ts">
const half = [
  { name: '完成率', value: 68, max: 100 }
]
const halfOption = {
  color: '#4B54D9',
  trackColor: '#ebebeb',
  lineWidth: 18,
  pointer: true,
  tick: true,
  round: true,
  labelColor: '#6b7280',
  valueColor: '#303133'
}
</script>
```

## 说明

颜色、线宽、底轨、刻度、指针、圆角和文字颜色都在 gauge 里改。round 为 false 时弧线两端是平头。不写 trackColor 时底轨固定为 #404040；浅色页面建议写成 #ebebeb。不写弧色且没有渐变时，源码默认 #4c8dff。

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
