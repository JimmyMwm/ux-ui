# Upload 上传

选择图片、预览和删除。内部调用 uni.chooseImage，用 v-model:file-list 绑定路径列表。

## 基本用法

```
<u-upload v-model:file-list="fileList" :max-count="3"></u-upload>
```

## Props

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `fileList` | array | () => [] | 已选文件列表，配合 v-model:file-list |
| `maxCount` | number | 9 | 最多可选数量 |
| `maxSize` | number | 10 * 1024 * 1024 | 单个文件大小上限（字节） |
| `deletable` | boolean | true | 是否可删除 |
| `disabled` | boolean | false | 是否禁用 |
| `preview` | boolean | true | 是否支持预览 |


### Events

| 事件 | 说明 |
| --- | --- |
| `update:fileList` | 用于 v-model:file-list 同步文件列表 |
| `afterRead` | 选择图片后触发 |
| `delete` | 删除文件时触发 |
