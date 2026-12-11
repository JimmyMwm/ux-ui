# Section 标题栏

带左侧色条和「查看更多」的分区标题行。

## 基本用法

```
<u-section title="推荐内容" :show-more="true" @click="onMore"></u-section>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | string | '' | 标题 |
| `subTitle` | string | '' | 右侧副标题，默认「查看更多」 |
| `showMore` | boolean | true | 是否显示查看更多 |
| `lineColor` | string | '' | 线条颜色 |


### Events

| 事件 | 说明 |
| --- | --- |
| `click` | 点击时触发 |
