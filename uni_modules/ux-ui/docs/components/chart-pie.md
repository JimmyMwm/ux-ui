# 饼图

饼图系列放在一起：饼图、环形图、玫瑰图、嵌套环、环形进度。浅色示例色使用当前默认色板（主色 #4B54D9）。

## 基本用法

```
<u-charts type="pie" :data="data" title="消费分类占比" :height="420" :show-legend="true" :show-value="true"></u-charts>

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

<u-charts type="ring" :data="data" title="消费分类占比" :height="420" :show-legend="true" :show-value="true"></u-charts>

<u-charts type="rose" :data="data" title="消费分类占比" :height="420" :show-legend="true" :show-value="true"></u-charts>

<u-charts type="nest" :series="series" title="消费结构（嵌套环）" :height="420" :show-legend="true" :show-value="true"></u-charts>

<script setup lang="ts">
const series = [
  { name: '大类', data: [
    { name: '生活', value: 62.7, color: '#4B54D9' },
    { name: '出行', value: 17.9, color: '#e67e22' },
    { name: '其他', value: 19.4, color: '#c88800' }
  ] },
  { name: '细项', data }
]
</script>

<u-charts type="progress" :data="progress" title="环形进度条" :height="420" :show-legend="false"></u-charts>

<script setup lang="ts">
const progress = [
  { name: '完成率', value: 85, max: 100, color: '#4B54D9' }
]
</script>
```

## 说明

progress 是 12 点顺时针的 360° 环形进度，不要和仪表盘混用。嵌套环把每一圈写成 series 的一项，data 为 { name, value, color } 数组。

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
