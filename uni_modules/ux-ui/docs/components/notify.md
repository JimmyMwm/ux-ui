# Notify 消息提示

顶部消息通知。页面需放置 <u-feedback> 或 <u-notify>，再调用 showNotify / hideNotify。

## 基本用法

```
<u-feedback></u-feedback>

import { showNotify } from '@/uni_modules/ux-ui/index.ts'
showNotify({ message: '保存成功', type: 'success', duration: 3000 })
```

## 说明

蒸汽模式没有 Teleport，必须在当前页挂宿主。type 支持 primary / success / warning / error / info。也可用 title 作为 message 的别名。
