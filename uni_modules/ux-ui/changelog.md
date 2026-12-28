## 精细化优化（第 1–3 批）

### 第 3 批：高频通用业务组合组件与实战场景模板
- 新增 **3 个高频业务组合组件** 并导出到 `uni_modules/ux-ui/index.ts`：
  - `u-submit-bar`：通用底部吸底操作/提交栏（金额/小数拆分、左侧快捷图标动作与红点/数字徽标、主次按钮、顶部提示条、自动底部安全区与暗色适配，支持隐藏价格作为表单底部提交栏）
  - `u-filter-bar`：通用筛选与排序条（支持 `tab` / `sort` 升降序指示 / `dropdown` 限高可滚动面板与遮罩防穿透、右侧筛选按钮与已选数量徽标、`sticky` 吸顶、即时按压态）
  - `u-result`：状态结果与弱网异常重试组件（内置 `success` / `error` / `warning` / `info` / `network` 5 种语义状态、`extra` 摘要插槽、主次操作按钮含 `primaryLoading`、卡片/全屏双模式）
- 文档与实战场景补齐：在 `docs-data.ts` 与 `preview-pane.uvue` 新增 3 个组件完整文档与交互预览；在「实战」分组新增 **个人中心 / 设置页**、升级独立 **收货地址管理**（含 `u-form` `scrollToError` + `u-input` 只读触发 `u-region-picker` + 底部 `u-submit-bar` + 删除 `u-modal` 确认）、新增 **状态结果与弱网重试** 实战模板

### 第 2 批：弹层、列表与移动端手感 / 暗色主题贯通
- 弹层与选择器：`u-popup` 补关闭过渡与遮罩防穿透；`u-modal` 修复 `asyncClose` 失败后按钮锁死；`u-action-sheet` 补按压态与加载态；`u-dropdown` 下拉选项限高可滚动；`u-select` 多列/级联回显 label
- 触控与安全区：`u-cell` 等高频可点组件统一即时按压态；补齐 `u-navbar` 单页栈返回兜底、`u-status-bar` 与 `u-toast` 底部安全区适配
- 列表与暗色主题：`u-loadmore` 补失败重试；`u-list` 补下拉刷新；`u-swipe-action-item` 区分横纵滑动；系统清理 32 个组件中的硬编码色值，贯通 4 套主题预设与暗色模式

### 第 1 批：高频表单与基础组件修坑
- `u-form`：`validate` 失败返回首个出错字段并支持 `scrollToError` 滚动定位；`toast` 模式仅提示首条错误
- `u-input` / `u-textarea`：区分 `readonly` 与 `disabled` 外观及交互；`u-textarea` 补齐 `readonly`、清空按钮与默认 `cursorSpacing`；修复 `autoBlur` / `disableDefaultPadding`
- `u-upload`：放大删除热区、超 `maxSize` 明确提示与回调、透传 `capture`、补齐上传中/失败/进度状态
- `u-button` / `u-checkbox` / `u-radio` / `u-search` / `u-code` / `u-code-input` / `u-image`：防连点与热区优化、修复独立 `u-radio` 事件同步、`u-code-input` 禁用锁输入、`u-code` 发码失败不误倒计时、`u-image` 失败点按重试

## 1.6.48

### 购物车改规格 + 抽出 shop-cart 逻辑模块（Batch 42）
- 实战购物车可点规格行或「改规格」打开与商品列表相同的底部规格弹层；确认后更新该行规格和价格，若已有相同规格则合并数量。取消或点遮罩不改动
- 加购、改规格、数量为 0 的删除确认、勾选/合计/确认下单明细全部放到 `uni_modules/ux-ui/libs/shop-cart.ts`，三个实战页改为调用该模块，便于拷到自己的项目复用
- 保留 1.6.47 删除确认、1.6.46 列表规格弹窗、1.6.45 吸顶刷新加载。未改组件 API 与其它文档页

## 1.6.47

### 购物车：删除商品 + 数量为 0 时确认（Batch 41）
- 实战购物车每行增加可见的删除图标（`trash`，危险色 `#AE1320`）；点击先弹出「确定删除该商品吗？」
- 步进器允许减到 0，但不会直接移除：弹出同一确认框。点「删除」从共用购物车去掉该行；点「取消」或遮罩关闭则不删除，数量恢复为操作前的值
- 合计、结算(n)、确认下单明细仍跟 `cartItems` 同步。未改商品列表规格弹窗、吸顶刷新、其它实战页和组件 API

## 1.6.46

### 商品列表：购物车图标 + 规格选择弹窗（Batch 40）
- 实战商品列表「加入」改为可点的 `cart` 图标（主色 `#4B54D9`），点击不再直接加购
- 底部 `u-popup` 规格弹层：缩略图、标题、随规格变化的价格、规格分组、数量步进器；未选完规格时「加入购物车」不可用（并 toast 提示）
- 确认后按所选规格文案与数量写入共用购物车（同商品同规格合并数量，不同规格分行）；遮罩/关闭不加入。吸顶搜索、下拉刷新、上拉加载保持 1.6.45
- 未改其它实战页、Form、组件 API、动画、Waterfall、Card、navbar 等

## 1.6.45

### 商品列表：搜索分类吸顶 + 下拉刷新 / 上拉加载（Batch 39）
- 实战「商品列表」把搜索和分类分段固定在页内导航栏下方，列表单独滚动，二者不会被带出屏幕
- 列表支持下拉刷新（回到第 1 页，保留当前搜索和分类）和上拉加载（分页追加，到底显示「没有更多了」）
- 切换分类或关键词会重置到第 1 页；「加入」仍写入共用购物车。文档 H5 预览在 `phone-inner` scale 下用手势实现刷新（蒸汽 H5 的 scroll-view 无原生 refresher）
- 未改其它实战页、Form、Tabs/Subsection 动画、Waterfall、Card、navbar、组件 API

## 1.6.44

### 商品列表 / 购物车 / 下单从 Form 文档拆出（Batch 38）
- 按「不要和组件放在一起，单独放」：商品列表、购物车、确认下单、商品评价不再出现在 Form 组件预览里
- 文档顶栏新增「实战」，侧栏分组「示例界面」；四个页面仍共用商品与购物车数据，下单继续 `ref.validate()`
- Form 文档回到基础使用和登录 / 注册 / 资料 / 校验 / 地址 / 反馈；未改组件 API、动画、间距等

## 1.6.43

### Form 预览：商品列表 / 购物车 / 确认下单（Batch 37）
- 在 Form 文档预览内新增「商品列表」页：搜索、分类分段、缩略图/标题/标签/售价/已售、加入购物车，本地图 `/static/ux-ui/`
- 收紧既有购物车：与列表、下单共用商品数据；勾选+步进器，合计只算已选，结算(n) 同步到下单页
- 新增「确认下单」：收货地址、已选商品明细、配送/支付（cell 表单）、备注、运费与应付，`ref.validate()` 后提交
- 保留商品评论等既有示例；未改 Tabs/Subsection 动画、间距、Waterfall/Card/navbar 等

## 1.6.42

### Tabs 指示条滑动动画（Batch 36）
- 对齐 Subsection：新增 `animation`（默认 `true`），`false` 即时跳切；沿用 `duration`（默认 300ms）
- 指示条 `translateX` 用 JS `setInterval` + ease-out 插值（去掉 `:key` 硬切），文档 `phone-inner` scale 下可滑；位置算法仍为「前序宽之和 + (项宽−线宽)/2」+ scale 校正（不回归 1.6.27）
- 审计后其它可点选分段指示器仅 Tabs 缺此能力（Subsection 已在 1.6.41）；Swiper 圆点 / Slider / Steps / Rate 不纳入
- 文档预览增加开关；未改 Waterfall/Card/Form/navbar/间距场景等

## 1.6.41

### Subsection 切换滑动动画（Batch 35）
- 对齐官方 uView 1：新增 `animation`（默认 `true`），`false` 时即时切换；`duration` 默认 280ms
- 滑块位置用 JS `setInterval` + ease-out 插值（无 CSS `transition`、无 `@keyframes`），文档模拟器 `phone-inner` `transform: scale` 下也能划过去（1.6.27 曾因 CSS transition 冻结而改成 `:key` 硬切）
- 文档预览提供开关演示；未改 Tabs 指示条算法、1.6.40 预览间距/场景、Waterfall/Card/Form 等

## 1.6.40

### Docs 模拟器间距 + 稀疏预览场景化（Batch 34）
- 预览 `.block` 统一左右 **30rpx** 间距；navbar/tabbar/swiper/status-bar/sticky/search/swipe-action/card 等用 `.block--flush` 保持通栏
- 空荡预览改为真实场景：Gap/Fab/Empty/Skeleton/Loadmore/Pagination/CodeInput/ReadMore 以及 Badge/Tag/Switch/Rate/Slider 等
- 未改组件 API、Waterfall/Card/Form 已有场景、Icon、白画布、Dynamic Island；无 `@keyframes`

### Waterfall 瀑布流真实测高（Batch 33）
- 根因：旧实现按奇偶下标硬拆两列且不做高度测算，预览图又都是 400×400，左右一样高，看起来「没有瀑布流效果」；文档也写明「不做测高」
- 按 uView 1 瀑布流算法重做：`v-model` 入队，`add-time` 间隔投放，用 `createSelectorQuery` 比较左右列高度后放入较矮一侧；图片 `@load` 后复测（文档预览 `transform:scale` 下比较的是相对高度，仍然正确）
- API：`addTime` / `idKey`、`clear()` / `remove(id)`、`left` / `right` 作用域插槽；兼容旧 `:list`；无插槽时用本地图默认卡片（`image` / `title` / `desc`）
- 预览可追加 / 移除 / 清空；静态资源新增 `/static/ux-ui/waterfall-1.png` … `waterfall-8.png`（不同高度）
- 未改 Card / 导航栏 / Form 购物车评论 / Code / ScrollList / SwipeAction / 12 分栏 / Icon / Empty / 白画布；无 `@keyframes`

## 1.6.38

### Card 卡片补齐官方能力（Batch 32）
- 根因：`u-card` 只是一个只有 title / extra 的空壳，没有缩略图、副标题、底部、阴影、通栏和分区点击；文档预览还和 Line / Divider 挤在同一页，看起来「没有效果」
- 按 uView 卡片 API 重做：`title` / `subTitle`（`extra` 兼容）、`thumb` / `thumbWidth` / `thumbCircle`、`showHead` / `showFoot`、`border` / `headBorderBottom` / `footBorderTop`、`padding` / `margin` / `borderRadius`、`full`、`boxShadow`（可用 `:shadow="true"`）、`index`，以及 `head` / `body` / `foot` 插槽
- 事件：`click` / `headClick` / `bodyClick` / `footClick`，回调带上 index
- 文档预览单独成页，展示基础（头图+标题+副标题+主体图文+底栏操作）、阴影、通栏/无头、圆形缩略图，均可点击
- 未改 Icon / Empty / Form 购物车评论 / 导航栏 / Code / ScrollList / SwipeAction / 12 分栏 / 白画布；无 `@keyframes`

## 1.6.37

### Code / ScrollList / SwipeAction / 布局精细对齐（Batch 31）
- **Code 验证码按钮**：倒计时默认文案与官方一致（`获取验证码` / `X秒重新获取` / `重新获取`，x 大小写均可替换）；`change` 回传提示文案；暴露 `canGetCode`；新增官方 `keepRunning`（可与 `unique-key` 一起在离开后再进入时续计）
- **ScrollList**：预览改为官方横向商品格局（60px 图、价格 `#f56c6c`、右侧「查看更多」），指示器默认滑块色走主色 `#4B54D9`（不用官方 `#3c9cff`）
- **SwipeAction**：补齐官方拆分结构 `u-swipe-action`（`autoClose`）+ `u-swipe-action-item`（`options` / `show` / `disabled` / `threshold` 默认 20 / `duration` 300 / `name`）；按钮左右 15px 内边距、15px 白字；仍兼容在父组件上直接传 `options` 的旧写法；预览含单按钮、双按钮、组合自动关闭与禁用
- **布局 Row / Col**：栅格从 24 列改为与官方一致的 **12 分栏**（原 `span=12` 对半请改为 `span=6`）；`gutter` 数字默认 px；`align` 默认 `center`，支持 official `top` / `bottom`；`justify` 支持 `flex-start` 等别名；Col 补 `justify` / `align` / `textAlign` 与 click；预览按官方基础、间隔、混合、偏移、对齐示例重做
- 未改 Icon / Empty / Form 购物车与评论 / 导航栏防遮挡 / 白画布；无 `@keyframes`

## 1.6.36

### Form 购物车 / 商品评论实战示例（Batch 30）
- 在 Form 文档与右侧预览「基础使用」之后新增两个可交互实战：购物车、商品评论，不另开独立演示页
- **购物车**：单元格商品行（圆形复选框、图片、标题/规格、单价、u-number-box 改数量）、订单备注表单、全选、合计（仅已勾选）、结算按钮；主色 `#4B54D9`
- **商品评论**：商品信息、星级评分、心形推荐指数（Rate 自定义图标）、快捷标签、评价内容（不少于 5 字校验）、晒图 Upload、匿名 Switch，提交走 `ref.validate()`
- 仍保持官方单元格表单风格；未改 Icon / Empty / Navbar / 白画布

## 1.6.35

### 模拟器顶部导航栏防遮挡（Batch 29）
- 文档手机预览：状态栏高度按灵动岛底部 + 安全间距计算，任意缩放都保证页内顶部导航（返回 + 标题）完整露在岛下方，不移除灵动岛，预览画布仍为 `#FFFFFF`
- `u-navbar` / `getStatusBarHeight`：同时取 `statusBarHeight` 与 `safeAreaInsets.top` 的较大值；状态栏高度再用 `max(js, env(safe-area-inset-top))` 兜底，避免 iOS 模拟器 / 真机上导航标题钻到岛或刘海下面
- 文档顶栏、侧栏与预览机位同样使用该安全区；`.preview-nav` 禁止被压缩

## 1.6.34

### Icon 点击复制 class（Batch 28）
- `u-icon` 为每个内置图标加上稳定 class：`u-icon-{name}`（如 `u-icon-camera`、`u-icon-home-fill`），不影响原有 `name` 用法
- 文档预览点击任一图标（含搜索结果、线型/实心示例）复制该 class，并提示「已复制 u-icon-xxx」
- 未改字体文件与 1.6.33 空白修复

## 1.6.33

### Icon 空白图标修复（Batch 27）
- 根因：1.6.32 合并字体后，浏览器对部分码点测宽为 0（约 245/324 空白），磁盘/FreeType 可绘但 H5 不显示；且 `@font-face` 易被旧缓存命中
- 修复：用 FontBuilder 重建 `ux-icons.ttf`，**全部**线型/实心字形重映射到连续 BMP PUA（U+E000+）；修正 OS/2；`icon-font.css` 增加 `?v=1.6.33` 缓存穿透与 `font-display:block`
- 公开名约 344（实心约 116）；缺 Tabler 实心的少数 `-fill` 回退为同名线型，保证预览不空白
- 文档 Icon 页硬刷新后各分组应全部出字；App 需 HBuilderX 蒸汽模式重编

## 1.6.32

### Icon 常用图标扩充 + 实心可着色（Batch 26）
- 基于 Tabler Icons v3.55.0（MIT）重建 `static/ux-icons.ttf`：线型子集大幅扩充，并合并实心（filled）子集
- 公开名称约 320+（含别名）；常用导航/反馈/电商/通讯/箭头等均可直接用；名称以 `-fill` 结尾的是实心图标
- **实心图标支持 `color` 任意着色**（字体单色 glyph + CSS color / currentColor），线型同样跟随 color；主色示例仍用 `#4B54D9`
- 文档预览增加「实心可着色」色板、分组列表与搜索；`u-rate` 默认 `star-fill` 继续可用
- 未改 Empty / Fab / Gap / Tabs / Table / Form 等其他切片

## 1.6.31

### Empty 空状态插画精致化（Batch 25）
- 内置 18 个 mode 全部换成组件自绘的空状态插画（data / list / search / error / network / wifi / message / news / cart / car / favor / permission / order / page / address / coupon / history / comment），不再使用灰底圆圈里的字体图标
- 插画风格统一：浅中性底、细描边、柔和阴影，主色 `#4B54D9` 只作点缀；资源在 `uni_modules/ux-ui/static/empty/`
- 布局靠拢官方：默认图 160px，文案 14px / `#c0c4cc`，图文间距 10px；去掉灰底圆形容器
- 公开 API 兼容：`mode` / `text` / `tip` / `icon` / `width` / `height` / `iconSize` / `textSize` / `textColor` / `show` / `marginTop` 与默认插槽保留；`icon` 传入图片路径仍可覆盖内置插画
- 文档预览可切换全部内置 mode，展示新插画

## 1.6.30

### Fab / Gap 严格对齐（Batch 24）
- **Gap**：对齐官方 uView2 — `height` / `marginTop` / `marginBottom` 数字单位为 **px**；补 `customStyle`；保留兼容 `width` 行内间距
- **Fab**：补 `direction`（top/bottom/left/right）、子项 `gap`、`overlay` 点遮罩收起、`active` / `expandable` / `disabled`；展开用 opacity/transform transition（无 `@keyframes`）；主色仍 `#4B54D9`；保留 56px 圆钮与阴影
- 说明：官方 uView2 无独立 Fab 页，能力对齐社区常用悬浮按钮 API；Gap 以官网/CDN props 为准
- 文档预览与 docs-data 已更新

## 1.6.29

### Form 四件套严格对齐（Batch 23）
- **Input**：行高/内边距靠拢官方；无蓝色聚焦环；补 `confirmHold` / `adjustPosition` / `cursorSpacing` / `holdKeyboard` / `autoBlur`
- **Textarea**：默认高度按官方 **70px**；字号 15px；`placeholderStyle`；无聚焦环
- **Form / FormItem**：`labelWidth` 数字按 **px**（默认 80）；`labelAlign` 真正左右/居中排布；`labelStyle`；`errorType` 支持 message / border-bottom / toast / none；校验失败可染红底边并显示错误文案；必填星号仍跟 rules.required
- **Field**：单元格式左右布局（标签左、输入右、底部分割线）；补 `suffixIcon` / `errorMessage`；无聚焦环；`labelWidth` 数字为 px
- 文档预览：Form `label-width="80"`；Field 用 form-sheet；Input 间距整理
- 主色仍 `#4B54D9`；白底模拟器不变

## 1.6.28

### 组件缺口补齐起步 + Table 铺满（Batch 22）
- **Table**：修复列宽缩成内容、右侧留白；默认整表 `width:100%`；列 `width` 为数字时按弹性权重铺满，带 `px/rpx/%` 仍为固定宽；空数据表头与空态同宽居中
- **新增安装即用组件**（对齐官方常见缺口）：`u-loading-icon`、`u-loading-page`、`u-status-bar`、`u-toolbar`、`u-tooltip`、`u-avatar-group`
- **Popup**：兼容补齐 `duration` / `overlayOpacity` / `overlayStyle` / `safeAreaInsetTop` / `zoom`；遮罩透明度生效
- 文档 / 预览：上述组件与 Table 用法更新；主色仍 `#4B54D9`
- 完整组件对照见证据仓 `reports/batch22-component-gap-audit.md`

## 1.6.27

### Tabs 严格对齐官方（Batch 21）
- 修复「均分 / 徽标」下划线与激活项错位：同页多实例 `selectAll` 串台；改为实例唯一 class 测宽，按官方「前序宽度之和 + (项宽-线宽)/2」定位
- 文档 `phone-inner` scale 导致屏幕坐标误作本地 `translateX`：用 `rect/offsetWidth` 校正；指示条 `:key` 重建，去掉 CSS transition（scale 下会冻结绘制）
- 均分去掉 `space-around`，改为 `flex:1` + `flex-basis:0`，四列等宽
- 指示条：`border-radius: 100px`、`bottom: 4rpx`；字号 30rpx；禁用 `#c8c9cc`
- 文档预览间距加宽（`16px`），均分补「当前：」，默认展示「热门」
- Subsection：同样去掉 scale 下会冻的 CSS transition，滑块 `:key` 随 current 重建
- 主色仍 `#4B54D9`（非官方蓝）

## 1.6.26

### 模拟器纯白底 + Tabs / Subsection 滑动动效
- 文档 Dynamic Island 模拟器画布改为纯白：`phone-screen` / `phone-inner` / `phone-home`、`FACE_BOTTOM`、preview-pane `.preview` 均为 `#FFFFFF`，去掉底部灰条
- Tabs：底部指示条改为单条滑块，用 `transform: translateX` + CSS `transition`（duration 默认 300ms，ease）跟随当前项，无 `@keyframes`
- Subsection：button / subsection 模式高亮块同样 `translateX` 滑动（duration 默认 240ms，ease）

## 1.6.25

### 轮播图预览补图
- 文档 / 示例页 Swiper 列表此前 `image` 为空，且组件默认 `keyName` 为 `url`，预览无图
- 增加本地占位图：`/static/ux-ui/swiper-1.png` … `swiper-4.png`（同时保存在 `uni_modules/ux-ui/static/demo/`）
- 预览与 demo 改用 `url` 字段；带标题示例打开 `showTitle` 与指示器
- Album / LazyLoad / Waterfall 文档预览同步改为本地图，不再依赖 picsum / 官网远程图

## 1.6.24

### 数据模块继续加深（Batch 19b）
- Grid / GridItem：`col` 兼容字符串、`align`、`bgColor`；宫格与项均抛出 `click(name)`
- Swiper：对齐官方常用项 `radius` / `bgColor` / `showTitle` / `loading` / `previousMargin` / `nextMargin`，默认 height 130、indicator 默认 false、keyName 默认 url
- Empty：`tip` 别名；`icon` 支持图片路径
- Album：`keyName` / `singleMode` / `multipleMode`
- IndexList：兼容 `sticky` / `customNavHeight`（文档说明蒸汽吸顶能力边界）
- Waterfall：`idKey` / `column`（当前实现仍为两列奇偶分列）

## 1.6.23

### 数据模块深度封装（Batch 19）
- 新增 **u-list / u-list-item**：蒸汽 scroll-view 纵向列表，对齐 uView 常用 props/事件（height、scrolltolower、scrollIntoView、anchor）；`preLoadScreen` 仅兼容不生效
- 新增 **u-scroll-list**：横向滚动 + 指示器（激活色默认 `#4B54D9`），事件 left / right
- 新增 **u-parse**：基于 rich-text 的富文本子集（content / selectable / tagStyle / domain）
- 新增 **u-lazy-load**：图片懒加载子集（延时阈值 + loading/error 图）
- 加深 **CountDown**（millisecond、DD/SSS、change→timeData、插槽、start/pause/reset）与 **CountTo**（separator、useEasing、reset、fontSize）
- LineProgress 兼容 `showText`；文档「数据」分组扩容（list / scroll-list / parse / lazy-load / empty / skeleton / loadmore / grid / swiper / album / waterfall / index-list 等）
- 长列表指南改为推荐 u-list，并说明原生 list-view 适用场景
- 文档预览补齐 List / ScrollList / Parse / LazyLoad / CountDown 手动控制等

## 1.6.22

### 模拟器预览视觉打磨（Batch 18）
- 文档手机预览导航：返回箭头 + 16px 标题 + `#ebedf0` 底部分割，更接近官方演示页顶栏
- 分区标题与区块间距加疏；Button / Tag / Badge / Picker 等演示改为灰底浮层（去掉厚重白板条）
- Search 分区与白带内边距微调；Form 示例上下留白收紧
- CellGroup：灰底通栏白分组，去掉 16rpx 圆角外框与整框描边，仅保留顶/底发丝线（对齐官方设置页观感）
- 介绍页 hero 字号略降；手机 Home 指示条底色改为 `#f3f4f6` 与画布衔接
- Form / 登录预览「获取验证码」按钮改主色 `#4B54D9`（去掉刺眼的演示绿）
- 主色仍为 `#4B54D9`；未改语义实心绿/红，未动 picker mask / 图表动画

## 1.6.21

### 剩余缺口收口（Batch 17）
- CheckboxGroup / RadioGroup：补齐 `inactiveColor`、`size` / `iconSize` / `labelSize` / `labelColor`，子项可继承
- Upload：蒸汽安全的 `useBeforeRead` + `beforeRead` 事件（不伪造 Promise 链；为 true 时不自动入列）
- Input：通过 `ref.setFormatter(fn)` 注入格式化（蒸汽模式不支持 props.formatter 函数）
- NoticeBar：优先 `createSelectorQuery` 实测文案宽度，失败回退字符粗估；循环距离随实测更新
- NoNetwork：文档预览同时展示「网络正常」引导态与离线态
- 文档 / README-USAGE：分组继承、Upload / Input 蒸汽说明；残留示例主色 `#1a73e8` 改为 `#4B54D9`
- 跳过（不稳定或会造假）：vapor 函数 props、Button openType、Slider 原生滑块内部、官方缺失组件（list / parse / scroll-list / avatar-group 等）、picker-view mask

## 1.6.20

### 继续视觉对齐（Batch 16）
- Popup：默认圆角 10px、去掉重描边；关闭钮 30px
- NoticeBar：内边距 9×12、圆角 4px
- Empty：上下 40px；文案默认 14px tips
- Select：触发行高 44px、文案 15px、箭头 14px、底部分割 1px
- Checkbox / Radio：描边 1px、方角 3px
- CircleProgress：未激活轨默认 `#ececec`
- Text：兼容 main/content/tips/light 等文字色类型映射到 token（语义色仍走 typeColor，主色 `#4B54D9`）
- Switch：未激活轨默认 `#E4E7ED`；Mask 默认透明度 0.48（对齐遮罩 token）

## 1.6.19

### 继续视觉对齐（Batch 15）
- Navbar：标题 16px、左右文案 15px、侧区 padding 13px、可选底部分割 `#E4E7ED`；栏高保持 44
- TabbarItem：图标 20px、文案 12px / 上间距 2px（栏高 50px）
- BackTop：40px 圆钮、底 `#E1E1E1`、轻阴影
- Divider / Line：间距与线色 `#E4E7ED`；文案 14px
- Link：15px 主色下划线
- LineProgress：轨道 `#ececec`、胶囊圆角、默认高度 12、百分比 10px
- Card：4px 圆角、头/体 12×15、标题 15px；描边 `#E4E7ED`
- TimeLineItem：10px 圆点、1px 线、标题 15px / 时间 13px
- Avatar 方角 4px；Grid 分割 `#E4E7ED`、项内边距 15px
- Swiper 圆角 4px；Album 间距默认 6、图圆角 2px、头像 32px
- CountDown / CountTo 默认字号改 px；Code 文案 15px 主色

## 1.6.18

### 继续视觉对齐（Batch 14）
- Section：对齐 uView props（15px 加粗标题、左侧主色竖线、右侧「更多」+ 箭头、`showLine`/`bold`/`arrow`/`right` 等）
- Pagination：页码模式（激活主色 `#4B54D9`、30px/4px 圆角）/ 简洁 / 图标；禁用半透明；兼容 `mode`/`showIcon`/`activeColor`
- Fab：56px 圆钮 + 阴影；展开子项主色图标；兼容 `size`
- Table：外边框 `#DADBDE`、内部分割 `#E4E7ED`；表头 14px/`#F5F7FA`；单元格 13px/`#606266`；条纹 `#FAFAFA`
- Upload：2px 圆角、8px 间距、添加钮 `#F4F5F7`/`#D3D4D6`、删除角标 14px；兼容 `uploadIconColor`
- Skeleton：`#F1F2F4`、圆角 3px；官方常用 props（title/avatarShape/rowsWidth…）；呼吸动画仍用 setInterval（无 `@keyframes`）

## 1.6.17

### 继续视觉对齐（Batch 13）
- Transition：补齐官方常用 `mode`（fade / zoom / fade-zoom / fade-* / slide-*）；默认 `duration` 300、`timingFunction` ease-out；蒸汽模式仅用 opacity/transform，不用 `@keyframes`；文档预览增加模式切换卡片
- NoNetwork：提示默认「哎呀，网络信号丢失」；大号 wifi-off / 可配 `image`；tips 14px `#909399`；`u-button` mini plain primary「重试」（主色 `#4B54D9`）；空态密度
- Waterfall：卡片圆角/间距、标题 28rpx、描述 24rpx tips；无图色块占位；兼容 `gap` / `borderRadius`（uView 2.0.36 无官方 u-waterfall）
- 文档预览瀑布流示例补图

## 1.6.16

### 继续视觉对齐（Batch 12）
- Collapse / CollapseItem：表头 15px / 内边距 10×15、箭头；正文 14px `#606266`、内边距 12×15；支持 `border` / `isLink` / 禁用态
- Sticky：内容白底包装；可选底部分割；文档吸顶条 44px / 15px 加粗
- ReadMore：正文 15px；展开色主色 `#4B54D9`、14px + 箭头；收起态渐变遮罩；`showHeight` 按 **px**（官方）
- TopTips 文档预览独立：Primary / Success / Warning 色条演示（不再只复用反馈宿主双按钮）

## 1.6.15

### 继续视觉对齐（Batch 11）
- TopTips：全宽语义色条、白字 28rpx、内边距 20rpx/30rpx（主色 `#4B54D9`）
- Loadmore：字号 14px / `#606266`；loading 图标间距 8px；可选两侧横线 `line`（`#E6E8EB`）；兼容 `color`/`fontSize`/`isDot` 等
- IndexList：侧栏 12px、激活主色圆底白字；行高 50px / 15px；字母指示气泡；IndexAnchor 高 32px、底 `#dedede`、字 `#606266` 14px

## 1.6.14

### 继续视觉对齐（Batch 10）
- Toast：默认深底 `#585858`、白字 15px、圆角 4px、内边距 12×20（loading 20）；语义类型用浅底+描边（主色映射 `#4B54D9`）；去掉左侧色条；`max-width: 600rpx`（不用百分比）
- Loading：默认环色 `#c8c9cc`、字号 14px、间距 4px；默认 size 60rpx（约 30px）
- LoadingPopup：深底 `#585858`、白字竖排 loading、圆角 4px、内边距 20
- Dropdown / DropdownItem：菜单 14px、选项 15px / 高 50px，展开主色高亮 `#4B54D9`；面板轻阴影；栏高 40px

## 1.6.13

### 继续视觉对齐（Batch 9）
- Keyboard 车牌：官方四行布局（10/10/10/6），末行「中/英」切换 + 退格；白键 + 灰功能键 + `0 1px 0 #999992`；数字键盘保持 1.6.12 样式
- Modal：圆角 6px、标题 16px 粗体、正文 15px、底栏按钮高 48px / 16px；默认宽度仍为 **80%**（不破坏公开 API）
- Notify：内边距 8px 10px、字号 15px
- SwipeAction：按钮宽 72px、文字 15px 白字；色值映射到主题 token

## 1.6.12

### 继续视觉对齐（Batch 8）
- Keyboard：弹层底 `rgb(214,218,220)`，键区 `rgb(224,228,230)`；白键 + 灰功能键（`rgb(200,202,210)`）+ `0 2px 0 #BBBCBE` 阴影、4px 圆角；工具条白底、取消 `#888`、完成主色、15px
- Calendar 区间：中段改为主色→白 90% 混色（贴近官方 gradient[90]），起止日内侧直角衔接；选中日仍为主色圆角方块白字，今天仅主色字（保持 1.6.10）
- ActionSheet：取消区分隔条 `#eaeaec`；标题/操作项 16px
- CodeInput：格子圆角 4px
- 未改动 1.6.11 Picker 选中行居中与文档弹层去 transform

## 1.6.11

### 修复 Picker 选中行未居中
- 根因：1.6.10 将指示带改为 `height:44px` 并加 `border-top/bottom`，与蒸汽/H5 `picker-view` 吸附及官方「indicator 仅设 height」不一致，选中文字贴在上指示线，多列（省市区）基线错位
- 修复：恢复行高/指示带 **50px**；`indicator-style` **只保留 height**（不加边框/阴影）；item 用同值 `height`+`line-height` 内联样式；联动列变化时 `key` 重挂并对齐 `value`
- 文档预览：弹层打开时取消 phone-inner 的 transform，并让 u-popup 在预览内 absolute 定位，避免指示带错位误判


## 1.6.10

### 视觉微调（Batch 6）
- Search：去掉放大镜填充芯片，恢复官方扁平图标（默认 22）
- Picker / DatetimePicker：选中指示条上下 `#e4e7ed` 分割线，行高 44，取消色 `#909193`，确定用主色
- Calendar：选中日圆角方块主色底白字；今天浅主色底 + 主色字（非粗描边环）
- Rate：间距 4、未选 `#b2b2b2`、选中默认 `#FA3534`（保留自定义图标）
- Upload 空态：浅灰底 `#f4f5f7`、小圆角、相机图标浅灰 `#D3D4D6`

## 1.6.9

### Search 视觉对齐官方
- `u-search`：默认高 32、灰底 `#f2f2f2`；圆角胶囊 / 方形 4px；左侧放大镜浅底芯片；有值时灰色圆形清除钮；右侧「搜索/取消」为纯文字主色 `#4B54D9`
- 禁用态整行淡化；占位 `#909399`、正文 `#303133`
- 文档 Search 预览改为灰底 + 全宽白带分区（基础 / 初始值 / 形状 / 右侧控件 / 禁用 / 点击图标），贴近官方 demo 构图
- Form `labelAlign` 作用于标签文字对齐
- 顺带密度：Slider 未激活轨 `#dadbde`；NumberBox 按钮 60/圆角 8；Upload 角标圆角；Picker/Calendar 工具栏左右 30rpx；Keyboard 灰底与键圆角


## 1.6.8

### 视觉对齐（表单 / 基础组件）
- 亮色中性色贴近官方 uView：正文 `#303133`、次级 `#606266`、提示 `#909399`、描边 `#dadbde` / `#e4e7ed`、页面底 `#f3f4f6`（主色仍为 `#4B54D9`，语义实心色不变）
- Form / FormItem：行高与左右标签节奏、底部分割线、标签 15px
- Input / Field / Textarea / Search：更紧凑高度、8rpx 圆角、Search 默认 `#f2f2f2` / 32 高
- Button 方角 3px（6rpx）；Cell / Tag / Alert / NoticeBar / Empty 密度与圆角贴近官方
- 文档预览：灰底白块 cell-form 布局，手机屏底改为 `#f3f4f6`

# 更新日志

## 1.6.7

- 第三批：表单模块整体对齐官方 uView（公开文档 + Craft Anything 抓取），示例仍在各组件文档页内。
- Form：`borderBottom` / `labelAlign`，暴露 `setRules`（兼容小程序复杂规则场景）。
- FormItem：`leftIcon` / `rightIcon` / `leftIconStyle`、error 插槽、`click`。
- Input：`readonly`、`disabledColor`、`inputAlign`、`fontSize`、`prefixIcon`/`suffixIcon` 与前后插槽、`focus`、`showWordLimit`、`customStyle`，`maxlength` 默认 -1。
- Field / Textarea：补齐只读、对齐、禁用色、确认按钮、字数统计别名等。
- Checkbox / Radio：`size` / `iconSize` / `labelSize` / 颜色相关 props。
- Search：官方别名 `clearabled`，以及 `searchIcon*`、`maxlength`、`height`、`borderColor`、`focus` 等。
- Upload：`width`/`height`/`multiple`/`previewFullImage`/`uploadIcon`/`uploadText`/`name`/`capture`。
- Rate：`gutter` / `minCount`；Slider：`blockStyle`（蒸汽下仅作用于外层，原生滑块样式受限，已在文档注明）。
- 主色仍为 `#4B54D9`；无蓝 focus 环、表单左标签右内容布局保持。


## 1.6.6

- 第二批对照官方 uView：Button / Cell / Steps / Subsection / Tabs 深度封装，NoticeBar 增加无 `@keyframes` 的横向位移跑马灯。
- Button：新增 `loadingMode`、`loadingSize`、`throttleTime`、`customStyle`；细边 `hairline` 实际生效。
- Cell：新增 `disabled`、`center`、`url`、`linkType`、`rightIcon`、`arrowDirection`、`size`、`name`、`stop`，以及 icon/title/label/value/right-icon 插槽。
- Steps：新增 `dot`、`activeIcon`、`inactiveIcon`；list 项支持 `error` / `iconSize`。
- Subsection：新增 `mode`（button/subsection）、`inactiveColor`、`fontSize`、`bold`、`keyName`。
- Tabs：新增 `scrollable`、`lineWidth`、`lineHeight`、`keyName`、样式对象，以及 list 项 `badge` / `disabled`；补充 click/longPress。
- 文档页内预览同步加深；主色仍为 `#4B54D9`。


## 1.6.5

- 对照官方 uView 文档与 Craft Anything 抓取的组件页，完成第一批深度封装：Tag / Badge / Alert / Empty / NoticeBar。
- Tag：新增 `disabled`、`bgColor`、`color`、`borderColor`、`closeColor`、`icon`、`name`、`show`；点击/关闭回传 `name`。
- Badge：新增 `isDot`、`show`、`shape`（circle/horn）、`numberType`（overflow/ellipsis/limit）、`offset`、`inverted`。
- Alert：新增 `effect`（light/dark）、`center`、`fontSize`，以及 `click` 事件。
- Empty：补齐 `textColor`/`textSize`/`iconColor`/`iconSize`/`width`/`height`/`show`/`marginTop`，并扩展 address/coupon/history/page 等 mode。
- NoticeBar：新增 `direction`、`step`、`fontSize`、`duration`、`url`、`linkType`；多条文案按 duration 轮播（蒸汽模式不做 CSS 跑马灯）。
- 文档页右侧预览与 Color 色板改回主题主色 `#4B54D9` 与 1.6 语义色；示例仍放在各组件文档内，不新增独立 demo 列表页。


## 1.6.4

- 评分支持自定义图标：新增 `activeIcon` / `inactiveIcon`，填写 ux-ui 图标名（同 `u-icon` / `ICON_NAMES`）。不传时仍是默认的实心星 / 线型星。
- Rate 文档 Props 与右侧预览增加心形图标示例。视觉主色仍为 `#4B54D9`。


## 1.6.3

- 按组件自身 API 补齐日历、键盘、日期时间、选择器、评分、搜索、步进器、上传、验证码、输入框、文本域、复选框、单选框、开关、滑块、相册等能力，示例都放在对应组件文档页和右侧预览里，不再单独做一套演示列表页。
- 日历新增多个日期、农历、默认日期、最大范围/可选数量、自定义文案等 props；键盘支持车牌号、身份证、隐藏小数点和打乱按键；日期时间支持过滤器、格式化和异步设置（`setValue` / 直接改 `v-model`）。
- 评分增加 `touchable`；搜索增加 `inputAlign` 和左侧图标点击；步进器补齐步长、整数、小数位、禁用长按、异步变更、为零隐藏减少按钮和自定义尺寸颜色。
- 上传支持视频/文件预览和隐藏上传按钮；验证码可用 `uniqueKey` 在离开页面后再进入时保持倒计时；开关支持加载中和异步控制；相册新增信息流模式（头像、标题、摘要、多图 +N）。
- 视觉仍走 1.6 设计规范，主色为 `#4B54D9`，没有改回 uView 蓝。


## 1.6.2

- 登录、注册、个人资料、表单校验、收货地址、意见反馈等表单实战示例并入 Form 表单文档与右侧预览，跟在「基础使用」后面，可在表单组件页内直接查看和操作。完整登录/注册页仍保留在 `/pages/login/login`、`/pages/register/register`，不再作为文档侧栏或首页的独立入口。
- 搜索筛选实战示例并入 Search 搜索文档与预览；设置页实战示例并入 Cell 单元格文档与预览。已去掉文档「实战示例」分组。
- 首页去掉「页面示例：手机号登录 / 注册账号」入口，改为从「打开组件文档」里的 Form 表单查看同一套界面。


## 1.6.1

- 图标改为常用线型风格：引入 [Tabler Icons](https://github.com/tabler/tabler-icons) v3.55.0（MIT License，Copyright (c) 2020-2026 Paweł Kuna）的 outline webfont 子集，放入 `static/ux-icons.ttf`。蒸汽模式用 `@font-face` + `<text>` 直显 Unicode，颜色跟随 `color` / 主题文字色，不写死主色。
- `u-icon` 的旧 `name` 全部保留，并新增常用名与别名（如 `my`、`settings`、`trash`、`unlock`、`copy`、`arrow-right`、`chevron-*`、`close-circle`、`star-fill`、`heart-fill` 等）。完整列表见 Icon 文档或导出的 `ICON_NAMES` / `ICON_GROUPS`。
- 组件里原先用系统字符 / Emoji / `×` `›` `✓` 的图标，已统一改走同一套线型字体，包括导航栏、TabBar、搜索、单元格箭头、按钮、提示、空态、评分（未选中线型星，选中 `star-fill`）、弹层关闭等。
- 文档「查看组件示例 / 打开组件文档」的 Icon 页改为线型图标预览。仍不使用蒸汽模式不支持的 `@keyframes`、`font-variant-numeric` 和 `%` max-width。


## 1.6.0

- 设计语言升级为「现代极简 · 开发者工具风」：中性灰阶打底，单一品牌色强调，细边框 + 小圆角 + 几乎无阴影。完整规范见 `docs/design-spec.md`。
- 新主色 `#4B54D9`（brand-600），覆盖此前默认 `#1a73e8`。Hover `#3940B2`，Active `#282C88`。暗色主色升阶为 `#7E90FB`，品牌按钮为亮底深字（`#7E90FB` + `#090837`）。
- 语义实心色改为 Success `#007137`、Warning `#7C5500`、Danger `#AE1320`、Info `#006495`。遮罩统一为 `rgba(8, 10, 21, 0.48)`。焦点环为 2px + 2px 内偏移。
- 新增基础色阶与语义 token 分层（`libs/tokens.ts`）。组件消费 `--color-*`；`$ux-*` / `--ux-*` 保留为兼容别名。`initUxUI` / `setTheme` / `applyThemeVars` 可切换亮暗并写入整套 token，新增 `setThemeMode('dark' | 'light')`。
- 排版以 14px（28rpx）为 UI 基准；字重仅 400/500/600/700。圆角 xs/sm/md/lg/full = 8/12/16/24/999rpx。边框统一 2rpx（1px），不再使用 0.5px 发丝边。动效 120/180/240ms，缓动 `cubic-bezier(0.2, 0, 0, 1)`。
- 组件配方：Button primary/secondary、Input、Card、Badge/Tag、Toast（左侧 3px 语义色条）、Modal/Popup 已改用新 token。默认触控高度未压矮（按钮仍为 100/80/60/44rpx）。
- 图表默认色板同步新主色与语义色，未改入场动画与标签避让。文档、readme 已更新；版本号 1.6.0。
- 按用户提供的设计规范原文校正色阶与语义映射（实心色为 600 阶；画布为 `#FFFFFF`；暗色主色 hover 为 Brand 300；已删除 11px 档）。

## 1.5.10

- 修正文档：`plainFill` 被误写进 Button 的 Props 表，已移到 Tag 的 API；Button 补上已实现的 `color`、`iconColor`、`loadingText`，Badge 补上 `type`。
- 按通用组件文档约定继续打磨反馈、布局和导航，不只换色板：`u-toast` 成功/失败/警告/信息改为彩色圆形图标，加载为转圈，并兼容 `position`（top / center / bottom）和 `message`；`u-modal` 对齐官方布局，新增兼容的 `asyncClose`、`showConfirmButton`、`buttonReverse`、`confirmButtonShape`、`width`；`u-popup` 新增 `closeable` / `closeIconPos`；`u-action-sheet` 完善描述、禁用、加载项，并新增 `closeOnClickAction` 等。
- `u-navbar` 支持 `leftIcon` / `rightIcon` / `leftIconColor` / `height`；`u-notice-bar` 改用主题浅底；`u-empty` 按类型显示圆形图标底，可在默认插槽放按钮；`u-cell` 补上必填星号显示；`u-skeleton` 增加呼吸动画；`u-tabs` 下划线更接近官方。
- 文档预览拆开并补齐可操作示例：Toast、Modal、Popup、ActionSheet、NoticeBar、Loading、Empty、Cell、Navbar、Tabbar、Tabs、Grid、Swiper 等均可单独查看。表单「基础使用」仍是单元格风格，未改回上置标签。未改图表入场动画、数值标签防重叠和文档预览灵动岛外框。
- 仍未移植：`u-list` / `u-list-item`、`u-parse`、`u-tooltip`、`u-lazy-load`、`u-scroll-list`、`u-loading-page`。主色仍是 `#1a73e8`。

## 1.5.9

- 按通用组件文档约定对齐基础和表单的视觉：语义色改为官方 success `#5ac725`、warning `#f9ae3d`、error `#f56c6c`、info `#909399`，以及文字、占位、边框和浅底；**主色仍是项目默认 `#1a73e8`**，不会改回官方蓝。
- `u-button` 尺寸、3px 圆角、细边、镂空、禁用透明度、信息/默认白底深字，以及警告实心白字，都更接近官方按钮。兼容新增 `color`、`iconColor`、`loadingText`。`u-tag` 方形圆角和字号对齐官方，新增可选 `plainFill` 浅底。`u-badge` 新增可选 `type`。`u-input` / `u-textarea` / `u-field` / `u-form-item` 行高和圆角更紧凑；`u-form-item` 增加 `right` 插槽。表单「基础使用」仍是左侧标签、右侧填写的单元格示例（姓名楼兰、性别、毒橙子、兴趣、简介 0/140、住店时间、绿色验证码、生日、提交/重置）。
- 新增蒸汽模式重实现的 `u-album`（相册）和 `u-notify`（顶部消息通知，API 为 `showNotify` / `hideNotify`）。`u-feedback` 已挂上 `u-notify`。文档预览的色彩、按钮、标签、徽标已换成新色板。未改图表入场动画、数值标签防重叠，也未改文档预览的灵动岛外框。
- 刻意未移植的官方组件：`u-list` / `u-list-item`（不包装 list-item）、`u-parse`（富文本在蒸汽模式下不稳定）、`u-tooltip`、`u-lazy-load`、`u-scroll-list`、`u-loading-page`。`Notify` 与已有 `TopTips` 并存，用法更靠近官方 Notify。


## 1.5.8

- 表单默认按左侧标签、右侧填写的单元格列表来用：`u-form` 的 `labelPosition` 仍默认 `left`，`u-form-item` 行高和分割线更接近 iOS 设置/资料列表；输入框在表单里建议加 `:border="false"`，避免再套一层大圆角盒子。校验失败时仍会显示红字，文本域等带边框的控件还会出现危险色描边。重置字段时会拷贝数组初值，避免爱好等多选无法还原。
- `u-radio` 选中态改为蓝色实心圆加白色对勾；`u-select` 新增可选 `border` / `align`，可在单元格里右对齐并去掉自身底边。`u-code` 新增可选 `bgColor` / `color`，可做成绿色圆角「获取验证码」按钮。
- 文档 Form「基础使用」按该单元格样式重做完整示例（姓名、性别、水果、兴趣爱好、简介、住店时间、验证码、生日，以及蓝色提交 / 红色重置）。资料、地址、注册等实战示例和注册页也改成同一套列表风格；登录页保留独立欢迎区，表单项改为左标签右输入。


## 1.5.7

- 打磨基础与表单组件：`u-input` / `u-textarea` / `u-field` / `u-select` 在 `u-form-item` 校验失败时自动显示危险色边框，也可传入可选 `error`；聚焦边框更明确。文本域圆角与占位字号与输入框对齐，字数到达上限时计数变红。字段补齐聚焦、禁用与占位色。搜索栏聚焦时出现主色描边，禁用态更清晰。
- 步进器在最小/最大值时减弱对应按钮；开关、评分的禁用态，复选/单选的标签字号和点击区域，选择器禁用与错误底边，验证码按钮的可点区域都做了对齐。按钮新增可选 `icon`（图标名同 `u-icon`）。`u-code` 新增可选 `autoStart`（默认 true）：登录发码前可先校验，再手动调用 `start()`。图片空态/失败态带图标说明，头像在图片加载失败时回退到文字。
- 文档新增「实战示例」分组，可在预览里直接操作：登录/验证码、个人资料、搜索筛选、设置页、表单校验、收货地址、意见反馈。基础/表单各组件预览改为独立页，并补上禁用、错误等状态。公开 API 与 `u-` 前缀保持兼容。


## 1.5.6

- `u-charts` 折线、面积、柱状、条形和混合图的数值标签改为自动排布：同一位置会按上下左右避让，相同数值且几乎重合时合并为一个标签，仍然放不下则省略较低优先级的标签（优先保留该类目的最高、最低点），不再用固定错位把字叠在一起。公开 API 不变，`showValue` 默认就会更清晰。
- 文档里 `showValue` 的说明已同步；预览数据未改，打开「折线图」「面积图」即可对照原先会重叠的 12 个月四条系列。


## 1.5.5

- `u-charts` 默认播放入场绘制动画，不必再开 `loading` 才能看到过程。饼图 / 环形 / 玫瑰 / 嵌套环从 12 点沿顺时针转一圈依次展开；折线沿路径描绘，面积跟随铺开；柱状和条形按类目依次生长；雷达按圆周扫过，仪表盘与环形进度沿弧走到目标值。可用 `animation`（默认 true）、`animationDuration`（默认 900ms）关闭或调整时长，改变 `playId` 或调用 `replay()` 可重播。已有的 `loading` / `loadingText` 仍用于真正等待数据的场景：为 true 时显示加载层，数据就绪后设为 false，会接着播放绘制动画而不是整图弹出。
- 文档「Charts 图表」预览以消费分类饼图演示绘制过程，可点「重新播放」；「请求数据时的加载层」仍可点「重新加载」查看加载遮罩。


## 1.5.4

- `u-charts` 新增可选 `loading` / `loadingText`：为 true 时在图表内部显示加载动画（折线/柱状等为起伏柱骨架，饼图/雷达/仪表盘为环形转圈），数据就绪后过渡到图表，不必再自行叠一层。文案默认「加载中」，传空字符串可只保留图形动画。公开 API 其余不变。
- 文档「Charts 图表」预览增加加载过程演示，可点「重新加载」重看动画。


## 1.5.3

- 组件知识库迁入本目录 `docs/`：权威数据为 `docs/docs-data.ts`（含起步指南与全部组件 API），并生成可阅读的 Markdown。拷贝 `uni_modules/ux-ui` 即可带走文档，不必再依赖宿主的 `pages/docs/docs-data.ts`。宿主文档页改为引用这份数据。
- 按当前组件源码重建 Props / Events / Slots / externalClasses。补齐 `text-class`、`value-class`、`right-class`、`content-class`、`field-class`、`title-class`、`icon-class` 等扩展样式类说明；开关默认尺寸等与源码不一致的默认值已更正。1.5.0 接入步骤不变。 文档入口与示例页对齐：按钮补齐 `info` 并统一「主要 / 危险 / 信息」口径，修正 `u-input` 的 `type`、输入框 `placeholder` 等错抄说明，并补上 `showToast` / `showTopTips` 参数表。图表文档同步示例页与源码：补齐 12 个月与 10 项饼图、多系列折线、横向分组/堆叠/百分比、雷达面积、自定义渐变仪表盘和缩放图；更正 `zoomStart` / `zoomWindow` 为类目下标与窗口条数（不是 0–1）；浅色示例改用 `#1a73e8` 默认色板。


## 1.5.2

- App 蒸汽模式请用 HBuilderX 5.38+：5.34 编译 `pages/demo/demo` 会在 uts 插件内部报 `Cannot read properties of undefined (reading 'type')`，同一代码在 5.38 可完整编译并安装到 iOS 模拟器。1.5.0 接入步骤不变。
- 蒸汽 CSS / 滚动：`scroll-view` 的 `scroll-y` / `scroll-x` 改为 `direction`；`u-toast` 的 `max-width: 70%` 改为 `520rpx`；去掉蒸汽不支持的 `font-variant-numeric` 和首页 `min-height: 100%`。
- `ICON_MAP` 的 `user` 加上文本样式选择符，避免「我的」Tab 显示成彩色 Emoji。示例页支持 `tab` / `scroll` / `modal` / `popup` 查询参数，便于模拟器验收。


## 1.5.1

- 视觉打磨：默认主题色提高白字对比度（主色 `#1a73e8`、成功 `#1f8a44`、警告 `#c88800`、危险 `#dc3d3d`、提示 `#6b7280`）。警告实心填充改为深色文字（`onFillText`）。
- 统一字号、圆角与控件高度：正文约 30rpx，圆角 12 / 16 / 24rpx；按钮默认高度 88rpx（约 44pt），输入框、单元格、搜索、标签页、下拉菜单等对齐到同一高度刻度。
- 补齐按压态与细节：按钮按压透明度改为 0.86；开关默认尺寸接近系统开关；徽标、标签、空状态、Toast、卡片、弹窗、分页、返回顶部等间距与圆角更整齐。图表默认色板同步新主色。
- 首页不再使用 Hello 模板配色，改为 ux-ui 引导页。公开 props / 事件 / `u-` 前缀 / 1.5.0 接入步骤不变。


## 1.5.0

- 引入即用：拷贝 `uni_modules/ux-ui` 后，只要 easycom autoscan 未关闭即可直接使用 `<u-*>`。文档补齐四步接入（蒸汽模式、拷贝模块、uni.scss 一行导入主题、App.uvue 调用 `initUxUI`）。
- 主题真正生效：`theme.scss` 只放 `$ux-*` 变量；新增 `index.scss` 在 `page` 上输出 `--ux-*` CSS 变量。组件样式中的硬编码色改为 `var(--ux-*, #{$ux-*})`。`theme` 改为响应式对象；`setTheme` 会同时更新对象和页面 CSS 变量，编译后的类名颜色与 JS 内联颜色都会变。
- 新增 `initUxUI` / `install` / `themeCssVars` / `applyThemeVars`。不挂载 `uni.$u`，原有 `import { setTheme, showToast } from '@/uni_modules/ux-ui/index.ts'` 不变。
- 新增 `u-feedback`，一条标签挂上 toast / top-tips / loading-popup，减少每页样板代码。本仓库示例页和文档预览已改用它。
- 新增可选 `u-config-provider`：把主题 CSS 变量挂在局部根节点，供 `styleIsolation: isolated` 的页面使用。不是跨页 provide/inject。
- 关键组件补充 `externalClasses`（样式隔离 2.0 下可定制内部节点）：`u-button` 的 `text-class`，`u-cell` 的 `value-class` / `right-class`，`u-popup` / `u-modal` 的 `content-class`，`u-input` / `u-textarea` 的 `field-class`，`u-tag` / `u-text` 的 `text-class`，`u-navbar` 的 `title-class`，`u-icon` 的 `icon-class`。公开 props、事件、原有 class 名未改。
- 弹层（`u-popup` / `u-modal` / `u-action-sheet`）本版仍使用页内 `position: fixed` + z-index，以保留 `mode="full"` 并避免微信小程序等端差异。官方更推荐 `page-container`，已在文档写明限制，暂不改实现以免破坏现有示例。
- 文档增加长列表指南：不要把 `list-item` 封装成库组件。补 `license.md`，修正 README 中过时的 1.3.2 版本号和已不存在的 `pages.json.patch.md` 说明。


## 1.4.0

- 按 uView / uView Plus 目录补齐缺失组件（easycom 仍是 `u-` 前缀，无需改 pages.json）。
- 基础：`u-icon`、`u-image`（含懒加载）、`u-text`、`u-fab`、`u-row` / `u-col`。Color 以色板在示例「组件」Tab 展示，不单独做组件。
- 表单：`u-search`、`u-rate`、`u-number-box`、`u-upload`、`u-code`、`u-slider`（包装官方 slider）、`u-keyboard`（数字键盘，底部 u-popup）、`u-select`（单元格触发器，复用已有 u-picker）、轻量 `u-field`（不替代 u-form-item）。
- 数据：`u-circle-progress`（自绘环形进度，不依赖 conic-gradient，也不要求改用 u-charts）、`u-line-progress`、`u-count-down`、`u-count-to`。
- 反馈：`u-action-sheet`、`u-alert`、`u-notice-bar`、`u-top-tips`（`showTopTips`）、`u-collapse` / `u-collapse-item`、`u-swipe-action`、`u-overlay` / `u-mask`、`u-loading-popup`（`showLoadingPopup`）。全屏弹层复用 `u-popup` 的 `mode="full"`。
- 布局：`u-line`、`u-card`、`u-grid` / `u-grid-item`、`u-swiper`（包装官方 swiper）、`u-steps`、`u-time-line` / `u-time-line-item`、`u-skeleton`、`u-sticky`、`u-no-network`、`u-waterfall`（两列按奇偶分配，不做高度测算）。
- 导航：`u-dropdown` / `u-dropdown-item`、`u-back-top`、`u-tabs`、`u-subsection`、`u-index-list` / `u-index-anchor` / `u-index-item`、`u-link`、`u-section`、`u-pagination`。TabsSwiper 在示例中用 `u-tabs` + `u-swiper` 组合演示。
- 其他：`u-code-input`、`u-loadmore`、`u-read-more`、`u-safe-bottom`。提供轻量 `u-transition`（show + fade）。
- 未实现 RootPortal：蒸汽模式没有 DOM Teleport，无法做传送门。
- ConfigProvider 不单独封装：主题继续用 `setTheme`；蒸汽下 provide/inject 跨页不可靠，组件内部的父子 provide 仍可用于栅格、折叠、下拉等。
- `u-sticky` 使用 `position: sticky`。若写在 `scroll-view` 内或目标端不支持，吸顶可能无效，请放在页面滚动容器中验证。
- `ICON_MAP` 增补常用字形，仍不引入字体文件。示例「组件」Tab 按基础 / 表单 / 数据 / 反馈 / 布局 / 导航 / 其他分类，图表 Tab 未改。
- 小幅兼容：`u-popup` 支持 `mode="full"` / `position="full"` 全屏内容区；`u-gap` 增加 `width` 以便行内间距。
- 新增组件知识库文档页 `pages/docs/docs`：宽屏三栏（左导航、中 API 文档、右侧可交互手机预览）。窄屏可收起目录并在文档/预览间切换。用 HBuilderX 运行到浏览器查看。


## 1.3.2

- 调整 `gauge` 仪表盘：270° 马蹄弧（0 在左下 7:30，50 在顶部，100 在右下 4:30）；刻度改到环外侧；默认已完成段为纯亮蓝；未完成段用更亮的中深灰底轨；自定义渐变分段重叠以避免接缝。


## 1.3.1

- `u-charts` 的 `progress` 改为环形进度条（从 12 点顺时针的完整圆环，圆角端点，正中百分比），不再使用马蹄形仪表盘或横向分类条。马蹄仪表盘仍由独立的 `gauge` 类型提供。


## 1.3.0

- `u-charts` 新增分组/堆叠/百分比柱及其横向类型：`group`、`stack`、`percent`（别名 `stack-percent`）、`group-hbar`、`stack-hbar`、`percent-hbar`；也可用 `bar` / `hbar` + `stackMode`。
- 点击/点按类目显示深色圆角 tooltip（类别名 + 各系列值）。绑定 canvas 的 `@touchstart` / `@touchmove` / `@touchend` 与 `@tap` / `@click`（Web 另有鼠标事件）。
- 新增缩放：`dataZoom` / `enableScroll` / `zoomStart` / `zoomWindow`，支持左右拖拽平移与底部窗口指示条；双指缩放为尽力而为，窗口大小也可用 prop 固定。
- 新增仪表盘 `gauge`（马蹄形弧、刻度、指针、自定义渐变色）与雷达 `radar` / `radar-area`。
- 示例页追加「分组 / 堆叠柱」「缩放图」「仪表盘」「雷达图」四个暗色区块，保留既有示例。


## 1.2.0

- 扩展 `u-charts` 图表类型：在原有 `line` / `bar` / `pie` 之上新增 `ring`（环形）、`rose`（玫瑰）、`nest`（嵌套环，别名 `nested-ring`）、`progress`（进度）、`area`（面积）、`column`（竖向柱状图别名）、`mix`（柱折混合）、`hbar`（水平条形图）。
- 新增 `theme`（`light` 默认 / `dark`）、`title`、`legend`、`xAxis` / `yAxis`（轴名称与数值上限）。暗色主题贴近深色卡片示例。
- 饼图支持外侧折线标签（名称 + 百分比）；折线为空心圆点并可在点旁标值；柱状图为圆角渐变柱，柱顶标值。
- 示例页按「饼图系列 / 折线图 / 柱状图系列」分块，并用 Tab 切换各分类；保留第一批与第二批其它示例。


## 1.1.0

- 新增通用选择器 `u-picker`（底部弹层 + picker-view，支持多列与联动列）。
- 新增日期时间 `u-datetime-picker`（date / time / datetime / year-month）。
- 新增月历 `u-calendar`（单日与区间）。
- 新增省市区 `u-region-picker`，内置中国行政区划数据（china-area-data@5.0.1）。
- 新增表格 `u-table`（列配置、边框、对齐、横向滚动、定高后表头不随表体竖向滚动）。
- 新增图表 `u-charts`（Canvas 2d 自绘折线 / 柱状 / 饼图，不依赖 ECharts）。

## 1.0.0

- 首批组件：u-button、u-input、u-textarea、u-form、u-form-item、u-cell、u-cell-group、u-popup、u-toast、u-modal、u-navbar、u-tabbar、u-tabbar-item、u-tag、u-loading、u-badge、u-switch、u-checkbox、u-checkbox-group、u-radio、u-radio-group、u-divider、u-empty、u-avatar、u-gap。
- 提供主题变量（theme.scss / libs/theme.ts）与 showToast API。
