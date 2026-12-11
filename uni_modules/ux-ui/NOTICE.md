# 第三方声明与来源说明

ux-ui 为独立实现。本文件记录项目中使用的第三方知识产权，以及实现层面的参考来源。

## 1. 图标

组件图标字体 `static/ux-icons.ttf` 是 [Tabler Icons](https://github.com/tabler/tabler-icons) v3.55.0 的 outline 子集。

- 许可证：MIT License
- 版权：Copyright (c) 2020-2026 Paweł Kuna
- 完整许可文本：`static/tabler-icons-LICENSE.txt`

## 2. 实现参考

本库的组件 API 命名与交互行为，参考了 uni-app 生态中广泛使用的 uView 系列组件（uView 1.x / uView 2.0 / uview-plus）的公开文档与通用约定。

- uView 系列采用 MIT License，Copyright (c) umicro
- **本库不包含 uView 的源代码**。uView 基于 Vue2 / Vue3 普通 uni-app 运行时，本库面向 uni-app x 蒸汽模式（`.uvue`），两者运行时与语法不兼容，无法直接复用
- 所有组件均为按蒸汽模式能力重新实现的独立代码，仅在 prop 命名、交互流程和视觉结构上与通用约定保持一致
- 本库与 uView 官方及 umicro 无任何隶属、授权或合作关系，不代表 uView 官方立场

## 3. 资产

- `components/*` 中的图形、布局与配色，由本库自行实现，基于 `libs/tokens.ts` 定义的色阶生成
- 空状态组件 `u-empty` 默认使用图标字体渲染，不依赖外部插画资源
- `static/demo/` 下的示例图片仅用于文档演示

## 4. 若你二次分发本库

MIT License 的唯一强制义务是保留版权声明和许可声明。分发时请一并保留：

- `license.md`
- `NOTICE.md`
- `static/tabler-icons-LICENSE.txt`

如果你在此基础上修改并再发布，建议在 `NOTICE.md` 中补充你方的修改说明。
