export type DocPropRow = {
  name: string
  type: string
  defaultValue: string
  desc: string
}
export type DocEventRow = {
  name: string
  desc: string
}
export type DocSlotRow = {
  name: string
  desc: string
}
export type DocClassRow = {
  name: string
  desc: string
}
export type DocSection = {
  title: string
  props: DocPropRow[]
  events: DocEventRow[]
  slots: DocSlotRow[]
  externalClasses: DocClassRow[]
}
export type DocItem = {
  id: string
  name: string
  group: string
  title: string
  desc: string
  usage: string
  notes: string
  sections: DocSection[]
}
export type DocGroup = {
  title: string
  items: DocItem[]
}

export const DOC_GROUPS: DocGroup[] = [
  {
    title: "起步",
    items: [
      {
        id: "intro",
        name: "介绍",
        group: "起步",
        title: "介绍",
        desc: "ux-ui 是面向 uni-app x 蒸汽模式的自研 UI 组件库。所有组件均为独立实现，不依赖任何第三方组件库。当前版本 1.6.26。请在顶部打开「组件」，在左侧点具体组件，即可查看该组件的 Props、Events、Slots 和 externalClasses。右侧手机框是可交互的真实组件，不是截图。",
        usage: "// 1. 把 uni_modules/ux-ui 拷到目标项目\n// 2. 在项目根目录 uni.scss 末尾导入主题（默认主色 #2A63D4）\n@import \"@/uni_modules/ux-ui/index.scss\";\n\n// 3. 在 App.uvue 里初始化\nimport { initUxUI } from '@/uni_modules/ux-ui/index.ts'\nonLaunch(() => {\n  initUxUI()\n})\n\n// 4. 页面里直接写组件；需要命令式提示时加上反馈宿主\n<u-button text=\"主要按钮\" type=\"primary\"></u-button>\n<u-feedback></u-feedback>",
        notes: "蒸汽模式没有 DOM Teleport，因此不做 RootPortal。主题请在 uni.scss 导入 index.scss，并在 App.uvue 调用 initUxUI()；运行时用 setTheme。局部隔离页面可用可选组件 u-config-provider。Color 不是独立组件，见「Color 色彩」。",
        sections: [
        ]
      },
      {
        id: "install",
        name: "安装与引入",
        group: "起步",
        title: "安装与引入",
        desc: "把完整的 uni_modules/ux-ui 目录拷到目标 uni-app x 蒸汽模式项目即可。组件符合 easycom 目录规范，pages.json 只要没关闭 autoscan，就可以直接写 <u-button>，不必手写 easycom.custom。再在 uni.scss 导入主题、在 App.uvue 调用 initUxUI()，需要命令式提示时在页面放一行 <u-feedback>。",
        usage: "// 1) 拷贝 uni_modules/ux-ui 到项目\n// 2) uni.scss 末尾导入主题。内置默认主色是 #2A63D4，如需覆盖可先写：\n// $ux-color-primary: #007aff;\n@import \"@/uni_modules/ux-ui/index.scss\";\n\n// 3) App.uvue\nimport { initUxUI } from '@/uni_modules/ux-ui/index.ts'\nonLaunch(() => {\n  initUxUI()\n})\n\n// 4) 页面里直接用组件；命令式 API 先放宿主\n<u-button text=\"确定\" type=\"primary\"></u-button>\n<u-feedback></u-feedback>\n\nimport { showToast, setTheme } from '@/uni_modules/ux-ui/index.ts'\nsetTheme({ mode: 'dark' }) // 切换暗色\nsetTheme({ colorPrimary: '#007aff' }) // 示例：覆盖默认主色 #2A63D4\nshowToast({ title: '操作成功', type: 'success' })\n\n// 仅当关闭了 easycom.autoscan，或要和其它 u- 库区分时，才需要：\n\"easycom\": {\n  \"autoscan\": true,\n  \"custom\": {\n    \"^u-(.*)\": \"@/uni_modules/ux-ui/components/u-$1/u-$1.uvue\"\n  }\n}",
        notes: "v-model 一律使用 modelValue + update:modelValue。不要同时引入其它同样以 u- 开头的组件库，easycom 会冲突；如需共存，用上面的 custom 规则把 u- 明确指到 ux-ui，或给另一套库改前缀。本库不改 u- 前缀。弹层仍是页内 fixed + z-index（尚未改写成 page-container，以保持全屏 mode 与各端兼容）。样式以 rpx 为主；本知识库文档页的左中右外壳在宽屏上使用 px。请用 HBuilderX 将项目运行到浏览器，宽屏（建议 ≥ 1100px）即可看到三栏布局。",
        sections: [
        ]
      },
      {
        id: "feedback-host",
        name: "反馈宿主",
        group: "起步",
        title: "u-feedback 反馈宿主",
        desc: "蒸汽模式没有 DOM Teleport，showToast / showTopTips / showLoadingPopup 必须在当前页挂载对应组件，否则会回退到 uni.showToast 等原生提示。u-feedback 把 u-toast、u-top-tips、u-loading-popup 合成一个标签，放在页面根节点末尾即可。",
        usage: "<template>\n  <view>\n    <u-button text=\"提示\" @click=\"onOk\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast, showTopTips, showLoadingPopup, hideLoadingPopup } from '@/uni_modules/ux-ui/index.ts'\nconst onOk = () => {\n  showToast({ title: '操作成功', type: 'success' })\n}\n</script>",
        notes: "本示例页和文档预览已改用 u-feedback。不要指望把宿主只放在 App.uvue 里就对所有页面生效（App 模板不会覆盖在每个页面之上）。没有宿主时 API 仍可调用，但会走原生兜底，样式更简单。",
        sections: [
          {
            title: "说明",
            props: [
              { name: "—", type: "—", defaultValue: "—", desc: "无需传 props，内部自动挂载三个反馈组件" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "config-provider",
        name: "主题容器",
        group: "起步",
        title: "u-config-provider 主题容器",
        desc: "可选根节点，把当前 theme 写成 CSS 变量挂在本节点上，子组件可以继承。日常主题仍靠 uni.scss 的 page 变量和 initUxUI / setTheme。仅当页面 styleIsolation 为 isolated，或只想在局部覆盖主题时再使用。",
        usage: "<u-config-provider>\n  <u-button text=\"主按钮\" type=\"primary\"></u-button>\n</u-config-provider>\n\n<script setup lang=\"ts\">\nimport { setTheme } from '@/uni_modules/ux-ui/index.ts'\nsetTheme({ mode: 'dark' }) // 切换暗色\nsetTheme({ colorPrimary: '#007aff' }) // 示例：覆盖默认主色 #2A63D4\n</script>",
        notes: "这不是跨页 provide/inject，也不能替代 initUxUI。它只解决「变量挂在哪一层」的问题。",
        sections: [
          {
            title: "Slots",
            props: [
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "list-view-guide",
        name: "长列表指南",
        group: "起步",
        title: "长列表指南（u-list / list-view）",
        desc: "日常列表请优先使用本库 u-list + u-list-item（scroll-view 封装，安装即可用）。若需要 uni-app x 原生 list-view 的极端复用性能，请在页面内直接写 list-view/list-item（二者必须同文件且第一组 v-for 带 :key），不要再包一层自定义组件。",
        usage: "<!-- 推荐：u-list（安装即用） -->\n<u-list height=\"400\" @scrolltolower=\"loadMore\">\n  <u-list-item v-for=\"item in list\" :key=\"item.id\" :anchor=\"item.id\">\n    <u-cell :title=\"item.title\" :value=\"item.value\" :is-link=\"true\"></u-cell>\n  </u-list-item>\n</u-list>\n\n<!-- 极端性能：页面内原生 list-view -->\n<list-view class=\"list\">\n  <list-item v-for=\"item in list\" :key=\"item.id\">\n    <u-cell :title=\"item.title\" :value=\"item.value\" :is-link=\"true\"></u-cell>\n  </list-item>\n</list-view>\n\n<script setup lang=\"ts\">\nconst list = ref([\n  { id: '1', title: '标题一', value: '详情' },\n  { id: '2', title: '标题二', value: '详情' }\n])\n</script>",
        notes: "u-list 适合安装即用与文档预览；蒸汽下无 nvue 级虚拟列表（preLoadScreen 不生效）。超长通讯录/信息流若卡顿，改用页面级 list-view。下拉刷新请用所在端 refresher。横向列表用 u-scroll-list。",
        sections: [
        ]
      },
      {
        id: "theme-colors",
        name: "主题配色",
        group: "起步",
        title: "主题配色与设计 token",
        desc: "一整套可直接落地的配色：品牌蓝 + 冷调中性灰 + 成功 / 警告 / 危险 / 信息四种状态色，每种色阶均为 12 阶（25 起、950 止）。基础色阶与语义层分离：组件只消费 --color-* 语义变量，亮暗主题各一套映射。实心统一 600 阶，暗色实心统一 400 阶配 950 深字（白字在 400 阶只有 3:1）。完整配比见 docs/design-spec.md。",
        usage: "<template>\n  <view class=\"page\">\n    <u-button :text=\"mode === 'dark' ? '切换亮色' : '切换暗色'\" @click=\"toggleMode\"></u-button>\n    <u-button text=\"主色换成品牌 600\" @click=\"applyBrand\"></u-button>\n    <u-card title=\"当前主题\" :sub-title=\"mode + ' / ' + brandColor\"></u-card>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { paletteBrand, getThemeMode, setTheme } from '@/uni_modules/ux-ui/index.ts'\n\nconst mode = ref<'light' | 'dark'>('light')\nconst brandColor = ref('')\n\n// onLoad：只读本地偏好，页面里不出现任何 hex\nonLoad(() => {\n  const saved = String(uni.getStorageSync('ux-theme') ?? '')\n  if (saved === 'dark' || saved === 'light') mode.value = saved\n  brandColor.value = paletteBrand['600']\n})\n\n// onReady：首帧渲染后再落主题，避免闪白\nonReady(() => {\n  setTheme({ mode: mode.value, colorPrimary: brandColor.value })\n})\n\n// onShow：其他页面可能改过主题，回到本页同步一次\nonShow(() => {\n  mode.value = getThemeMode()\n})\n\nconst toggleMode = () => {\n  mode.value = mode.value === 'dark' ? 'light' : 'dark'\n  uni.setStorageSync('ux-theme', mode.value)\n  setTheme({ mode: mode.value })\n}\n\n// 动态赋值：主色直接取色阶 token，不在页面里写死色值\nconst applyBrand = () => {\n  brandColor.value = paletteBrand['600']\n  setTheme({ colorPrimary: brandColor.value })\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n</style>",
        notes: "编译期改默认色：在 uni.scss 里先覆盖 $ux-color-primary 等变量，再 @import \"@/uni_modules/ux-ui/index.scss\"；页面内改色统一走 setTheme，色值从 paletteBrand / paletteInfo 等 token 取，不写死 hex。用色比例按 80/15/5：80% 面积用中性灰，15% 用品牌浅底，5% 用品牌实心；一屏最多一个主色实心按钮。语义色只表达状态，不做装饰；标签用浅底 + 深字组合。深色模式下实心按钮不要用白字，改用 --color-on-primary。",
        sections: [
          {
            title: "品牌蓝 Brand",
            props: [
              { name: "brand-25", type: "hex", defaultValue: "#F7F9FE", desc: "最浅底色，接近页面白" },
              { name: "brand-50", type: "hex", defaultValue: "#F2F6FD", desc: "选中行、浅提示底" },
              { name: "brand-100", type: "hex", defaultValue: "#E5EDFB", desc: "悬停浅底" },
              { name: "brand-200", type: "hex", defaultValue: "#CCDCF8", desc: "浅底描边、Tag 描边" },
              { name: "brand-300", type: "hex", defaultValue: "#A6C2F1", desc: "暗色弱化文字、暗色 hover" },
              { name: "brand-400", type: "hex", defaultValue: "#75A0E7", desc: "暗色主色（7.31:1）" },
              { name: "brand-500", type: "hex", defaultValue: "#477FDD", desc: "焦点环" },
              { name: "brand-600", type: "hex", defaultValue: "#2A63D4", desc: "亮色主色，白字 5.48:1" },
              { name: "brand-700", type: "hex", defaultValue: "#2150AF", desc: "主色 hover、链接文字（7.40:1）" },
              { name: "brand-800", type: "hex", defaultValue: "#1A408A", desc: "主色按下" },
              { name: "brand-900", type: "hex", defaultValue: "#142F65", desc: "暗色选中底、暗色浅底" },
              { name: "brand-950", type: "hex", defaultValue: "#0B1B3C", desc: "暗色实心上的文字" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          },
          {
            title: "中性灰 Neutral",
            props: [
              { name: "neutral-25", type: "hex", defaultValue: "#FBFCFE", desc: "最浅分区底" },
              { name: "neutral-50", type: "hex", defaultValue: "#F6F9FC", desc: "页面分区、表头" },
              { name: "neutral-100", type: "hex", defaultValue: "#EEF2F7", desc: "输入框内衬、禁用底" },
              { name: "neutral-200", type: "hex", defaultValue: "#E3E8EE", desc: "默认描边（装饰级）" },
              { name: "neutral-300", type: "hex", defaultValue: "#CBD4E0", desc: "强描边、禁用文字" },
              { name: "neutral-400", type: "hex", defaultValue: "#9AA6B5", desc: "占位文字" },
              { name: "neutral-500", type: "hex", defaultValue: "#66717F", desc: "辅助文字 4.56:1" },
              { name: "neutral-600", type: "hex", defaultValue: "#505C6B", desc: "次要文字 6.63:1" },
              { name: "neutral-700", type: "hex", defaultValue: "#3A4552", desc: "暗色强描边" },
              { name: "neutral-800", type: "hex", defaultValue: "#232A33", desc: "暗色分区" },
              { name: "neutral-900", type: "hex", defaultValue: "#131820", desc: "亮色正文 17:1" },
              { name: "neutral-950", type: "hex", defaultValue: "#08090A", desc: "暗色页面底" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          },
          {
            title: "语义色（实心 600，白字）",
            props: [
              { name: "Success", type: "hex", defaultValue: "#0E7A47", desc: "浅底 #EFFAF3 / 文字 #0B6139 / 白字 5.39:1" },
              { name: "Warning", type: "hex", defaultValue: "#B45B00", desc: "浅底 #FFF8EC / 文字 #6B3500 / 白字 4.73:1" },
              { name: "Danger", type: "hex", defaultValue: "#C9353A", desc: "浅底 #FEF4F3 / 文字 #C9353A / 白字 5.18:1" },
              { name: "Info", type: "hex", defaultValue: "#0E7490", desc: "独立青蓝：浅底 #E7F8FD / 文字 #0C5D74 / 白字 5.34:1" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          },
          {
            title: "亮色语义 token",
            props: [
              { name: "--color-bg-canvas", type: "color", defaultValue: "#FFFFFF", desc: "页面底色" },
              { name: "--color-bg-surface", type: "color", defaultValue: "#FFFFFF", desc: "卡片、导航、弹层" },
              { name: "--color-bg-subtle", type: "color", defaultValue: "#F6F9FC", desc: "分区、表头" },
              { name: "--color-bg-muted", type: "color", defaultValue: "#EEF2F7", desc: "按下态、代码块底" },
              { name: "--color-border", type: "color", defaultValue: "#E3E8EE", desc: "默认描边、分隔线" },
              { name: "--color-text", type: "color", defaultValue: "#131820", desc: "标题、正文" },
              { name: "--color-text-secondary", type: "color", defaultValue: "#505C6B", desc: "次要说明、表单标签" },
              { name: "--color-text-muted", type: "color", defaultValue: "#66717F", desc: "时间戳、辅助元信息" },
              { name: "--color-primary", type: "color", defaultValue: "#2A63D4", desc: "主按钮、选中态、链接" },
              { name: "--color-primary-subtle", type: "color", defaultValue: "#F2F6FD", desc: "选中行、轻提示底" },
              { name: "--color-on-primary", type: "color", defaultValue: "#FFFFFF", desc: "品牌实底上的文字" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          },
          {
            title: "暗色语义 token",
            props: [
              { name: "--color-bg-canvas", type: "color", defaultValue: "#08090A", desc: "暗色页面底" },
              { name: "--color-bg-surface", type: "color", defaultValue: "#141517", desc: "暗色卡片、顶栏" },
              { name: "--color-bg-subtle", type: "color", defaultValue: "#131820", desc: "暗色分区" },
              { name: "--color-border", type: "color", defaultValue: "#262728", desc: "暗色描边" },
              { name: "--color-text", type: "color", defaultValue: "#F2F3F5", desc: "暗色正文 18:1" },
              { name: "--color-text-secondary", type: "color", defaultValue: "#B7BCC4", desc: "暗色次要文字" },
              { name: "--color-text-muted", type: "color", defaultValue: "#8A9098", desc: "暗色辅助文字 6.49:1" },
              { name: "--color-primary", type: "color", defaultValue: "#75A0E7", desc: "暗色主色（文字 / 图标）" },
              { name: "--color-on-primary", type: "color", defaultValue: "#0B1B3C", desc: "暗色实心按钮上的深字" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          },
          {
            title: "排版、圆角与间距",
            props: [
              { name: "--text-body", type: "size", defaultValue: "28rpx / 44rpx", desc: "UI 基准字号与行高（14px）" },
              { name: "--text-h5", type: "size", defaultValue: "36rpx / 52rpx", desc: "卡片标题" },
              { name: "--text-sm", type: "size", defaultValue: "26rpx / 40rpx", desc: "辅助说明" },
              { name: "--radius-sm", type: "size", defaultValue: "12rpx", desc: "按钮、输入框（6px）" },
              { name: "--radius-md", type: "size", defaultValue: "16rpx", desc: "代码块、小卡片（8px）" },
              { name: "--radius-lg", type: "size", defaultValue: "24rpx", desc: "卡片、弹层（12px）" },
              { name: "--space-2", type: "size", defaultValue: "16rpx", desc: "紧凑间距（8px）" },
              { name: "--space-4", type: "size", defaultValue: "32rpx", desc: "常规间距（16px）" },
              { name: "--shadow-sm", type: "shadow", defaultValue: "0 2rpx 4rpx rgba(11,14,20,.06)", desc: "卡片默认阴影，暗色另有映射" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          }
        ]
      }
    ]
  },
  {
    title: "基础",
    items: [
      {
        id: "color",
        name: "Color 色彩",
        group: "基础",
        title: "Color 色彩",
        desc: "Color 不是独立组件。编译期在 uni.scss 覆盖 $ux-* 并导入 index.scss，会写入 page 上的 --color-* 语义变量以及兼容的 --ux-* 别名。组件消费语义 token。运行时 setTheme / setThemeMode 会同时更新响应式 theme 对象和页面 CSS 变量，可切换亮/暗并写入整套 token。请先在 App.uvue 调用 initUxUI()。Canvas 图表仍读取 theme 的十六进制色值。完整色阶与配方见 docs/design-spec.md。",
        usage: "import { theme, setTheme, setThemeMode, typeColor } from '@/uni_modules/ux-ui/index.ts'\n\n// 当前默认色\n// colorPrimary: #2A63D4\n// colorSuccess: #0E7A47\n// colorWarning: #B45B00\n// colorError: #C9353A\n// colorInfo: #0E7490\n\nsetThemeMode('dark')\nsetTheme({ colorPrimary: '#2A63D4' })\nconst color = typeColor('primary')",
        notes: "不要把 Color 当成 <u-color> 去用。右侧预览仅展示当前主题色板。setTheme({ mode: 'dark' }) 或 setThemeMode('dark') 切换暗色。页面若设置 styleIsolation 为 isolated，请用 u-config-provider 包裹页面内容。",
        sections: [
        ]
      },
      {
        id: "icon",
        name: "Icon 图标",
        group: "基础",
        title: "Icon 图标",
        desc: "图标组件。字形来自 Tabler Icons（MIT）线型+实心子集字体，蒸汽模式用 @font-face + text 直显。name 使用映射表中的键（含 *-fill 实心名）。每个内置图标带稳定 class：u-icon-{name}。线型与实心都跟随 color。",
        usage: "<view style=\"flex-direction: row; flex-wrap: wrap; align-items: center;\">\n<u-icon name=\"home\" size=\"40\"></u-icon>\n<u-icon name=\"home-fill\" size=\"40\" color=\"#2A63D4\"></u-icon>\n<u-icon name=\"search\" size=\"40\"></u-icon>\n<u-icon name=\"user-fill\" size=\"40\" color=\"#2A63D4\"></u-icon>\n<u-icon name=\"heart-fill\" size=\"40\" color=\"#AE1320\"></u-icon>\n<u-icon name=\"star-fill\" size=\"40\" color=\"#7C5500\"></u-icon>\n<u-icon name=\"cart-fill\" size=\"40\" color=\"#2A63D4\"></u-icon>\n<u-icon name=\"bell-fill\" size=\"40\" color=\"#AE1320\"></u-icon>\n<u-icon name=\"like-fill\" size=\"40\" color=\"#2A63D4\"></u-icon>\n<u-icon name=\"success-fill\" size=\"40\" color=\"#007137\"></u-icon>\n</view>",
        notes: "完整名称见预览分组。点击图标复制 class，格式为 u-icon-{name}（如 u-icon-camera、u-icon-home-fill）。名称以 -fill 结尾的是实心图标，可用 color 任意着色。loading 为静态线型（蒸汽模式不用 keyframes）。未传 color 时跟随主题文字色。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "name", type: "string", defaultValue: "''", desc: "图标名称，如 home / home-fill / cart-fill。未命中映射时直接显示传入的字符" },
              { name: "size", type: "[string,number]", defaultValue: "32", desc: "尺寸，纯数字默认单位为 rpx" },
              { name: "color", type: "string", defaultValue: "''", desc: "颜色，线型/实心均生效（currentColor），默认跟随主题文字色" },
              { name: "bold", type: "boolean", defaultValue: "false", desc: "自定义字符时是否加粗；线型字体图标会忽略，以免伪粗体发糊" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
            ],
            externalClasses: [
              { name: "icon-class", desc: "内部图标文字的扩展样式类。用法：icon-class=\"your-class\"。" }
            ]
          }
        ]
      },
      {
        id: "button",
        name: "Button 按钮",
        group: "基础",
        title: "Button 按钮",
        desc: "按钮。配色六种：默认 default、主要 primary、成功 success、警告 warning、危险 error、信息 info。另有尺寸、镂空、加载、禁用、细边、块级和圆角。点击触发 click。",
        usage: "<u-button text=\"主要按钮\" type=\"primary\"></u-button>\n<u-button text=\"成功\" type=\"success\"></u-button>\n<u-button text=\"警告\" type=\"warning\"></u-button>\n<u-button text=\"危险\" type=\"error\"></u-button>\n<u-button text=\"信息\" type=\"info\"></u-button>\n<u-button text=\"默认\" type=\"default\"></u-button>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "type", type: "string", defaultValue: "'default'", desc: "主题：default / primary / success / warning / error / info（兼容官方 info）" },
              { name: "size", type: "string", defaultValue: "'normal'", desc: "尺寸：large / normal / small / mini" },
              { name: "plain", type: "boolean", defaultValue: "false", desc: "是否镂空" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "是否加载中" },
              { name: "loadingText", type: "string", defaultValue: "''", desc: "加载中文字" },
              { name: "loadingMode", type: "string", defaultValue: "'spinner'", desc: "加载图标风格（蒸汽模式均为旋转环）" },
              { name: "loadingSize", type: "string | number", defaultValue: "15", desc: "加载图标大小，单位 px" },
              { name: "shape", type: "string", defaultValue: "'square'", desc: "形状：square / circle" },
              { name: "block", type: "boolean", defaultValue: "false", desc: "是否通栏" },
              { name: "hairline", type: "boolean", defaultValue: "false", desc: "是否细边框" },
              { name: "text", type: "string", defaultValue: "''", desc: "按钮文字" },
              { name: "icon", type: "string", defaultValue: "''", desc: "左侧图标名" },
              { name: "iconColor", type: "string", defaultValue: "''", desc: "图标颜色" },
              { name: "color", type: "string", defaultValue: "''", desc: "自定义颜色，可覆盖主题" },
              { name: "hover", type: "boolean", defaultValue: "true", desc: "是否开启按压态" },
              { name: "throttleTime", type: "string | number", defaultValue: "300", desc: "防连点节流，单位 ms；显式传 0 可关闭" },
              { name: "customStyle", type: "object", defaultValue: "{}", desc: "合并到根节点的自定义样式对象" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
              { name: "text-class", desc: "内部文字节点的扩展样式类。用法：text-class=\"your-class\"，并在页面样式中定义该类。" }
            ]
          }
        ]
      },
      {
        id: "text",
        name: "Text 文本",
        group: "基础",
        title: "Text 文本",
        desc: "文本组件。可设置类型色、字号、粗细、对齐和行数裁切。所有可见文字仍渲染在内部的 text 节点上，符合蒸汽模式约束。",
        usage: "<u-text text=\"主标题\" :bold=\"true\" size=\"32\"></u-text>\n<u-text text=\"辅助说明文字\" type=\"info\" size=\"24\" :lines=\"1\"></u-text>",
        notes: "lines 裁切依赖端上的多行省略能力，个别端可能只表现为普通换行。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "type", type: "string", defaultValue: "''", desc: "主题类型，如 primary / success / warning / error / info" },
              { name: "size", type: "[string,number]", defaultValue: "28", desc: "尺寸" },
              { name: "color", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "bold", type: "boolean", defaultValue: "false", desc: "是否加粗" },
              { name: "align", type: "string", defaultValue: "'left'", desc: "对齐方式" },
              { name: "decoration", type: "string", defaultValue: "'none'", desc: "文字装饰，如 underline" },
              { name: "lines", type: "number", defaultValue: "0", desc: "最大行数，超出裁切；0 为不限制" },
              { name: "lineHeight", type: "[string,number]", defaultValue: "''", desc: "行高" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
            ],
            externalClasses: [
              { name: "text-class", desc: "内部文字节点的扩展样式类。用法：text-class=\"your-class\"，并在页面样式中定义该类。" }
            ]
          }
        ]
      },
      {
        id: "image",
        name: "Image 图片",
        group: "基础",
        title: "Image 图片",
        desc: "对官方 image 的封装。支持宽高、圆角、裁剪模式、懒加载；加载失败时显示占位。清单中的 LazyLoad 已并进本组件的 lazyLoad。",
        usage: "<u-image src=\"/static/logo.png\" width=\"200\" height=\"200\" :radius=\"12\" :lazy-load=\"true\" error-text=\"加载失败\"></u-image>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "src", type: "string", defaultValue: "''", desc: "图片地址" },
              { name: "mode", type: "string", defaultValue: "'aspectFill'", desc: "图片裁剪模式，同官方 image" },
              { name: "width", type: "[string,number]", defaultValue: "200", desc: "宽度" },
              { name: "height", type: "[string,number]", defaultValue: "200", desc: "高度" },
              { name: "radius", type: "[string,number]", defaultValue: "0", desc: "圆角" },
              { name: "lazyLoad", type: "boolean", defaultValue: "true", desc: "是否懒加载" },
              { name: "errorText", type: "string", defaultValue: "''", desc: "加载失败时的占位文字（优先于 retryText）" },
              { name: "retryOnError", type: "boolean", defaultValue: "true", desc: "加载失败时点击错误态是否自动重试加载" },
              { name: "retryText", type: "string", defaultValue: "'加载失败，点击重试'", desc: "开启 retryOnError 时的失败提示文案" }
            ],
            events: [
              { name: "click", desc: "点击时触发（失败重试态点击仅触发 retry）" },
              { name: "error", desc: "加载失败时触发" },
              { name: "load", desc: "加载成功时触发" },
              { name: "retry", desc: "点击失败态重试加载时触发，参数 { src, count }" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "avatar",
        name: "Avatar 头像",
        group: "基础",
        title: "Avatar 头像",
        desc: "头像。可显示图片或文字，支持圆形与尺寸。",
        usage: "<u-avatar text=\"UX\" size=\"large\" shape=\"circle\"></u-avatar>\n<u-avatar src=\"/static/logo.png\" size=\"default\"></u-avatar>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "src", type: "string", defaultValue: "''", desc: "图片地址" },
              { name: "size", type: "[string,number]", defaultValue: "'default'", desc: "尺寸" },
              { name: "shape", type: "string", defaultValue: "'circle'", desc: "形状" },
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" },
              { name: "color", type: "string", defaultValue: "'#ffffff'", desc: "颜色" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "tag",
        name: "Tag 标签",
        group: "基础",
        title: "Tag 标签",
        desc: "标签。支持主题类型、镂空、尺寸和可关闭。",
        usage: "<u-tag text=\"组件库\" type=\"primary\"></u-tag>\n<u-tag text=\"蒸汽模式\" type=\"success\" :plain=\"true\" :closable=\"true\" @close=\"onClose\"></u-tag>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string | number", defaultValue: "''", desc: "标签文字" },
              { name: "type", type: "string", defaultValue: "'primary'", desc: "主题：primary / success / warning / error / info" },
              { name: "plain", type: "boolean", defaultValue: "false", desc: "是否镂空" },
              { name: "plainFill", type: "boolean", defaultValue: "false", desc: "镂空时是否浅底填充" },
              { name: "size", type: "string", defaultValue: "'medium'", desc: "尺寸：large / medium / mini" },
              { name: "shape", type: "string", defaultValue: "'square'", desc: "形状：square / circle" },
              { name: "closable", type: "boolean", defaultValue: "false", desc: "是否显示关闭图标" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "clickable", type: "boolean", defaultValue: "false", desc: "是否开启标签按下态反馈" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "自定义背景色" },
              { name: "color", type: "string", defaultValue: "''", desc: "自定义文字颜色" },
              { name: "borderColor", type: "string", defaultValue: "''", desc: "自定义边框颜色" },
              { name: "closeColor", type: "string", defaultValue: "''", desc: "关闭图标颜色" },
              { name: "icon", type: "string", defaultValue: "''", desc: "左侧图标名（同 u-icon）" },
              { name: "name", type: "string | number", defaultValue: "''", desc: "点击/关闭回调标识" },
              { name: "show", type: "boolean", defaultValue: "true", desc: "是否显示" }
            ],
            events: [
              { name: "click", desc: "点击时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
            ],
            externalClasses: [
              { name: "text-class", desc: "内部文字节点的扩展样式类。用法：text-class=\"your-class\"，并在页面样式中定义该类。" }
            ]
          }
        ]
      },
      {
        id: "badge",
        name: "Badge 徽标",
        group: "基础",
        title: "Badge 徽标",
        desc: "徽标。可显示数字、封顶值或小红点，常与头像、图标叠放。",
        usage: "<view style=\"position: relative; width: 80rpx; height: 80rpx;\">\n  <u-avatar text=\"A\"></u-avatar>\n  <u-badge :value=\"8\" :absolute=\"true\"></u-badge>\n</view>\n<u-badge :dot=\"true\" :absolute=\"false\"></u-badge>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "value", type: "string | number", defaultValue: "''", desc: "徽标内容" },
              { name: "max", type: "number | string", defaultValue: "99", desc: "封顶值，配合 numberType 使用" },
              { name: "dot / isDot", type: "boolean", defaultValue: "false", desc: "是否只显示圆点（isDot 为兼容别名）" },
              { name: "showZero", type: "boolean", defaultValue: "false", desc: "值为 0 时是否显示" },
              { name: "show", type: "boolean", defaultValue: "true", desc: "是否显示组件" },
              { name: "type", type: "string", defaultValue: "'error'", desc: "主题：error / warning / success / primary / info" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色，优先于 type" },
              { name: "color", type: "string", defaultValue: "''", desc: "文字颜色" },
              { name: "shape", type: "string", defaultValue: "'circle'", desc: "形状：circle 全圆角 / horn 左下直角" },
              { name: "numberType", type: "string", defaultValue: "'overflow'", desc: "数字显示：overflow / ellipsis / limit" },
              { name: "absolute", type: "boolean", defaultValue: "false", desc: "是否绝对定位" },
              { name: "offset", type: "number[]", defaultValue: "[]", desc: "绝对定位偏移 [top, right]，单位 rpx" },
              { name: "inverted", type: "boolean", defaultValue: "false", desc: "反转背景与文字颜色" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "gap",
        name: "Gap 间隔",
        group: "基础",
        title: "Gap 间隔",
        desc: "间隔槽。官方：height / marginTop / marginBottom 数字单位为 px；bgColor 默认透明。兼容 width 做行内间距。",
        usage: "<u-gap height=\"16\"></u-gap>\n<view style=\"flex-direction: row;\">\n  <u-text text=\"左\"></u-text>\n  <u-gap :width=\"16\" :height=\"16\"></u-gap>\n  <u-text text=\"右\"></u-text>\n</view>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "height", type: "string | number", defaultValue: "20", desc: "高度，数字按 px（官方）" },
              { name: "width", type: "string | number", defaultValue: "''", desc: "兼容扩展：宽度；不传则 100%" },
              { name: "marginTop", type: "string | number", defaultValue: "0", desc: "上边距，数字 px" },
              { name: "marginBottom", type: "string | number", defaultValue: "0", desc: "下边距，数字 px" },
              { name: "customStyle", type: "object", defaultValue: "{}", desc: "自定义样式" },
              { name: "bgColor", type: "string", defaultValue: "'transparent'", desc: "背景色" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "row-col",
        name: "Row / Col 栅格",
        group: "基础",
        title: "Row / Col 栅格",
        desc: "官方 12 分栏布局。u-row 提供 gutter（数字默认 px）与对齐，u-col 用 span / offset 分配宽度（1–12）。",
        usage: "<u-row :gutter=\"16\">\n  <u-col :span=\"12\">\n    <u-button text=\"左\" type=\"primary\" :block=\"true\"></u-button>\n  </u-col>\n  <u-col :span=\"12\">\n    <u-button text=\"右\" type=\"default\" :block=\"true\"></u-button>\n  </u-col>\n</u-row>",
        notes: "",
        sections: [
          {
            title: "u-row Props",
            props: [
              { name: "gutter", type: "number", defaultValue: "0", desc: "列间距，单位 rpx" },
              { name: "justify", type: "string", defaultValue: "'start'", desc: "主轴对齐方式" },
              { name: "align", type: "string", defaultValue: "'stretch'", desc: "对齐方式" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-col Props",
            props: [
              { name: "span", type: "number | string", defaultValue: "12", desc: "栅格占据的列数，共 12 列" },
              { name: "offset", type: "number | string", defaultValue: "0", desc: "分栏左边偏移列数，计算方式与 span 相同" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "fab",
        name: "Fab 悬浮按钮",
        group: "基础",
        title: "Fab 悬浮按钮",
        desc: "右下角悬浮按钮，可向上/下/左/右展开子项；支持遮罩收起、gap 间距、active。主色映射 #2A63D4。能力对齐社区常用 API。",
        usage: "<u-fab :list=\"list\" :bottom=\"140\" @select=\"onSelect\"></u-fab>\n\n<script setup lang=\"ts\">\nconst list = [\n  { icon: 'edit', text: '编辑', name: 'edit' },\n  { icon: 'share', text: '分享', name: 'share' }\n]\nconst onSelect = (e: any) => {}\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "icon", type: "string", defaultValue: "'plus'", desc: "图标名称，对应 u-icon 的 name" },
              { name: "type", type: "string", defaultValue: "'primary'", desc: "主题类型，如 primary / success / warning / error / info" },
              { name: "direction", type: "string", defaultValue: "'top'", desc: "展开方向 top/bottom/left/right" },
              { name: "gap", type: "string | number", defaultValue: "12", desc: "子项间距 px" },
              { name: "overlay", type: "boolean", defaultValue: "true", desc: "展开时遮罩" },
              { name: "active", type: "boolean", defaultValue: "false", desc: "受控展开，可 v-model:active" },
              { name: "expandable", type: "boolean", defaultValue: "true", desc: "是否可展开" },
              { name: "position", type: "string", defaultValue: "'bottom-right'", desc: "弹出位置，如 top / bottom / left / right / center" },
              { name: "list", type: "array", defaultValue: "() => []", desc: "数据列表" },
              { name: "bottom", type: "number", defaultValue: "140", desc: "距底部距离" },
              { name: "right", type: "number", defaultValue: "24", desc: "距右侧距离" },
              { name: "left", type: "number", defaultValue: "24", desc: "距左侧距离或左侧文字" }
            ],
            events: [
              { name: "trigger", desc: "点击主按钮时触发" },
              { name: "select", desc: "选中选项时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      }
    ]
  },
  {
    title: "表单",
    items: [
      {
        id: "input",
        name: "Input 输入框",
        group: "表单",
        title: "Input 输入框",
        desc: "单行输入。支持清除、密码、数字键盘、下划线、禁用和圆形外观，使用 v-model 绑定。",
        usage: "<u-input v-model=\"value\" placeholder=\"请输入姓名\" :clearable=\"true\"></u-input>\n<u-input v-model=\"password\" placeholder=\"请输入密码\" :password=\"true\" :clearable=\"true\"></u-input>\n<u-input v-model=\"phone\" type=\"number\" placeholder=\"数字键盘\" :maxlength=\"11\"></u-input>\n<u-input v-model=\"line\" border=\"bottom\" placeholder=\"下划线\"></u-input>\n<u-input v-model=\"round\" shape=\"circle\" placeholder=\"圆形输入框\" :clearable=\"true\"></u-input>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\n\nconst value = ref('')\nconst password = ref('')\nconst phone = ref('')\nconst line = ref('')\nconst round = ref('')\n\n// onLoad：输入值来自草稿或接口，不在模板里写死\nonLoad(() => {\n  value.value = String(uni.getStorageSync('ux-name') ?? '')\n})\n</script>",
        notes: "type 可取 text / number / digit / idcard 等，以唤起对应键盘。border 支持 surround、bottom、none 或 false。shape 为 circle 时，包围式边框为圆角胶囊。放在 u-form-item 内时，校验失败会自动把边框变成危险色。蒸汽模式不支持 props.formatter 函数；请在挂载后调用 ref.setFormatter(fn) 注入格式化。完整登录、资料等页面片段见 Form 表单文档中的实战示例。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue / value", type: "string | number", defaultValue: "''", desc: "输入值（v-model）" },
              { name: "type", type: "string", defaultValue: "'text'", desc: "text / number / idcard / digit / password" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "readonly", type: "boolean", defaultValue: "false", desc: "只读（保持正常视觉、不可编辑，可响应外层点击用于选择器表单项）" },
              { name: "disabledColor", type: "string", defaultValue: "''", desc: "禁用背景色" },
              { name: "clearable", type: "boolean", defaultValue: "false", desc: "是否显示清除按钮" },
              { name: "password", type: "boolean", defaultValue: "false", desc: "是否密码框" },
              { name: "maxlength", type: "number | string", defaultValue: "-1", desc: "最大长度，-1 不限制" },
              { name: "placeholder", type: "string", defaultValue: "'请输入'", desc: "占位文案" },
              { name: "showWordLimit", type: "boolean", defaultValue: "false", desc: "是否显示字数统计" },
              { name: "confirmType", type: "string", defaultValue: "'done'", desc: "键盘右下角按钮文字" },
              { name: "focus", type: "boolean", defaultValue: "false", desc: "自动聚焦" },
              { name: "inputAlign", type: "string", defaultValue: "'left'", desc: "对齐：left / center / right" },
              { name: "fontSize", type: "string | number", defaultValue: "15", desc: "字号，单位 px" },
              { name: "color", type: "string", defaultValue: "''", desc: "文字颜色" },
              { name: "prefixIcon / suffixIcon", type: "string", defaultValue: "''", desc: "前后图标名" },
              { name: "border", type: "boolean | string", defaultValue: "'surround'", desc: "surround / bottom / none" },
              { name: "shape", type: "string", defaultValue: "'square'", desc: "square / circle" },
              { name: "customStyle", type: "object", defaultValue: "{}", desc: "根节点自定义样式" },
              { name: "cursorSpacing", type: "number | string", defaultValue: "30", desc: "指定光标与键盘的距离，单位 px" },
              { name: "adjustPosition / confirmHold / holdKeyboard", type: "boolean", defaultValue: "true / false / false", desc: "键盘弹起上推页面 / 点击完成不收起键盘 / focus 时保持键盘" },
              { name: "autoBlur", type: "boolean", defaultValue: "false", desc: "达到 maxlength 或点击键盘完成时自动收起键盘" },
              { name: "error", type: "boolean", defaultValue: "false", desc: "强制错误态边框" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "input", desc: "输入时触发" },
              { name: "change", desc: "值变化时触发" },
              { name: "focus", desc: "聚焦时触发" },
              { name: "blur", desc: "失焦时触发" },
              { name: "confirm", desc: "点击键盘完成时触发" },
              { name: "clear", desc: "点击清除时触发" },
              { name: "click", desc: "点击输入框容器时触发（只读模式下也可正常响应）" }
            ],
            slots: [

            ],
            externalClasses: [
              { name: "field-class", desc: "输入框外部样式类" }
            ]
          }
        ]
      },
      {
        id: "textarea",
        name: "Textarea 文本域",
        group: "表单",
        title: "Textarea 文本域",
        desc: "多行输入。可显示字数统计、自动增高、禁用和下划线风格。字数到达上限时计数变红；校验失败时边框变为危险色。",
        usage: "<u-textarea v-model=\"intro\" placeholder=\"请填写简介\" :maxlength=\"120\" :count=\"true\"></u-textarea>\n<u-textarea v-model=\"auto\" placeholder=\"自动增高\" :auto-height=\"true\"></u-textarea>\n<u-textarea v-model=\"line\" placeholder=\"下划线\" border=\"bottom\"></u-textarea>\n\n<script setup lang=\"ts\">\nconst intro = ref('')\n\n// onLoad：回填上次未提交的草稿\nonLoad(() => {\n  intro.value = String(uni.getStorageSync('ux-intro') ?? '')\n})\n</script>",
        notes: "border 支持 true / surround、bottom、none 或 false，与输入框一致。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "string", defaultValue: "''", desc: "内容" },
              { name: "placeholder", type: "string", defaultValue: "'请输入'", desc: "占位" },
              { name: "maxlength", type: "number", defaultValue: "140", desc: "最大长度，-1 不限制" },
              { name: "count / countShow", type: "boolean", defaultValue: "false", desc: "字数统计" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "禁用" },
              { name: "readonly", type: "boolean", defaultValue: "false", desc: "只读（不置灰，不可编辑，可响应外层点击）" },
              { name: "clearable", type: "boolean", defaultValue: "false", desc: "是否显示清空按钮" },
              { name: "disabledColor", type: "string", defaultValue: "''", desc: "禁用背景" },
              { name: "autoHeight", type: "boolean", defaultValue: "false", desc: "高度自适应" },
              { name: "height", type: "string | number", defaultValue: "70", desc: "高度 rpx" },
              { name: "border", type: "boolean | string", defaultValue: "true", desc: "边框" },
              { name: "confirmType", type: "string", defaultValue: "'done'", desc: "键盘完成按钮" },
              { name: "focus", type: "boolean", defaultValue: "false", desc: "自动聚焦" },
              { name: "cursorSpacing", type: "number", defaultValue: "30", desc: "指定光标与键盘的距离，单位 px（与 u-input 对齐）" },
              { name: "disableDefaultPadding", type: "boolean", defaultValue: "false", desc: "是否去掉 iOS 下的默认内边距" },
              { name: "error", type: "boolean", defaultValue: "false", desc: "错误态" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "input", desc: "输入时触发" },
              { name: "change", desc: "值变化时触发" },
              { name: "focus", desc: "聚焦时触发" },
              { name: "blur", desc: "失焦时触发" },
              { name: "confirm", desc: "点击键盘完成时触发" },
              { name: "clear", desc: "点击清空按钮时触发" },
              { name: "click", desc: "点击文本域容器时触发（只读模式下也可正常响应）" }
            ],
            slots: [

            ],
            externalClasses: [
              { name: "field-class", desc: "文本域外部样式类" }
            ]
          }
        ]
      },
      {
        id: "form",
        name: "Form 表单",
        group: "表单",
        title: "Form 表单",
        desc: "表单容器与表单项。规则写在 rules 里，调用 ref.validate() 校验。u-field 只是轻量输入行，不能替代本组件。",
        usage: "<u-form ref=\"formRef\" :model=\"formModel\" :rules=\"formRules\" label-width=\"170\">\n  <u-form-item label=\"姓名\" prop=\"name\">\n    <u-input v-model=\"formModel.name\" placeholder=\"请填写姓名\" :border=\"false\"></u-input>\n  </u-form-item>\n  <u-form-item label=\"性别\" prop=\"gender\">\n    <u-select v-model=\"formModel.gender\" placeholder=\"请选择性别\" :options=\"['男', '女']\" :border=\"false\" align=\"right\"></u-select>\n  </u-form-item>\n  <u-form-item label=\"简介\" prop=\"intro\">\n    <u-textarea v-model=\"formModel.intro\" placeholder=\"不低于3个字\" :count=\"true\" :maxlength=\"140\"></u-textarea>\n  </u-form-item>\n  <u-button text=\"提交\" type=\"primary\" :block=\"true\" shape=\"circle\" @click=\"submit\"></u-button>\n  <u-button text=\"重置\" type=\"error\" :block=\"true\" shape=\"circle\" @click=\"reset\"></u-button>\n</u-form>\n\n<script setup lang=\"ts\">\nconst formRef = ref<any>(null)\nconst formModel = reactive({ name: '楼兰', gender: '', intro: '' })\nconst formRules = {\n  intro: [{ min: 3, message: '简介不少于3个字', trigger: ['blur', 'change'] }]\n}\nconst submit = () => {\n  formRef.value.validate().then(() => {}).catch(() => {})\n}\nconst reset = () => formRef.value.resetFields()\n</script>",
        notes: "默认是左侧标签、右侧填写的单元格列表，不必再传 label-position。输入框请加 :border=\"false\"，不要再套一层大圆角盒子；文本域可保留浅边框。校验失败时会在标签一侧显示错误文案，u-input / u-textarea / u-field / u-select 也会出现危险色边框。errorType 目前仅支持 message。完整的「基础使用」以及登录、注册、资料、校验、地址、反馈、购物车、商品评论等实战示例都在本页右侧预览中，可直接操作。",
        sections: [
          {
            title: "u-form Props",
            props: [
              { name: "model", type: "object", defaultValue: "{}", desc: "表单数据对象" },
              { name: "rules", type: "object", defaultValue: "{}", desc: "校验规则；小程序复杂规则可用 setRules" },
              { name: "errorType", type: "string", defaultValue: "'message'", desc: "错误提示方式：message / border-bottom / toast（单次校验仅弹首条错误）/ none" },
              { name: "borderBottom", type: "boolean", defaultValue: "true", desc: "是否显示表单项下边框（与 item 同名参数配合）" },
              { name: "labelPosition", type: "string", defaultValue: "'left'", desc: "left / top" },
              { name: "labelWidth", type: "string | number", defaultValue: "80", desc: "标签宽度，单位 rpx" },
              { name: "labelAlign", type: "string", defaultValue: "'left'", desc: "标签对齐：left / center / right" },
              { name: "scrollToError", type: "boolean", defaultValue: "false", desc: "校验失败时是否自动滚动到首个报错表单项" },
              { name: "scrollToErrorOffset", type: "number", defaultValue: "20", desc: "滚动到报错项时的顶部预留偏移，单位 px" }
            ],
            events: [
              { name: "validate", desc: "校验结束时触发，参数 (valid, errors)；另暴露 validateDetail / getFirstError / getErrors / scrollToField 方法" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-form-item Props",
            props: [
              { name: "label", type: "string", defaultValue: "''", desc: "左侧标签" },
              { name: "prop", type: "string", defaultValue: "''", desc: "对应 model 字段名" },
              { name: "required", type: "boolean", defaultValue: "false", desc: "展示必填星号" },
              { name: "borderBottom", type: "boolean", defaultValue: "true", desc: "是否下边框" },
              { name: "labelWidth", type: "string | number", defaultValue: "80", desc: "覆盖 form 的标签宽" },
              { name: "labelPosition", type: "string", defaultValue: "''", desc: "覆盖 form 的标签位置" },
              { name: "leftIcon / rightIcon", type: "string", defaultValue: "''", desc: "左右图标名" },
              { name: "leftIconStyle", type: "object", defaultValue: "{}", desc: "左侧图标样式" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" },
              { name: "right", desc: "右侧自定义内容，例如获取验证码按钮" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "field",
        name: "Field 字段",
        group: "表单",
        title: "Field 字段",
        desc: "左侧 label、右侧输入的轻量字段，带必填星号和清除。不替代 u-form / u-form-item，可单独用于简单行内填写。",
        usage: "<u-field v-model=\"name\" label=\"昵称\" placeholder=\"请输入昵称\" :required=\"true\" :clearable=\"true\"></u-field>",
        notes: "获得焦点或校验失败时底边会变色。需要完整表单校验请用 u-form / u-form-item，可参考 Form 表单文档中的实战示例。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "string | number", defaultValue: "''", desc: "输入值" },
              { name: "label", type: "string", defaultValue: "''", desc: "左侧标签" },
              { name: "labelWidth", type: "number", defaultValue: "160", desc: "标签宽 rpx" },
              { name: "placeholder", type: "string", defaultValue: "'请输入'", desc: "占位" },
              { name: "required", type: "boolean", defaultValue: "false", desc: "必填星号" },
              { name: "clearable", type: "boolean", defaultValue: "true", desc: "清除按钮" },
              { name: "disabled / readonly", type: "boolean", defaultValue: "false", desc: "禁用 / 只读" },
              { name: "disabledColor", type: "string", defaultValue: "''", desc: "禁用背景" },
              { name: "password", type: "boolean", defaultValue: "false", desc: "密码" },
              { name: "type", type: "string", defaultValue: "'text'", desc: "输入类型" },
              { name: "maxlength", type: "number", defaultValue: "140", desc: "最大长度" },
              { name: "inputAlign", type: "string", defaultValue: "'left'", desc: "对齐" },
              { name: "prefixIcon", type: "string", defaultValue: "''", desc: "前置图标" },
              { name: "border / error", type: "boolean", defaultValue: "true / false", desc: "下边框 / 错误态" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" },
              { name: "focus", desc: "获得焦点时触发" },
              { name: "blur", desc: "失去焦点时触发" },
              { name: "confirm", desc: "点击确定或键盘完成时触发" },
              { name: "clear", desc: "点击清除时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "search",
        name: "Search 搜索",
        group: "表单",
        title: "Search 搜索",
        desc: "搜索栏。支持初始值、圆角或方形、右侧操作按钮、禁用、内容对齐，以及点击左侧图标。",
        usage: "<u-search v-model=\"keyword\" placeholder=\"搜索组件\" @search=\"onSearch\" @click-icon=\"onIcon\"></u-search>\n<u-search v-model=\"keyword\" shape=\"square\" input-align=\"center\" :show-action=\"false\"></u-search>\n\n<script setup lang=\"ts\">\nconst keyword = ref('')\n\nconst onSearch = () => {\n  // 关键词交给接口或列表过滤，不在模板里写死结果\n  uni.showToast({ title: '搜索：' + keyword.value, icon: 'none' })\n}\n</script>",
        notes: "本页预览在基础用法后面还有「实战：搜索筛选」页面片段，可直接操作。右侧控件由 showAction / actionText 控制，点击右侧会触发 custom 和 search。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "string", defaultValue: "''", desc: "搜索内容" },
              { name: "shape", type: "string", defaultValue: "'round'", desc: "round / square" },
              { name: "bgColor / borderColor / color / placeholderColor", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "placeholder", type: "string", defaultValue: "'请输入搜索内容'", desc: "占位" },
              { name: "clearable / clearabled", type: "boolean", defaultValue: "true", desc: "清除按钮（clearabled 为官方别名）" },
              { name: "showAction / actionText", type: "boolean / string", defaultValue: "true / '搜索'", desc: "右侧操作按钮" },
              { name: "disabled / focus", type: "boolean", defaultValue: "false", desc: "禁用 / 聚焦" },
              { name: "inputAlign", type: "string", defaultValue: "'left'", desc: "对齐" },
              { name: "searchIcon / searchIconSize / searchIconColor", type: "string | number", defaultValue: "'search' / 15", desc: "左侧搜索图标" },
              { name: "maxlength / height", type: "number | string", defaultValue: "-1 / 36", desc: "长度与高度(px)" },
              { name: "confirmType", type: "string", defaultValue: "'search'", desc: "键盘右下角按钮文字" },
              { name: "cursorSpacing", type: "number | string", defaultValue: "30", desc: "指定光标与键盘的距离，单位 px" },
              { name: "adjustPosition / confirmHold / holdKeyboard", type: "boolean", defaultValue: "true / false / false", desc: "键盘弹起上推页面 / 点击完成不收起键盘 / focus 时保持键盘" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" },
              { name: "search", desc: "点击搜索或键盘搜索时触发" },
              { name: "custom", desc: "点击右侧控件时触发" },
              { name: "clear", desc: "点击清除时触发" },
              { name: "focus", desc: "聚焦时触发" },
              { name: "blur", desc: "失焦时触发" },
              { name: "clickIcon", desc: "点击左侧图标时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "rate",
        name: "Rate 评分",
        group: "表单",
        title: "Rate 评分",
        desc: "星级评分。可自定义星数、大小、颜色和图标，支持禁用、只读，以及允许或禁止触摸滑动选择。",
        usage: "<u-rate v-model=\"score\"></u-rate>\n<u-rate v-model=\"score\" :count=\"8\" :size=\"28\" active-color=\"#2A63D4\" :touchable=\"false\"></u-rate>\n<u-rate v-model=\"score\" active-icon=\"heart-fill\" inactive-icon=\"heart\" active-color=\"#AE1320\"></u-rate>\n\n<script setup lang=\"ts\">\nconst score = ref(4)\n</script>",
        notes: "activeIcon / inactiveIcon 填写 ux-ui 图标名（同 u-icon / ICON_NAMES），默认是 star-fill 和 star。空值或未知名称会回退到默认星星。touchable 为 false 时仍可点击选择，但不能滑动。disabled 与 readonly 都不可改值，只读仍保持正常颜色，禁用会降低透明度。半星时，达到 0.5 的那一颗会显示为选中图标（蒸汽模式不裁剪半个字形）。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "number", defaultValue: "0", desc: "当前分值" },
              { name: "count", type: "number", defaultValue: "5", desc: "星星数量" },
              { name: "minCount", type: "number", defaultValue: "0", desc: "最少可选数量" },
              { name: "disabled / readonly / touchable / allowHalf", type: "boolean", defaultValue: "false/false/true/false", desc: "禁用/只读/手势/半星" },
              { name: "size / gutter", type: "number", defaultValue: "36 / 8", desc: "图标大小与间距 rpx" },
              { name: "activeColor / inactiveColor", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "activeIcon / inactiveIcon", type: "string", defaultValue: "'star-fill' / 'star'", desc: "自定义图标名" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "number-box",
        name: "NumberBox 步进器",
        group: "表单",
        title: "NumberBox 步进器",
        desc: "数字步进器。可设置步长、范围、整数或小数位，支持禁用整个组件或仅禁用输入和长按，也可异步变更，并在值为 0 时隐藏减少按钮。",
        usage: "<u-number-box v-model=\"count\" :min=\"0\" :max=\"99\" :step=\"1\"></u-number-box>\n<u-number-box v-model=\"price\" :step=\"0.1\" :decimal-length=\"1\"></u-number-box>\n<u-number-box v-model=\"count\" :async-change=\"true\" @change=\"onChange\"></u-number-box>\n\n<script setup lang=\"ts\">\nconst count = ref(2)\n</script>",
        notes: "asyncChange 为 true 时，点击加减不会立刻改 v-model，只触发 change，由你在业务里写回。hideMinusWhenZero 为 true 且值为 0 时隐藏减少按钮。长按连加连减可用 disableLongPress 关闭。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "number", defaultValue: "0", desc: "当前值" },
              { name: "min / max / step", type: "number", defaultValue: "", desc: "范围与步长" },
              { name: "integer / decimalLength", type: "boolean / number", defaultValue: "", desc: "整数 / 小数位" },
              { name: "disabled / disableInput / disableLongPress / asyncChange", type: "boolean", defaultValue: "", desc: "禁用相关" },
              { name: "inputWidth / buttonSize / buttonWidth / buttonRadius", type: "number", defaultValue: "", desc: "尺寸" },
              { name: "color / bgColor / inputBgColor", type: "string", defaultValue: "", desc: "颜色" },
              { name: "hideMinusWhenZero", type: "boolean", defaultValue: "false", desc: "为零隐藏减号（接近官方 showMinus）" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" },
              { name: "blur", desc: "输入框失焦时触发" },
              { name: "overlimit", desc: "超出范围时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "slider",
        name: "Slider 滑块",
        group: "表单",
        title: "Slider 滑块",
        desc: "对官方 slider 的封装，用 v-model 绑定当前值。可自定义范围、步长和样式。",
        usage: "<u-slider v-model=\"percent\" :show-value=\"true\" :min=\"0\" :max=\"100\"></u-slider>\n<u-slider v-model=\"percent\" :min=\"10\" :max=\"80\" :step=\"5\" active-color=\"#2A63D4\" :block-size=\"24\"></u-slider>\n\n<script setup lang=\"ts\">\nconst percent = ref(40)\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "number", defaultValue: "0", desc: "当前值" },
              { name: "min / max / step", type: "number", defaultValue: "0 / 100 / 1", desc: "范围与步长" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "禁用" },
              { name: "activeColor / inactiveColor / blockColor", type: "string", defaultValue: "''", desc: "轨道与滑块颜色" },
              { name: "blockSize", type: "number", defaultValue: "20", desc: "滑块大小" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否显示当前值" },
              { name: "blockStyle", type: "object", defaultValue: "{}", desc: "蒸汽限制：原生 slider 无法定制滑块样式，仅合并到外层容器部分样式" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "拖动结束时触发" },
              { name: "changing", desc: "拖动过程中触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "switch",
        name: "Switch 开关",
        group: "表单",
        title: "Switch 开关",
        desc: "开关。支持加载中、禁用、自定义尺寸和颜色，以及异步控制。也可用 activeValue / inactiveValue 自定义打开和关闭时的值。",
        usage: "<u-switch v-model=\"on\"></u-switch>\n<u-switch v-model=\"on\" :loading=\"true\"></u-switch>\n<u-switch :model-value=\"on\" :async-change=\"true\" @change=\"onAsync\"></u-switch>\n\n<script setup lang=\"ts\">\nconst on = ref(false)\n\n// 异步开关：接口成功后再回写，失败保持原状态\nconst onAsync = (val: any) => {\n  const next = val != null && val.value != null ? !!val.value : !!val\n  setTimeout(() => {\n    on.value = next\n  }, 300)\n}\n</script>",
        notes: "asyncChange 为 true 时，点击只触发 change，不会立刻改 v-model，适合先请求再写回。loading 为 true 时不可切换。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "boolean | string | number", defaultValue: "false", desc: "开关值" },
              { name: "loading / disabled / asyncChange", type: "boolean", defaultValue: "false", desc: "加载/禁用/异步" },
              { name: "size / space", type: "number", defaultValue: "62 / 4", desc: "尺寸相关（rpx 体系）" },
              { name: "activeColor / inactiveColor", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "activeValue / inactiveValue", type: "any", defaultValue: "true / false", desc: "开/关对应值" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发；异步模式下只抛出目标值" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "checkbox",
        name: "Checkbox 复选框",
        group: "表单",
        title: "Checkbox 复选框",
        desc: "复选框与复选框组。可自定义形状（方形或圆形），支持禁用，以及禁止点击文案切换。组的 v-model 是已选 name 组成的数组。",
        usage: "<u-checkbox-group v-model=\"agree\" shape=\"square\">\n  <u-checkbox name=\"a\" label=\"已阅读协议\"></u-checkbox>\n  <u-checkbox name=\"b\" label=\"订阅通知\" :label-disabled=\"true\"></u-checkbox>\n</u-checkbox-group>\n\n<script setup lang=\"ts\">\nconst agree = ref(['a'])\n\n// onLoad：回填用户上次的勾选状态\nonLoad(() => {\n  const saved = uni.getStorageSync('ux-agree')\n  if (saved != null && saved !== '') agree.value = saved\n})\n</script>",
        notes: "shape / activeColor / inactiveColor / size / iconSize / labelSize / labelColor 可写在分组上统一生效，也可以写在单个复选框上。labelDisabled 为 true 时，只能点击左侧方框切换。",
        sections: [
          {
            title: "u-checkbox-group Props",
            props: [
              { name: "modelValue", type: "array", defaultValue: "() => []", desc: "当前值，配合 v-model 使用" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "placement", type: "string", defaultValue: "'row'", desc: "排列方向，row 或 column" },
              { name: "activeColor / inactiveColor", type: "string", defaultValue: "''", desc: "激活 / 未激活描边色，子项可继承" },
              { name: "size / iconSize / labelSize", type: "string | number", defaultValue: "''", desc: "尺寸，单位 px，子项可继承" },
              { name: "labelColor", type: "string", defaultValue: "''", desc: "文案色，子项可继承" },
              { name: "shape", type: "string", defaultValue: "'square'", desc: "形状，square 或 circle" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，放置 u-checkbox" }
            ],
            externalClasses: [

            ]
          },
          {
            title: "u-checkbox Props",
            props: [
              { name: "modelValue", type: "boolean", defaultValue: "false", desc: "单独使用时的选中态" },
              { name: "name", type: "string | number | boolean", defaultValue: "''", desc: "在 group 中的标识" },
              { name: "label", type: "string", defaultValue: "''", desc: "文案" },
              { name: "shape", type: "string", defaultValue: "''", desc: "square / circle，可继承 group" },
              { name: "size / iconSize / labelSize", type: "string | number", defaultValue: "''", desc: "尺寸，单位 px" },
              { name: "disabled / labelDisabled", type: "boolean", defaultValue: "false", desc: "禁用 / 禁止点文案切换" },
              { name: "activeColor / inactiveColor / labelColor / iconColor", type: "string", defaultValue: "''", desc: "颜色" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "radio",
        name: "Radio 单选框",
        group: "表单",
        title: "Radio 单选框",
        desc: "单选框与单选框组。可自定义形状（圆形或方形），支持禁用。组的 v-model 是当前选中的 name。",
        usage: "<u-radio-group v-model=\"gender\" shape=\"circle\">\n  <u-radio name=\"male\" label=\"男\"></u-radio>\n  <u-radio name=\"female\" label=\"女\"></u-radio>\n</u-radio-group>\n\n<script setup lang=\"ts\">\nconst gender = ref('男')\n</script>",
        notes: "shape / activeColor / inactiveColor / size / iconSize / labelSize / labelColor 可写在分组或单个单选框上。labelDisabled 为 true 时只能点击图标切换。",
        sections: [
          {
            title: "u-radio-group Props",
            props: [
              { name: "modelValue", type: "[string,number,boolean]", defaultValue: "''", desc: "当前值，配合 v-model 使用" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "placement", type: "string", defaultValue: "'row'", desc: "排列方向，row 或 column" },
              { name: "activeColor / inactiveColor", type: "string", defaultValue: "''", desc: "激活 / 未激活描边色，子项可继承" },
              { name: "size / iconSize / labelSize", type: "string | number", defaultValue: "''", desc: "尺寸，单位 px，子项可继承" },
              { name: "labelColor", type: "string", defaultValue: "''", desc: "文案色，子项可继承" },
              { name: "shape", type: "string", defaultValue: "'circle'", desc: "形状，circle 或 square" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，放置 u-radio" }
            ],
            externalClasses: [

            ]
          },
          {
            title: "u-radio Props",
            props: [
              { name: "modelValue", type: "boolean | string | number", defaultValue: "false", desc: "单独使用时的绑定值（v-model）" },
              { name: "name", type: "string | number | boolean", defaultValue: "''", desc: "选项值" },
              { name: "label", type: "string", defaultValue: "''", desc: "文案" },
              { name: "shape", type: "string", defaultValue: "''", desc: "circle / square" },
              { name: "size / iconSize / labelSize", type: "string | number", defaultValue: "''", desc: "尺寸 px" },
              { name: "disabled / labelDisabled", type: "boolean", defaultValue: "false", desc: "禁用" },
              { name: "activeColor / inactiveColor / labelColor / iconColor", type: "string", defaultValue: "''", desc: "颜色" }
            ],
            events: [
              { name: "update:modelValue", desc: "单独使用时用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "upload",
        name: "Upload 上传",
        group: "表单",
        title: "Upload 上传",
        desc: "选择图片、视频或文件，支持预览、删除和隐藏上传按钮。内部调用 uni.chooseImage / chooseVideo 等，用 v-model:file-list 绑定列表。",
        usage: "<u-upload v-model:file-list=\"fileList\" :max-count=\"3\"></u-upload>\n<u-upload v-model:file-list=\"videos\" accept=\"video\" :max-count=\"1\"></u-upload>\n<u-upload :file-list=\"previewList\" :show-upload=\"false\"></u-upload>\n\n<script setup lang=\"ts\">\nconst fileList = ref([])\nconst videos = ref([])\nconst previewList = ref([])\n\n// onShow：从本地草稿恢复已上传列表\nonShow(() => {\n  const saved = uni.getStorageSync('ux-files')\n  if (saved != null && saved !== '') fileList.value = saved\n})\n</script>",
        notes: "fileList 可以是路径字符串，或带 url / type / name / thumb 的对象。accept 为 image、video 或 file。showUpload 为 false 时只展示已有文件，不显示加号。部分端可能没有选择任意文件的 API，此时 file 会降级。蒸汽模式不支持 Promise 版 beforeRead；把 useBeforeRead 设为 true 后仅触发 beforeRead 事件且不自动写入 fileList，由页面自行校验后更新列表。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "fileList", type: "array", defaultValue: "[]", desc: "文件列表 v-model:fileList；每项支持 status('uploading'|'failed'|'success')、progress(0-100)、message" },
              { name: "accept", type: "string", defaultValue: "'image'", desc: "image / video / file" },
              { name: "maxCount / maxSize", type: "number", defaultValue: "9 / 10MB", desc: "数量与大小限制；超限时触发 oversize 事件" },
              { name: "showOversizeToast / oversizeText", type: "boolean / string", defaultValue: "true / ''", desc: "超限时是否自动弹 toast 及自定义提示文案" },
              { name: "multiple", type: "boolean", defaultValue: "true", desc: "是否多选" },
              { name: "deletable / disabled / showUpload", type: "boolean", defaultValue: "true/false/true", desc: "删除 / 禁用 / 显示添加" },
              { name: "preview / previewFullImage", type: "boolean", defaultValue: "true", desc: "点击预览" },
              { name: "width / height", type: "string | number", defaultValue: "80", desc: "预览格尺寸，单位 px" },
              { name: "uploadIcon / uploadText", type: "string", defaultValue: "'plus' / ''", desc: "添加按钮图标与文案" },
              { name: "name / capture", type: "string / array", defaultValue: "'file' / ['album','camera']", desc: "字段名 / 选取来源，透传为选图/选视频 sourceType" },
              { name: "useBeforeRead", type: "boolean", defaultValue: "false", desc: "为 true 时不自动入列，仅触发 beforeRead（蒸汽安全替代 Promise beforeRead）" }
            ],
            events: [
              { name: "update:fileList", desc: "用于 v-model:file-list 同步列表" },
              { name: "beforeRead", desc: "选择后、入列前触发（useBeforeRead 时不自动入列）" },
              { name: "afterRead", desc: "选择完成并入列时触发" },
              { name: "delete", desc: "删除文件时触发" },
              { name: "preview", desc: "点击预览时触发" },
              { name: "oversize", desc: "文件超出 maxSize 时触发，参数 { file, files, maxSize }" },
              { name: "retry", desc: "点击失败态文件项重试时触发，参数 { index, file, item }" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "code",
        name: "Code 验证码按钮",
        group: "表单",
        title: "Code 验证码按钮",
        desc: "获取验证码倒计时按钮。点击即开始倒计时；也可调用 start() / reset()。配置 uniqueKey 后，离开页面再进入仍会接着倒计时。",
        usage: "<u-code :seconds=\"60\" start-text=\"获取验证码\" change-text=\"X秒后重试\"></u-code>\n<u-code unique-key=\"login-sms\" :seconds=\"60\" :font-size=\"26\" color=\"#2A63D4\" :auto-start=\"false\" ref=\"codeRef\"></u-code>",
        notes: "changeText 中的 X 会被替换为剩余秒数。uniqueKey 相同的按钮会共享一份倒计时状态，适合登录页跳走再回来。需要先校验再发码时，把 autoStart 设为 false，成功后再调用 start()。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "seconds", type: "number", defaultValue: "60", desc: "倒计时秒数" },
              { name: "startText", type: "string", defaultValue: "'获取验证码'", desc: "开始前的文字" },
              { name: "changeText", type: "string", defaultValue: "'X秒后重试'", desc: "倒计时中的文字，X 为剩余秒数" },
              { name: "endText", type: "string", defaultValue: "'重新获取'", desc: "结束后的文字" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "loading / loadingText", type: "boolean / string", defaultValue: "false / '发送中...'", desc: "异步发码加载态与提示文案，加载中禁止重复点击" },
              { name: "autoStart", type: "boolean", defaultValue: "true", desc: "点击后是否自动开始倒计时；异步发码建议设为 false，接口成功后再调用 ref.start() 防误倒计时" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色，空则无背景" },
              { name: "color", type: "string", defaultValue: "''", desc: "文字颜色，默认主色" },
              { name: "fontSize", type: "number", defaultValue: "0", desc: "文字大小，单位 rpx，0 表示按是否有背景自动取值" },
              { name: "uniqueKey", type: "string", defaultValue: "''", desc: "跨页面保持倒计时的唯一键" }
            ],
            events: [
              { name: "start", desc: "倒计时开始时触发" },
              { name: "end", desc: "倒计时结束时触发" },
              { name: "change", desc: "每秒触发，参数为剩余秒数" },
              { name: "click", desc: "点击时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "keyboard",
        name: "Keyboard 键盘",
        group: "表单",
        title: "Keyboard 键盘",
        desc: "自定义键盘，内部是底部 u-popup。支持数字键盘、身份证键盘、车牌号键盘，可隐藏小数点或打乱按键顺序。监听 change / backspace / confirm 自行拼接输入值。",
        usage: "<u-keyboard v-model:show=\"show\" mode=\"number\" :dot=\"true\" @change=\"onKey\" @backspace=\"onDel\"></u-keyboard>\n<u-keyboard v-model:show=\"idShow\" mode=\"idcard\"></u-keyboard>\n<u-keyboard v-model:show=\"carShow\" mode=\"car\"></u-keyboard>\n<u-keyboard v-model:show=\"rndShow\" mode=\"number\" :random=\"true\" :dot=\"false\"></u-keyboard>",
        notes: "mode 为 number、idcard（或 card）、car。dot 仅在数字键盘生效，默认不显示小数点。车牌键盘会先选省份，再切换到字母数字。本组件按能力在蒸汽模式下独立实现。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "mode", type: "string", defaultValue: "'number'", desc: "键盘类型，number / idcard / car" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题，空则按类型显示默认文案" },
              { name: "tooltip", type: "boolean", defaultValue: "true", desc: "是否显示顶部工具栏" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字" },
              { name: "confirmText", type: "string", defaultValue: "'完成'", desc: "完成按钮文字" },
              { name: "dot", type: "boolean", defaultValue: "false", desc: "数字键盘是否显示小数点" },
              { name: "random", type: "boolean", defaultValue: "false", desc: "是否打乱数字按键顺序" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "change", desc: "按下字符时触发" },
              { name: "backspace", desc: "按下删除时触发" },
              { name: "confirm", desc: "点击完成时触发" },
              { name: "cancel", desc: "点击取消时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "select",
        name: "Select 选择器",
        group: "表单",
        title: "Select 选择器",
        desc: "单行触发器，内部复用已有 u-picker，不要用它替换 picker 本身。适合表单里「点一行弹出选择」。可设置默认项、标题、加载中和点击遮罩关闭。",
        usage: "<u-select v-model=\"fruit\" :options=\"['苹果', '香蕉', '橙子']\" title=\"选择水果\" :default-index=\"[1]\" placeholder=\"请选择水果\"></u-select>\n\n<script setup lang=\"ts\">\nconst fruit = ref('')\n</script>",
        notes: "多列或联动请把二维 / 树形数据传给 options，并设置 cascade。更复杂的列变化建议直接使用 u-picker。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "[string,number,array]", defaultValue: "''", desc: "当前值，配合 v-model 使用" },
              { name: "options", type: "array", defaultValue: "() => []", desc: "选项，一维、多列或联动树" },
              { name: "title", type: "string", defaultValue: "'请选择'", desc: "弹出层标题" },
              { name: "placeholder", type: "string", defaultValue: "'请选择'", desc: "未选时的占位" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "error", type: "boolean", defaultValue: "false", desc: "是否显示错误态" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示底边框" },
              { name: "align", type: "string", defaultValue: "'left'", desc: "文字对齐" },
              { name: "defaultIndex", type: "array", defaultValue: "() => []", desc: "默认选中的列索引" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "是否显示加载状态" },
              { name: "cascade", type: "boolean", defaultValue: "false", desc: "是否作为联动列" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" },
              { name: "keyName", type: "string", defaultValue: "'text'", desc: "选项文本字段名" },
              { name: "valueName", type: "string", defaultValue: "'value'", desc: "选项值字段名" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "confirm", desc: "点击确定时触发" },
              { name: "cancel", desc: "点击取消时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "picker",
        name: "Picker 选择器",
        group: "表单",
        title: "Picker 选择器",
        desc: "通用选择器。底部弹层内使用 picker-view（蒸汽模式已移除原生 picker）。支持多列、默认项、多列联动、加载中、自定义标题，以及是否允许点击遮罩关闭。",
        usage: "<u-picker v-model:show=\"show\" v-model=\"value\" :columns=\"columns\" title=\"选择时段\" :default-index=\"[1, 0]\" :close-on-click-overlay=\"true\" @confirm=\"onConfirm\"></u-picker>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\nconst value = ref([1, 0])\nconst columns = [['上午', '下午', '晚上'], ['09:00', '14:00', '19:00']]\n\nconst onConfirm = (e: any) => {\n  value.value = e != null && e.value != null ? e.value : e\n}\n</script>",
        notes: "联动列把 children 写在选项上，或设置 cascade。切换第一列后如需异步拉取第二列，把 loading 设为 true，数据回来后再改 columns 并关闭 loading。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "modelValue", type: "array", defaultValue: "() => []", desc: "当前值，配合 v-model 使用" },
              { name: "columns", type: "array", defaultValue: "() => []", desc: "选择器列数据，或多列 / 联动树" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "confirmText", type: "string", defaultValue: "'确定'", desc: "确定按钮文字" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "是否显示加载状态" },
              { name: "cascade", type: "boolean", defaultValue: "false", desc: "是否作为联动列" },
              { name: "keyName", type: "string", defaultValue: "'text'", desc: "选项文本字段名" },
              { name: "valueName", type: "string", defaultValue: "'value'", desc: "选项值字段名" },
              { name: "defaultIndex", type: "array", defaultValue: "() => []", desc: "默认选中的列索引" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "confirm", desc: "点击确定时触发" },
              { name: "cancel", desc: "点击取消时触发" },
              { name: "change", desc: "列滚动时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "datetime-picker",
        name: "DatetimePicker 日期时间",
        group: "表单",
        title: "DatetimePicker 日期时间",
        desc: "日期时间选择。mode 支持 datetime（完整日期时间）、date（年月日）、year-month（年月）和 time（时间）。可过滤选项、自定义文案、限制最大最小值，并用 v-model 或 setValue() 异步设置时间。",
        usage: "<u-datetime-picker v-model:show=\"show\" v-model=\"value\" mode=\"datetime\" title=\"选择日期时间\" :min-date=\"minDate\" :max-date=\"maxDate\" :filter=\"evenYearFilter\" @confirm=\"onConfirm\"></u-datetime-picker>",
        notes: "filter(type, values) 可过滤某一列，例如只保留偶数年。formatter(type, value) 可改每一项的展示文案。异步设置时间时直接改 v-model，或调用组件上的 setValue() / setFormatter()。同样基于 picker-view + u-popup。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "modelValue", type: "[number,string]", defaultValue: "''", desc: "当前值，时间戳或时间字符串" },
              { name: "mode", type: "string", defaultValue: "'date'", desc: "date / time / datetime / year-month" },
              { name: "minDate", type: "[number,string]", defaultValue: "''", desc: "最小日期，空则默认十年前" },
              { name: "maxDate", type: "[number,string]", defaultValue: "''", desc: "最大日期，空则默认十年后" },
              { name: "title", type: "string", defaultValue: "'选择日期'", desc: "标题" },
              { name: "confirmText", type: "string", defaultValue: "'确定'", desc: "确定按钮文字" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "是否显示加载状态" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" },
              { name: "filter", type: "function", defaultValue: "null", desc: "列过滤器 (type, values) => values" },
              { name: "formatter", type: "function", defaultValue: "null", desc: "列文案格式化 (type, value) => string" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "confirm", desc: "点击确定时触发" },
              { name: "cancel", desc: "点击取消时触发" },
              { name: "change", desc: "列滚动时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "calendar",
        name: "Calendar 日历",
        group: "表单",
        title: "Calendar 日历",
        desc: "月历。支持单个日期、多个日期和日期范围，可自定义主题颜色和文案，限制最大范围或可选数量，显示农历，并设置默认日期。",
        usage: "<u-calendar v-model:show=\"show\" v-model=\"value\" mode=\"single\" title=\"选择日期\" @confirm=\"onConfirm\"></u-calendar>\n<u-calendar v-model:show=\"show2\" v-model=\"days\" mode=\"multiple\" :max-count=\"3\" :show-lunar=\"true\" color=\"#2A63D4\"></u-calendar>\n<u-calendar v-model:show=\"show3\" v-model=\"range\" mode=\"range\" :max-range=\"7\" start-text=\"入店\" end-text=\"离店\"></u-calendar>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\nconst value = ref('')\nconst show2 = ref(false)\nconst days = ref([])\nconst show3 = ref(false)\nconst range = ref([])\n\nconst onConfirm = (e: any) => {\n  value.value = e != null && e.value != null ? e.value : e\n}\n</script>",
        notes: "mode 为 single（也可写 date）、multiple 或 range。defaultDate 在 v-model 为空时作为打开时的默认选中。超过 maxRange / maxCount 时触发 over-range，并按 showRangePrompt 提示。主题色请走 color，默认跟随库的主色 #2A63D4。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "modelValue", type: "[number,string,array]", defaultValue: "''", desc: "当前值，单日为时间戳，范围和多选为数组" },
              { name: "mode", type: "string", defaultValue: "'single'", desc: "single / multiple / range" },
              { name: "minDate", type: "[number,string]", defaultValue: "''", desc: "可选的最小日期" },
              { name: "maxDate", type: "[number,string]", defaultValue: "''", desc: "可选的最大日期" },
              { name: "defaultDate", type: "[number,string,array]", defaultValue: "''", desc: "默认日期，v-model 为空时生效" },
              { name: "title", type: "string", defaultValue: "'选择日期'", desc: "标题" },
              { name: "confirmText", type: "string", defaultValue: "'确定'", desc: "确定按钮文字" },
              { name: "confirmDisabledText", type: "string", defaultValue: "'确定'", desc: "未选完时的确定按钮文字" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字" },
              { name: "startText", type: "string", defaultValue: "'开始'", desc: "范围模式下起点文案" },
              { name: "endText", type: "string", defaultValue: "'结束'", desc: "范围模式下终点文案" },
              { name: "weekStart", type: "number", defaultValue: "1", desc: "一周起始，0 为周日，1 为周一" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" },
              { name: "color", type: "string", defaultValue: "''", desc: "主题颜色，空则使用主色" },
              { name: "showLunar", type: "boolean", defaultValue: "false", desc: "是否显示农历" },
              { name: "maxCount", type: "number", defaultValue: "0", desc: "多选时最多可选天数，0 表示不限制" },
              { name: "maxRange", type: "number", defaultValue: "0", desc: "范围模式下最多可选天数，0 表示不限制" },
              { name: "rangePrompt", type: "string", defaultValue: "''", desc: "超出范围时的提示文案" },
              { name: "showRangePrompt", type: "boolean", defaultValue: "true", desc: "超出范围时是否弹出提示" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "confirm", desc: "点击确定时触发" },
              { name: "cancel", desc: "点击取消时触发" },
              { name: "close", desc: "关闭时触发" },
              { name: "over-range", desc: "超出最大范围或最大数量时触发" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      },
      {
        id: "region-picker",
        name: "RegionPicker 省市区",
        group: "表单",
        title: "RegionPicker 省市区",
        desc: "省市区选择，内置中国行政区划数据（china-area-data@5.0.1）。level 为 1-3 级。",
        usage: "<u-region-picker v-model:show=\"show\" v-model=\"codes\" :level=\"3\" title=\"选择省市区\" @confirm=\"onConfirm\"></u-region-picker>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\nconst codes = ref([])\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "modelValue", type: "[array,object]", defaultValue: "() => []", desc: "当前值，配合 v-model 使用" },
              { name: "level", type: "number", defaultValue: "3", desc: "省市区层级，1-3" },
              { name: "title", type: "string", defaultValue: "'选择地区'", desc: "标题" },
              { name: "confirmText", type: "string", defaultValue: "'确定'", desc: "确定按钮文字" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "是否显示加载状态" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "confirm", desc: "点击确定或键盘完成时触发" },
              { name: "cancel", desc: "点击取消时触发" },
              { name: "change", desc: "值变化时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "album",
        name: "Album 相册",
        group: "数据",
        title: "Album 相册",
        desc: "图片相册。网格模式展示一组图片，超出 maxCount 时最后一张显示剩余数量。信息流模式可同时展示头像、标题、摘要和图片宫格。",
        usage: "<u-album :urls=\"urls\" :max-count=\"9\"></u-album>\n<u-album mode=\"feed\" avatar=\"https://picsum.photos/id/64/80/80\" title=\"林舟\" desc=\"周末出门拍到的几张照片\" :urls=\"urls\" :max-count=\"3\"></u-album>",
        notes: "urls 可以是字符串数组，或带 url / src 的对象数组。mode 为 feed 时显示头像、标题和摘要。蒸汽模式没有 Teleport，预览走 uni.previewImage。对齐常见相册用法，在蒸汽模式下重实现。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "urls", type: "array", defaultValue: "() => []", desc: "图片列表" },
              { name: "maxCount", type: "number", defaultValue: "9", desc: "最多展示张数，超出时最后一张显示 +N" },
              { name: "space", type: "number", defaultValue: "12", desc: "图片间距，单位 rpx" },
              { name: "singleSize", type: "number", defaultValue: "360", desc: "单图边长，单位 rpx" },
              { name: "multipleSize", type: "number", defaultValue: "140", desc: "多图边长，单位 rpx" },
              { name: "rowCount", type: "number", defaultValue: "3", desc: "每行列数，预留给布局计算" },
              { name: "previewFullImage", type: "boolean", defaultValue: "true", desc: "点击是否全屏预览" },
              { name: "mode", type: "string", defaultValue: "'grid'", desc: "grid 网格或 feed 信息流" },
              { name: "avatar", type: "string", defaultValue: "''", desc: "信息流头像地址" },
              { name: "title", type: "string", defaultValue: "''", desc: "信息流标题" },
              { name: "desc", type: "string", defaultValue: "''", desc: "信息流摘要" }
            ],
            events: [
              { name: "click", desc: "点击图片时触发，参数为索引" }
            ],
            slots: [

            ],
            externalClasses: [

            ]
          }
        ]
      }
    ]
  },

  {
    title: "数据",
    items: [
      {
        id: "table",
        name: "Table 表格",
        group: "数据",
        title: "Table 表格",
        desc: "数据表格，默认宽度 100%。列 width 为数字时按弹性权重铺满；带 px/rpx/% 为固定宽；省略则等分。支持边框、斑马纹、空态、行/单元格点击。",
        usage: "<u-table :columns=\"columns\" :data=\"data\" @row-click=\"onRow\"></u-table>\n\n<script setup lang=\"ts\">\nconst columns = [\n  { title: '订单号', key: 'id', width: 2 },\n  { title: '金额', key: 'amount', width: 1, align: 'right' }\n]\nconst data = [{ id: 'A001', amount: '128.00' }]\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "columns", type: "array", defaultValue: "() => []", desc: "列配置：title/key/width(数字=权重)/align/formatter" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "行数据" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示边框" },
              { name: "stripe", type: "boolean", defaultValue: "true", desc: "是否斑马纹" },
              { name: "height", type: "[string,number]", defaultValue: "''", desc: "高度" },
              { name: "maxHeight", type: "[string,number]", defaultValue: "''", desc: "最大高度" },
              { name: "emptyText", type: "string", defaultValue: "'暂无数据'", desc: "空数据文案" },
              { name: "rowKey", type: "string", defaultValue: "''", desc: "行数据的键名" },
              { name: "headerBgColor", type: "string", defaultValue: "''", desc: "表头背景色" }
            ],
            events: [
              { name: "rowClick", desc: "点击行时触发" },
              { name: "cellClick", desc: "点击单元格时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "circle-progress",
        name: "CircleProgress 环形进度",
        group: "数据",
        title: "CircleProgress 环形进度",
        desc: "独立的环形进度。用 Canvas 从 12 点顺时针绘制，不依赖 conic-gradient，也不要求改用 u-charts。",
        usage: "<u-circle-progress :percentage=\"70\" :width=\"160\"></u-circle-progress>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "percentage", type: "number", defaultValue: "0", desc: "进度百分比，0-100" },
              { name: "width", type: "number", defaultValue: "160", desc: "宽度" },
              { name: "strokeWidth", type: "number", defaultValue: "16", desc: "圆环线宽" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活态颜色" },
              { name: "inactiveColor", type: "string", defaultValue: "'#e6e8eb'", desc: "未激活态颜色" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "line-progress",
        name: "LineProgress 线形进度",
        group: "数据",
        title: "LineProgress 线形进度",
        desc: "横向进度条，可显示百分比文字。",
        usage: "<u-line-progress :percentage=\"45\" :show-percent=\"true\"></u-line-progress>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "percentage", type: "number", defaultValue: "0", desc: "进度百分比，0-100" },
              { name: "height", type: "number", defaultValue: "16", desc: "高度" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活态颜色" },
              { name: "inactiveColor", type: "string", defaultValue: "''", desc: "未激活态颜色" },
              { name: "showPercent", type: "boolean", defaultValue: "true", desc: "是否显示百分比" },
              { name: "rounded", type: "boolean", defaultValue: "true", desc: "是否圆角" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "count-down",
        name: "CountDown 倒计时",
        group: "数据",
        title: "CountDown 倒计时",
        desc: "倒计时。time 单位 ms；支持 format（含 DD/HH/mm/ss/SSS）、millisecond、autoStart；ref 可调用 start / pause / reset；@change 返回 { days, hours, minutes, seconds, milliseconds }。",
        usage: "<u-count-down :time=\"900000\" format=\"HH:mm:ss\" @change=\"onChange\" @finish=\"onFinish\"></u-count-down>\n<u-count-down ref=\"cdRef\" :time=\"60000\" :auto-start=\"false\" :millisecond=\"true\" format=\"mm:ss:SS\"></u-count-down>",
        notes: "自定义外观可用默认插槽，插槽参数 timeData 与 @change 一致。蒸汽模式用 setInterval 驱动，非 CSS 动画。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "time", type: "string | number", defaultValue: "0", desc: "倒计时时长，单位 ms" },
              { name: "format", type: "string", defaultValue: "'HH:mm:ss'", desc: "DD 日 / HH 时 / mm 分 / ss 秒 / SSS 毫秒" },
              { name: "autoStart", type: "boolean", defaultValue: "true", desc: "是否自动开始" },
              { name: "millisecond", type: "boolean", defaultValue: "false", desc: "是否毫秒级刷新" },
              { name: "color / size", type: "string / number", defaultValue: "主题字色 / 15", desc: "默认文案样式（有插槽时可忽略）" }
            ],
            events: [
              { name: "change", desc: "倒计时变化，回调 timeData" },
              { name: "finish", desc: "倒计时结束" }
            ],
            slots: [
              { name: "default", desc: "自定义内容，可解构 timeData" }
            ],
            externalClasses: []
          },
          {
            title: "Methods",
            props: [
              { name: "start / pause / reset", type: "method", defaultValue: "-", desc: "通过 ref 调用" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          }
        ]
      },

      {
        id: "count-to",
        name: "CountTo 数字滚动",
        group: "数据",
        title: "CountTo 数字滚动",
        desc: "数字滚动。设置 startVal / endVal / duration 即可；支持小数、千分位、缓动；ref 可 start / reset。",
        usage: "<u-count-to :start-val=\"0\" :end-val=\"1200\" :duration=\"2000\" separator=\",\"></u-count-to>\n<u-count-to :end-val=\"3.14\" :decimals=\"2\" color=\"#2A63D4\"></u-count-to>",
        notes: "autoplay 为 true 时挂载或数值变化会自动播放。useEasing 默认开启。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "startVal / endVal", type: "number", defaultValue: "0", desc: "起止数值" },
              { name: "duration", type: "number", defaultValue: "2000", desc: "动画时长 ms" },
              { name: "decimals", type: "number", defaultValue: "0", desc: "小数位数" },
              { name: "decimal", type: "string", defaultValue: "'.'", desc: "小数点字符" },
              { name: "separator", type: "string", defaultValue: "''", desc: "千分位分隔符，如 ," },
              { name: "autoplay", type: "boolean", defaultValue: "true", desc: "是否自动播放" },
              { name: "useEasing", type: "boolean", defaultValue: "true", desc: "是否缓动" },
              { name: "color / size / fontSize / bold", type: "string | number | boolean", defaultValue: "-", desc: "样式" }
            ],
            events: [
              { name: "end", desc: "滚动结束" }
            ],
            slots: [],
            externalClasses: []
          },
          {
            title: "Methods",
            props: [
              { name: "start / reset", type: "method", defaultValue: "-", desc: "通过 ref 调用" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          }
        ]
      },

      {
        id: "list",
        name: "List 列表",
        group: "数据",
        title: "List 列表",
        desc: "纵向列表（蒸汽：scroll-view）。配合 u-list-item；支持 height、scrolltolower、scrollIntoView。安装即用。",
        usage: "<u-list height=\"360\" :lower-threshold=\"80\" @scrolltolower=\"loadMore\">\n  <u-list-item v-for=\"item in list\" :key=\"item.id\" :anchor=\"item.id\">\n    <u-cell :title=\"item.title\" :value=\"item.value\"></u-cell>\n  </u-list-item>\n</u-list>\n\n<script setup lang=\"ts\">\nconst list = ref<any[]>([])\nconst page = ref(1)\n\n// 模拟分页接口：每次追加一页，列表不写死\nconst loadMore = () => {\n  const next = page.value\n  const rows: any[] = []\n  for (let i = 0; i < 10; i++) {\n    rows.push({ id: next * 100 + i, title: '第 ' + next + ' 页 · ' + (i + 1), value: '' })\n  }\n  list.value = list.value.concat(rows)\n  page.value = next + 1\n}\n\nonLoad(() => {\n  loadMore()\n})\n</script>",
        notes: "务必设置 height（或父级定高），否则滚动区域可能塌陷。nvue 虚拟列表 preLoadScreen 在蒸汽下不生效。极端超长列表见「长列表指南」。",
        sections: [
          {
            title: "u-list Props",
            props: [
              { name: "height / width", type: "string | number", defaultValue: "0", desc: "列表高宽，建议 height 用 px" },
              { name: "lowerThreshold / upperThreshold", type: "string | number", defaultValue: "50 / 0", desc: "触底/触顶阈值" },
              { name: "scrollTop", type: "string | number", defaultValue: "0", desc: "竖向滚动位置" },
              { name: "scrollIntoView", type: "string", defaultValue: "''", desc: "滚动到子项，传 list-item 的 anchor" },
              { name: "scrollWithAnimation", type: "boolean", defaultValue: "false", desc: "滚动动画" },
              { name: "showScrollbar", type: "boolean", defaultValue: "false", desc: "是否显示滚动条（端差异）" },
              { name: "scrollable", type: "boolean", defaultValue: "true", desc: "是否允许滚动" },
              { name: "enableBackToTop", type: "boolean", defaultValue: "false", desc: "点击状态栏回顶（端差异）" },
              { name: "refresherEnabled", type: "boolean", defaultValue: "false", desc: "是否开启下拉刷新" },
              { name: "refresherTriggered", type: "boolean", defaultValue: "false", desc: "当前下拉刷新状态（true 触发中，false 收起）" },
              { name: "refresherThreshold", type: "number | string", defaultValue: "45", desc: "下拉刷新阈值（px）" },
              { name: "refresherDefaultStyle", type: "string", defaultValue: "'black'", desc: "下拉刷新默认样式：black / white / none" },
              { name: "refresherBackground", type: "string", defaultValue: "'transparent'", desc: "下拉刷新区域背景色" },
              { name: "preLoadScreen", type: "string | number", defaultValue: "1", desc: "兼容字段；蒸汽下不生效" }
            ],
            events: [
              { name: "scroll", desc: "滚动，回调 scrollTop" },
              { name: "scrolltolower", desc: "触底" },
              { name: "scrolltoupper", desc: "触顶" },
              { name: "refresh", desc: "下拉刷新被触发时回调" },
              { name: "refresherrestore", desc: "下拉刷新复位时回调" },
              { name: "refresherabort", desc: "下拉刷新被中止时回调" }
            ],
            slots: [
              { name: "default", desc: "列表项，放置 u-list-item" }
            ],
            externalClasses: []
          },
          {
            title: "u-list-item Props",
            props: [
              { name: "anchor", type: "string | number", defaultValue: "''", desc: "锚点，配合 scrollIntoView" },
              { name: "clickable", type: "boolean", defaultValue: "false", desc: "是否开启列表项按下态反馈并触发 click 事件" }
            ],
            events: [],
            slots: [
              { name: "default", desc: "单元格等内容" }
            ],
            externalClasses: []
          }
        ]
      },
      {
        id: "scroll-list",
        name: "ScrollList 横向滚动",
        group: "数据",
        title: "ScrollList 横向滚动列表",
        desc: "横向滚动列表，可显示底部指示器；滑到两端触发 left / right。指示器激活色默认映射主色 #2A63D4。",
        usage: "<u-scroll-list :indicator=\"true\" @left=\"onLeft\" @right=\"onRight\">\n  <view v-for=\"i in 8\" :key=\"i\" class=\"item\">{{ i }}</view>\n</u-scroll-list>",
        notes: "内容通过默认插槽横向排布。蒸汽下指示器进度依赖 scroll 事件细节，极端端可能为近似值。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "indicator", type: "boolean", defaultValue: "true", desc: "是否显示指示器" },
              { name: "indicatorWidth / indicatorBarWidth", type: "string | number", defaultValue: "50 / 20", desc: "轨道与滑块宽度 px" },
              { name: "indicatorColor", type: "string", defaultValue: "'#f2f2f2'", desc: "轨道色" },
              { name: "indicatorActiveColor", type: "string", defaultValue: "主色", desc: "滑块色，默认 #2A63D4" },
              { name: "indicatorStyle", type: "object", defaultValue: "-", desc: "指示器容器样式" }
            ],
            events: [
              { name: "left", desc: "滑到最左" },
              { name: "right", desc: "滑到最右" },
              { name: "scroll", desc: "滚动过程" }
            ],
            slots: [
              { name: "default", desc: "横向子项" }
            ],
            externalClasses: []
          }
        ]
      },
      {
        id: "parse",
        name: "Parse 富文本",
        group: "数据",
        title: "Parse 富文本",
        desc: "富文本展示。蒸汽实现基于 rich-text，覆盖 content / selectable / tagStyle / domain 等常用能力。",
        usage: "<u-parse :content=\"html\" :selectable=\"true\" :tag-style=\"{ p: 'font-size:15px;line-height:1.6' }\"></u-parse>",
        notes: "复杂 mp-html 能力（视频、完整锚点、imgTap 精细控制）蒸汽下为子集；简单图文优先本组件，极复杂详情可再评估原生 rich-text 或端能力。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "content", type: "string", defaultValue: "''", desc: "HTML 字符串" },
              { name: "selectable", type: "boolean", defaultValue: "false", desc: "长按选择复制（端差异）" },
              { name: "tagStyle", type: "object", defaultValue: "{}", desc: "标签默认样式，值为 CSS 字符串" },
              { name: "domain", type: "string", defaultValue: "''", desc: "相对资源补全域名" },
              { name: "lazyLoad / previewImg / copyLink", type: "boolean", defaultValue: "true", desc: "兼容字段；蒸汽子集" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" }
            ],
            events: [
              { name: "load", desc: "内容装载" },
              { name: "ready", desc: "渲染就绪（近似）" },
              { name: "error / imgTap / linkTap", desc: "兼容事件（能力视端）" }
            ],
            slots: [],
            externalClasses: []
          }
        ]
      },
      {
        id: "lazy-load",
        name: "LazyLoad 懒加载",
        group: "数据",
        title: "LazyLoad 图片懒加载",
        desc: "图片懒加载。设置 src 与高度即可；threshold 为延后毫秒；支持 loadingImg / errorImg。",
        usage: "<u-lazy-load src=\"https://example.com/a.jpg\" height=\"160\" :threshold=\"100\" border-radius=\"8\"></u-lazy-load>",
        notes: "蒸汽端 IntersectionObserver 能力不一，本实现以挂载后延时加载为主（immediate 可立即加载），不是完整像素阈值侦测。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "src", type: "string", defaultValue: "''", desc: "图片地址" },
              { name: "height / width", type: "string | number", defaultValue: "150 / 100%", desc: "尺寸" },
              { name: "threshold", type: "string | number", defaultValue: "0", desc: "延后加载 ms" },
              { name: "immediate", type: "boolean", defaultValue: "false", desc: "立即加载" },
              { name: "loadingImg / errorImg", type: "string", defaultValue: "''", desc: "占位 / 失败图" },
              { name: "imgMode", type: "string", defaultValue: "'aspectFill'", desc: "裁剪模式" },
              { name: "borderRadius", type: "string | number", defaultValue: "0", desc: "圆角" }
            ],
            events: [
              { name: "click", desc: "点击" },
              { name: "load", desc: "加载成功" },
              { name: "error", desc: "加载失败" }
            ],
            slots: [],
            externalClasses: []
          }
        ]
      },

      {
        id: "popup",
        name: "Popup 弹出层",
        group: "反馈",
        title: "Popup 弹出层",
        desc: "基础弹出层。position 或 mode 控制方向（top / bottom / left / right / center），mode=\"full\" 可全屏。可开启 closeable 关闭图标。遮罩 z-index 为 0，内容为 1。",
        usage: "<u-popup v-model:show=\"show\" position=\"bottom\" :round=\"true\">\n  <view>\n    <u-text text=\"底部弹层内容\"></u-text>\n    <u-button text=\"关闭\" @click=\"show = false\"></u-button>\n  </view>\n</u-popup>",
        notes: "文档页右侧预览里，弹层会尽量裁切在手机框内（依赖父级 transform 成为 fixed 的包含块）。若某端仍按视口固定，弹层可能盖到文档区。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "position", type: "string", defaultValue: "'bottom'", desc: "弹出位置，top / bottom / left / right / center" },
              { name: "mode", type: "string", defaultValue: "''", desc: "可与 position 二选一；full / fullscreen 为全屏" },
              { name: "overlay", type: "boolean", defaultValue: "true", desc: "是否显示遮罩" },
              { name: "round", type: "[boolean,number,string]", defaultValue: "true", desc: "是否圆角，或圆角大小" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" },
              { name: "safeAreaInsetBottom", type: "boolean", defaultValue: "true", desc: "是否预留底部安全区" },
              { name: "zIndex", type: "number", defaultValue: "10075", desc: "层级" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" },
              { name: "closeable", type: "boolean", defaultValue: "false", desc: "是否显示关闭图标" },
              { name: "closeIconPos", type: "string", defaultValue: "'top-right'", desc: "关闭图标位置：top-right / top-left / bottom-left / bottom-right" },
              { name: "duration", type: "number | string", defaultValue: "300", desc: "开关过渡时长（ms）" },
              { name: "zoom", type: "boolean", defaultValue: "true", desc: "position=center 时是否启用缩放过渡" },
              { name: "safeAreaInsetTop", type: "boolean", defaultValue: "false", desc: "是否预留顶部状态栏安全区" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "open", desc: "打开时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
              { name: "content-class", desc: "内部内容容器的扩展样式类。用法：content-class=\"your-class\"。" }
            ]
          }
        ]
      },
      {
        id: "modal",
        name: "Modal 对话框",
        group: "反馈",
        title: "Modal 对话框",
        desc: "模态对话框。提供标题、内容和确定/取消，支持异步关闭、点击遮罩关闭和底部实心确定按钮。",
        usage: "<u-modal v-model:show=\"show\" title=\"确认提交\" content=\"确定要提交吗？\" :show-cancel-button=\"true\" @confirm=\"onOk\"></u-modal>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\n\nconst onOk = () => {\n  show.value = false\n  uni.showToast({ title: '已提交', icon: 'none' })\n}\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "title", type: "string", defaultValue: "'提示'", desc: "标题" },
              { name: "content", type: "string", defaultValue: "''", desc: "内容文案" },
              { name: "showCancelButton", type: "boolean", defaultValue: "true", desc: "是否显示取消按钮。默认 true，关闭可传 false" },
              { name: "showConfirmButton", type: "boolean", defaultValue: "true", desc: "是否显示确定按钮" },
              { name: "confirmText", type: "string", defaultValue: "'确定'", desc: "确定按钮文字" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字" },
              { name: "confirmColor", type: "string", defaultValue: "''", desc: "确定文字颜色，默认主题主色" },
              { name: "cancelColor", type: "string", defaultValue: "''", desc: "取消文字颜色，默认次要文字色 #606266" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "false", desc: "点击遮罩是否关闭" },
              { name: "asyncClose", type: "boolean", defaultValue: "false", desc: "点击确定后不自动关闭，按钮进入加载态，需自行把 show 设为 false" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "外部受控加载态；配合 asyncClose 可用 ref.clearLoading() / ref.resetLoading() 在失败时解除按钮锁定" },
              { name: "buttonReverse", type: "boolean", defaultValue: "false", desc: "是否对调取消和确定的位置" },
              { name: "confirmButtonShape", type: "string", defaultValue: "''", desc: "确定按钮形状，circle 或 square。设置后隐藏取消按钮，改为底部实心按钮" },
              { name: "width", type: "[string,number]", defaultValue: "''", desc: "对话框宽度，默认 80%。可传 650rpx 等，数字按 rpx" },
              { name: "zIndex", type: "number", defaultValue: "10080", desc: "层级" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "confirm", desc: "点击确定或键盘完成时触发" },
              { name: "cancel", desc: "点击取消时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
              { name: "content-class", desc: "内部内容容器的扩展样式类。用法：content-class=\"your-class\"。" }
            ]
          }
        ]
      },
      {
        id: "toast",
        name: "Toast 轻提示",
        group: "反馈",
        title: "Toast 轻提示",
        desc: "轻提示。页面放置 <u-feedback> 或 <u-toast> 后，调用 showToast / hideToast。成功、失败、警告、信息带彩色圆形图标，加载为转圈。可用 position 出现在顶部、中部或底部。未挂载时回退到 uni.showToast。",
        usage: "<u-feedback></u-feedback>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nshowToast({ title: '操作成功', type: 'success' })\nshowToast({ title: '请检查', type: 'error' })\nshowToast({ title: '说明一下', type: 'info' })\nshowToast({ message: '加载中', type: 'loading' })\n// hideToast()\n</script>",
        notes: "推荐用 u-feedback 作为宿主，不必单独再放 u-toast。",
        sections: [
          {
            title: "u-toast Props",
            props: [
              { name: "zIndex", type: "number", defaultValue: "10090", desc: "层级" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "showToast 参数",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "提示文字。也可传 message，两者等价" },
              { name: "message", type: "string", defaultValue: "''", desc: "提示文字，对齐官方 message，与 title 等价" },
              { name: "type", type: "string", defaultValue: "'default'", desc: "类型：default / success / error / warning / info / loading" },
              { name: "position", type: "string", defaultValue: "'center'", desc: "出现位置：center / top / bottom" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时等同 type=loading，需自行 hideToast" },
              { name: "duration", type: "number", defaultValue: "2000", desc: "显示时长，毫秒。loading 类型不会自动关闭" },
              { name: "overlay", type: "boolean", defaultValue: "false", desc: "是否显示透明遮罩" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "action-sheet",
        name: "ActionSheet 动作面板",
        group: "反馈",
        title: "ActionSheet 动作面板",
        desc: "底部动作面板。选项可带描述、禁用、加载和自定义颜色，取消按钮与选项之间有间隔条。",
        usage: "<u-action-sheet v-model:show=\"show\" title=\"请选择操作\" :actions=\"actions\" cancel-text=\"取消\" @select=\"onSelect\"></u-action-sheet>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\nconst actions = [{ text: '分享' }, { text: '收藏' }, { text: '删除', color: '#C9353A' }]\n\nconst onSelect = (item: any) => {\n  show.value = false\n  uni.showToast({ title: item != null ? item.text : '', icon: 'none' })\n}\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "description", type: "string", defaultValue: "''", desc: "描述文字" },
              { name: "actions", type: "array", defaultValue: "() => []", desc: "选项列表。对象可含 name、subname、disabled、loading、color、fontSize" },
              { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消按钮文字，不为空时显示。默认仍显示「取消」" },
              { name: "closeOnClickAction", type: "boolean", defaultValue: "true", desc: "点击选项后是否关闭" },
              { name: "closeOnClickOverlay", type: "boolean", defaultValue: "true", desc: "点击遮罩是否关闭" },
              { name: "safeAreaInsetBottom", type: "boolean", defaultValue: "true", desc: "是否预留底部安全区" },
              { name: "round", type: "[boolean,number,string]", defaultValue: "true", desc: "圆角，默认开启" }
            ],
            events: [
              { name: "update:show", desc: "用于 v-model:show 同步显隐" },
              { name: "select", desc: "选中选项时触发" },
              { name: "close", desc: "关闭时触发" },
              { name: "cancel", desc: "点击取消时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "alert",
        name: "Alert 警告提示",
        group: "反馈",
        title: "Alert 警告提示",
        desc: "内嵌警告条，支持类型、标题、描述和关闭。",
        usage: "<u-alert type=\"warning\" title=\"请注意\" description=\"这是一条警告提示。\" :closable=\"true\"></u-alert>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "description", type: "string", defaultValue: "''", desc: "辅助说明" },
              { name: "type", type: "string", defaultValue: "'warning'", desc: "主题：primary / success / warning / error / info" },
              { name: "effect", type: "string", defaultValue: "'light'", desc: "色调：light 浅底 / dark 实心" },
              { name: "closable", type: "boolean", defaultValue: "false", desc: "是否可关闭" },
              { name: "showIcon", type: "boolean", defaultValue: "true", desc: "是否显示左侧图标" },
              { name: "center", type: "boolean", defaultValue: "false", desc: "文字是否居中" },
              { name: "fontSize", type: "string | number", defaultValue: "14", desc: "字号，单位 px" }
            ],
            events: [
              { name: "click", desc: "点击组件时触发" },
              { name: "close", desc: "点击关闭时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "notice-bar",
        name: "NoticeBar 通知栏",
        group: "反馈",
        title: "NoticeBar 通知栏",
        desc: "通知栏。默认使用对应主题的浅色底。text 可以是字符串或字符串数组（多条轮播）。mode 支持 closable / link。",
        usage: "<u-notice-bar :text=\"['第一条通知', '第二条通知']\" mode=\"closable\"></u-notice-bar>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string | string[]", defaultValue: "''", desc: "内容；多条时数组轮播。单条 row 模式用位移跑马灯（无 @keyframes）" },
              { name: "type", type: "string", defaultValue: "'warning'", desc: "主题类型" },
              { name: "icon", type: "string", defaultValue: "'bell'", desc: "左侧图标；传空字符串可隐藏" },
              { name: "mode", type: "string", defaultValue: "''", desc: "link 右箭头 / closable 可关闭" },
              { name: "direction", type: "string", defaultValue: "'row'", desc: "row 横向滚动 / column 多条竖向轮播" },
              { name: "step", type: "boolean", defaultValue: "false", desc: "步进轮播（多条文案时生效）" },
              { name: "speed", type: "number", defaultValue: "80", desc: "横向滚动速度相关（越大越快）" },
              { name: "duration", type: "string | number", defaultValue: "2000", desc: "竖向/步进轮播周期，单位 ms" },
              { name: "fontSize", type: "string | number", defaultValue: "14", desc: "字号，单位 px" },
              { name: "color", type: "string", defaultValue: "''", desc: "文字颜色" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" },
              { name: "url", type: "string", defaultValue: "''", desc: "点击跳转路径" },
              { name: "linkType", type: "string", defaultValue: "'navigateTo'", desc: "跳转方式" }
            ],
            events: [
              { name: "click", desc: "点击时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "top-tips",
        name: "TopTips 顶部提示",
        group: "反馈",
        title: "TopTips 顶部提示",
        desc: "顶部提示条。页面放置 <u-feedback> 或 <u-top-tips> 后调用 showTopTips / hideTopTips。type 支持 primary / success / warning / error / info。",
        usage: "<u-feedback></u-feedback>\n\n<script setup lang=\"ts\">\nimport { showTopTips } from '@/uni_modules/ux-ui/index.ts'\nshowTopTips({ title: '这是顶部提示', type: 'primary', duration: 2000 })\n</script>",
        notes: "推荐用 u-feedback 作为宿主，不必单独再放 u-top-tips。组件本身无需传 props。",
        sections: [
          {
            title: "showTopTips 参数",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "提示文字" },
              { name: "type", type: "string", defaultValue: "'primary'", desc: "背景类型：primary / success / warning / error / info" },
              { name: "duration", type: "number", defaultValue: "2000", desc: "显示时长，毫秒" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "notify",
        name: "Notify 消息提示",
        group: "反馈",
        title: "Notify 消息提示",
        desc: "顶部消息通知。页面放置 <u-feedback> 或 <u-notify> 后调用 showNotify / hideNotify。type 支持 primary / success / warning / error / info。",
        usage: "<u-feedback></u-feedback>\n\n<script setup lang=\"ts\">\nimport { showNotify } from '@/uni_modules/ux-ui/index.ts'\nshowNotify({ message: '保存成功', type: 'success', duration: 3000 })\n</script>",
        notes: "蒸汽模式没有 Teleport，必须在当前页挂宿主。推荐用 u-feedback，不必再单独放 u-notify。也可用 title 作为 message 的别名。与 TopTips 并存：TopTips 仍可用，Notify 的参数更靠近官方。",
        sections: [
          {
            title: "showNotify 参数",
            props: [
              { name: "message", type: "string", defaultValue: "''", desc: "通知文字" },
              { name: "title", type: "string", defaultValue: "''", desc: "同 message，兼容别名" },
              { name: "type", type: "string", defaultValue: "'primary'", desc: "背景类型：primary / success / warning / error / info" },
              { name: "duration", type: "number", defaultValue: "3000", desc: "显示时长，毫秒，0 为不自动关闭" },
              { name: "color", type: "string", defaultValue: "''", desc: "文字颜色，默认白色" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色，默认按 type" },
              { name: "safeAreaInsetTop", type: "boolean", defaultValue: "true", desc: "是否预留顶部安全区" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "collapse",
        group: "反馈",
        title: "Collapse 折叠面板",
        desc: "折叠面板。accordion 为手风琴模式时，v-model 是当前 name；否则为 name 数组。",
        usage: "<u-collapse v-model=\"open\">\n  <u-collapse-item title=\"标题一\" name=\"1\">\n    <u-text text=\"内容一\"></u-text>\n  </u-collapse-item>\n  <u-collapse-item title=\"标题二\" name=\"2\">\n    <u-text text=\"内容二\"></u-text>\n  </u-collapse-item>\n</u-collapse>\n\n<script setup lang=\"ts\">\nconst open = ref(['1'])\n</script>",
        notes: "",
        sections: [
          {
            title: "u-collapse Props",
            props: [
              { name: "modelValue", type: "[string,number,array]", defaultValue: "() => []", desc: "当前值，配合 v-model 使用" },
              { name: "accordion", type: "boolean", defaultValue: "false", desc: "是否手风琴模式，同时只展开一项" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-collapse-item Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "name", type: "[string,number]", defaultValue: "''", desc: "标识名称" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "swipe-action",
        name: "SwipeAction 滑动操作",
        group: "反馈",
        title: "SwipeAction 滑动操作",
        desc: "左滑露出操作按钮。options 提供按钮文案和颜色。",
        usage: "<u-swipe-action :options=\"[{ text: '删除', name: 'delete', style: { backgroundColor: '#dc3d3d' } }]\" @click=\"onClick\">\n  <view><u-text text=\"向左滑动显示删除\"></u-text></view>\n</u-swipe-action>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "options", type: "array", defaultValue: "() => []", desc: "选项列表" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "threshold", type: "number", defaultValue: "40", desc: "显示阈值或滑动阈值" }
            ],
            events: [
              { name: "click", desc: "点击时触发" },
              { name: "open", desc: "打开时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "overlay",
        name: "Overlay 遮罩",
        group: "反馈",
        title: "Overlay 遮罩",
        desc: "全屏遮罩。z-index 规则与弹层一致：遮罩本身为 0（相对根节点）。可单独使用。",
        usage: "<u-overlay v-model:show=\"show\" @click=\"show = false\"></u-overlay>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示遮罩" },
              { name: "zIndex", type: "number", defaultValue: "10070", desc: "层级" },
              { name: "opacity", type: "number", defaultValue: "0.55", desc: "遮罩透明度" },
              { name: "duration", type: "number", defaultValue: "200", desc: "动画或间隔时长（毫秒）" }
            ],
            events: [
              { name: "click", desc: "点击时触发" },
              { name: "update:show", desc: "用于 v-model:show 同步显隐" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "mask",
        name: "Mask 遮罩",
        group: "反馈",
        title: "Mask 遮罩",
        desc: "u-overlay 的薄封装，API 接近，可按习惯选用其中一个。",
        usage: "<u-mask v-model:show=\"show\" @click=\"show = false\"></u-mask>\n\n<script setup lang=\"ts\">\nconst show = ref(false)\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "zIndex", type: "number", defaultValue: "10070", desc: "层级" },
              { name: "opacity", type: "number", defaultValue: "0.55", desc: "遮罩透明度" }
            ],
            events: [
              { name: "click", desc: "点击时触发" },
              { name: "update:show", desc: "用于 v-model:show 同步显隐" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "loading",
        name: "Loading 加载",
        group: "反馈",
        title: "Loading 加载",
        desc: "加载指示器，支持转圈和点状，可附带文字。",
        usage: "<u-loading :show=\"true\" mode=\"spinner\" text=\"加载中\"></u-loading>\n<u-loading :show=\"true\" mode=\"dots\" text=\"点状\" :vertical=\"true\"></u-loading>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "true", desc: "是否显示" },
              { name: "mode", type: "string", defaultValue: "'spinner'", desc: "spinner 或 dots" },
              { name: "size", type: "[string,number]", defaultValue: "40", desc: "尺寸" },
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "color", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "vertical", type: "boolean", defaultValue: "false", desc: "是否纵向排列" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "loading-icon",
        name: "LoadingIcon 加载动画",
        group: "反馈",
        title: "LoadingIcon 加载动画",
        desc: "官方同名加载图标。蒸汽模式用定时器旋转，无 @keyframes。可与 u-loading 互换常见用法。",
        usage: "<u-loading-icon :show=\"true\" mode=\"circle\" :size=\"28\" color=\"#c8c9cc\" text=\"加载中\"></u-loading-icon>",
        notes: "vapor：动画为 setInterval 改 transform，非 CSS @keyframes。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "true", desc: "是否显示" },
              { name: "mode", type: "string", defaultValue: "'circle'", desc: "circle / spinner / semicircle / dots" },
              { name: "size", type: "string | number", defaultValue: "24", desc: "图标大小（px）" },
              { name: "color", type: "string", defaultValue: "'#c8c9cc'", desc: "颜色" },
              { name: "text", type: "string", defaultValue: "''", desc: "右侧或下方文字" },
              { name: "vertical", type: "boolean", defaultValue: "false", desc: "文字是否在下方" }
            ],
            events: [],
            slots: [],
            externalClasses: []
          }
        ]
      },
      {
        id: "loading-page",
        name: "LoadingPage 加载页",
        group: "反馈",
        title: "LoadingPage 加载页",
        desc: "全屏加载页，覆盖页面内容，适合首屏或路由切换。",
        usage: "<u-loading-page :loading=\"true\" loading-text=\"正在加载\"></u-loading-page>",
        notes: "蒸汽模式使用 fixed 定位，不依赖 Teleport。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "loading", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "loadingText", type: "string", defaultValue: "'正在加载'", desc: "提示文字" },
              { name: "loadingMode", type: "string", defaultValue: "'circle'", desc: "传给 LoadingIcon 的 mode" },
              { name: "bgColor", type: "string", defaultValue: "'#ffffff'", desc: "背景色" },
              { name: "iconSize", type: "string | number", defaultValue: "28", desc: "图标大小" },
              { name: "loadingColor", type: "string", defaultValue: "'#c8c9cc'", desc: "图标颜色" }
            ],
            events: [],
            slots: [{ name: "default", desc: "自定义文案区" }],
            externalClasses: []
          }
        ]
      },

      {
        id: "status-bar",
        name: "StatusBar 状态栏",
        group: "导航",
        title: "StatusBar 状态栏",
        desc: "状态栏高度占位，常与 Navbar 搭配。",
        usage: "<u-status-bar bg-color=\"#ffffff\"></u-status-bar>",
        notes: "",
        sections: [{ title: "Props", props: [
          { name: "bgColor", type: "string", defaultValue: "'transparent'", desc: "背景色" }
        ], events: [], slots: [], externalClasses: [] }]
      },
      {
        id: "toolbar",
        name: "Toolbar 工具条",
        group: "反馈",
        title: "Toolbar 工具条",
        desc: "取消/确认工具条，常用于选择器顶部。",
        usage: "<u-toolbar title=\"请选择\" @confirm=\"onOk\" @cancel=\"onCancel\"></u-toolbar>",
        notes: "确认色默认主题主色 #2A63D4。",
        sections: [{ title: "Props", props: [
          { name: "show", type: "boolean", defaultValue: "true", desc: "是否显示" },
          { name: "title", type: "string", defaultValue: "''", desc: "标题" },
          { name: "cancelText", type: "string", defaultValue: "'取消'", desc: "取消文案" },
          { name: "confirmText", type: "string", defaultValue: "'确认'", desc: "确认文案" },
          { name: "confirmColor", type: "string", defaultValue: "主题主色", desc: "确认颜色" }
        ], events: [
          { name: "cancel", desc: "点击取消" },
          { name: "confirm", desc: "点击确认" }
        ], slots: [], externalClasses: [] }]
      },
      {
        id: "tooltip",
        name: "Tooltip 文字提示",
        group: "反馈",
        title: "Tooltip 文字提示",
        desc: "点击或长按显示气泡提示，可复制。",
        usage: "<u-tooltip text=\"提示内容\" :show-copy=\"true\"><u-text text=\"点我\"></u-text></u-tooltip>",
        notes: "蒸汽无 Teleport，相对触发器定位。",
        sections: [{ title: "Props", props: [
          { name: "text", type: "string", defaultValue: "''", desc: "提示文字" },
          { name: "direction", type: "string", defaultValue: "'top'", desc: "top / bottom" },
          { name: "showCopy", type: "boolean", defaultValue: "false", desc: "显示复制" },
          { name: "bgColor", type: "string", defaultValue: "'#303133'", desc: "背景色" }
        ], events: [
          { name: "click", desc: "切换显示" },
          { name: "copy", desc: "点击复制" }
        ], slots: [{ name: "default", desc: "触发器" }], externalClasses: [] }]
      },
      {
        id: "avatar-group",
        name: "AvatarGroup 头像组",
        group: "基础",
        title: "AvatarGroup 头像组",
        desc: "头像叠放，超出显示 +N。",
        usage: "<u-avatar-group :urls=\"avatarUrls\" :max-count=\"4\" :size=\"40\"></u-avatar-group>",
        notes: "",
        sections: [{ title: "Props", props: [
          { name: "urls", type: "array", defaultValue: "[]", desc: "头像 URL 或对象数组" },
          { name: "maxCount", type: "string | number", defaultValue: "5", desc: "最多展示" },
          { name: "size", type: "string | number", defaultValue: "40", desc: "尺寸" },
          { name: "gap", type: "string | number", defaultValue: "-10", desc: "重叠间距" },
          { name: "keyName", type: "string", defaultValue: "'url'", desc: "对象取值字段" }
        ], events: [{ name: "click", desc: "点击头像 index" }], slots: [], externalClasses: [] }]
      },

      {
        id: "loading-popup",
        name: "LoadingPopup 加载弹层",
        group: "反馈",
        title: "LoadingPopup 加载弹层",
        desc: "屏中遮罩加加载。页面放置 <u-loading-popup> 后调用 showLoadingPopup / hideLoadingPopup。",
        usage: "<u-loading-popup></u-loading-popup>\n\n<script setup lang=\"ts\">\nimport { showLoadingPopup, hideLoadingPopup } from '@/uni_modules/ux-ui/index.ts'\nshowLoadingPopup('请稍候')\n// 结束后 hideLoadingPopup()\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "text", type: "string", defaultValue: "'加载中'", desc: "文字内容" },
              { name: "zIndex", type: "number", defaultValue: "10080", desc: "层级" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "empty",
        name: "Empty 空状态",
        group: "数据",
        title: "Empty 空状态",
        desc: "空状态占位。每个 mode 使用内置图标字体渲染（来自 Tabler Icons，见 NOTICE.md），颜色跟随主题，暗色下自动适配。mode 支持 data / list / search / error / network / wifi / message / news / cart / car / favor / permission / order / page / address / coupon / history / comment，也可传入自定义图片和文案。默认插槽可放按钮。",
        usage: "<u-empty mode=\"search\" text=\"这里演示空状态\"></u-empty>",
        notes: "默认用图标字体渲染，不依赖外部插画文件。icon 传入 http / data: / 绝对路径时覆盖为自定义图片，传入图标名时渲染对应图标；mode 名称与公开 API 保持兼容。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容，空则用 mode 预设" },
              { name: "tip", type: "string", defaultValue: "''", desc: "兼容别名，等同 text" },
              { name: "mode", type: "string", defaultValue: "'data'", desc: "预设：data/list/search/error/network/wifi/message/news/cart/car/favor/permission/order/page/address/coupon/history/comment" },
              { name: "icon", type: "string", defaultValue: "''", desc: "自定义图片路径（http / data: / 以 / 开头）或图标名；为空则使用当前 mode 的内置图标" },
              { name: "textColor", type: "string", defaultValue: "'#c0c4cc'", desc: "文字颜色" },
              { name: "textSize", type: "string | number", defaultValue: "14", desc: "文字大小，单位 px" },
              { name: "iconColor", type: "string", defaultValue: "''", desc: "图标颜色" },
              { name: "iconSize", type: "string | number", defaultValue: "90", desc: "图标大小，单位 px" },
              { name: "width", type: "string | number", defaultValue: "160", desc: "图标容器宽，单位 px" },
              { name: "height", type: "string | number", defaultValue: "160", desc: "图标容器高，单位 px" },
              { name: "show", type: "boolean", defaultValue: "true", desc: "是否显示" },
              { name: "marginTop", type: "string | number", defaultValue: "0", desc: "上边距，单位 px" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，可在文案下方放置按钮等操作" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "result",
        name: "Result 状态结果",
        group: "数据",
        title: "Result 状态结果",
        desc: "用于反馈操作结果或异常状态（支付成功、提交审核、无权限、网络异常重试），内置 5 种语义状态与图标，支持信息摘要插槽、主次操作按钮以及卡片/全屏两种布局。",
        usage: "<u-result\n  status=\"success\"\n  title=\"支付成功\"\n  description=\"订单已进入备货流程，预计今日发出\"\n  primary-text=\"查看订单\"\n  secondary-text=\"返回首页\"\n  @primary=\"onViewOrder\"\n  @secondary=\"onBackHome\"\n></u-result>",
        notes: "status 支持 success / error / warning / info / network 五种语义状态，自动适配 4 套主题预设与暗色模式。网络异常重试场景可配合 primary-loading 实现请求中防连点。",
        sections: [
          {
            title: "Result",
            props: [
              { name: "status", type: "'success' | 'error' | 'warning' | 'info' | 'network'", defaultValue: "'info'", desc: "语义状态类型，自动匹配内置图标与主题色" },
              { name: "title", type: "string", defaultValue: "''", desc: "主标题，为空时按 status 使用默认文案" },
              { name: "description", type: "string", defaultValue: "''", desc: "副说明文案" },
              { name: "icon", type: "string", defaultValue: "''", desc: "自定义图标名（覆盖 status 默认图标）" },
              { name: "iconColor", type: "string", defaultValue: "''", desc: "自定义图标颜色" },
              { name: "iconSize", type: "string | number", defaultValue: "44", desc: "图标字号，数字默认 px" },
              { name: "primaryText", type: "string", defaultValue: "''", desc: "主操作按钮文案，为空时不渲染" },
              { name: "primaryType", type: "string", defaultValue: "'primary'", desc: "主按钮类型" },
              { name: "primaryLoading", type: "boolean", defaultValue: "false", desc: "主按钮加载态（适合弱网重试）" },
              { name: "primaryDisabled", type: "boolean", defaultValue: "false", desc: "是否禁用主按钮" },
              { name: "secondaryText", type: "string", defaultValue: "''", desc: "次操作按钮文案，为空时不渲染" },
              { name: "secondaryType", type: "string", defaultValue: "'default'", desc: "次按钮类型" },
              { name: "fullscreen", type: "boolean", defaultValue: "false", desc: "是否全屏居中布局，false 为卡片布局" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "自定义背景色" }
            ],
            events: [
              { name: "primary", desc: "点击主操作按钮时触发" },
              { name: "secondary", desc: "点击次操作按钮时触发" }
            ],
            slots: [
              { name: "icon", desc: "自定义顶部图标区域" },
              { name: "extra", desc: "中间信息摘要区域（如订单金额、流水号卡片）" },
              { name: "default", desc: "默认插槽，位于摘要区下方" },
              { name: "actions", desc: "自定义底部操作按钮区域" }
            ],
            externalClasses: [
            ]
          }
        ]
      }
    ]
  },
  {
    title: "布局",
    items: [
      {
        id: "line",
        name: "Line 线条",
        group: "布局",
        title: "Line 线条",
        desc: "线条，可横向或纵向，支持发丝线。",
        usage: "<u-line></u-line>\n<u-line direction=\"col\" length=\"80\"></u-line>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "color", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "length", type: "[string,number]", defaultValue: "'100%'", desc: "线条长度" },
              { name: "direction", type: "string", defaultValue: "'row'", desc: "方向，row 或 column" },
              { name: "hairline", type: "boolean", defaultValue: "true", desc: "是否使用细边框" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "divider",
        name: "Divider 分割线",
        group: "布局",
        title: "Divider 分割线",
        desc: "带可选文字的分割线。",
        usage: "<u-divider text=\"没有更多了\"></u-divider>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "hairline", type: "boolean", defaultValue: "true", desc: "是否使用细边框" },
              { name: "dashed", type: "boolean", defaultValue: "false", desc: "是否虚线" },
              { name: "color", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "lineColor", type: "string", defaultValue: "''", desc: "线条颜色" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "card",
        name: "Card 卡片",
        group: "布局",
        title: "Card 卡片",
        desc: "卡片。头部可配置标题、副标题和缩略图，主体与底部用插槽传入。",
        usage: "<u-card title=\"素胚勾勒出青花，笔锋浓转淡\" sub-title=\"2020-05-15\" thumb=\"/static/ux-ui/album-1.png\">\n  <view class=\"body\">卡片主体内容</view>\n  <view slot=\"foot\">30评论</view>\n</u-card>",
        notes: "本组件按社区沿用的卡片 API 实现，并在预览中可交互。margin 需带单位；full 为 true 时左右边距失效。没有 foot 插槽时不会画出空底栏。主色仍为 #2A63D4。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "full", type: "boolean", defaultValue: "false", desc: "是否通栏（左右不留白）" },
              { name: "title", type: "string", defaultValue: "''", desc: "头部左侧标题" },
              { name: "titleColor", type: "string", defaultValue: "#303133", desc: "标题颜色" },
              { name: "titleSize", type: "string | number", defaultValue: "30", desc: "标题字号，数字为 rpx" },
              { name: "subTitle", type: "string", defaultValue: "''", desc: "头部右侧副标题" },
              { name: "subTitleColor", type: "string", defaultValue: "#909399", desc: "副标题颜色" },
              { name: "subTitleSize", type: "string | number", defaultValue: "26", desc: "副标题字号，数字为 rpx" },
              { name: "extra", type: "string", defaultValue: "''", desc: "兼容别名，subTitle 为空时作为右侧文字" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示外边框" },
              { name: "index", type: "string | number", defaultValue: "''", desc: "点击回调中的卡片标识" },
              { name: "margin", type: "string", defaultValue: "'30rpx'", desc: "外边距，需带单位" },
              { name: "borderRadius", type: "string | number", defaultValue: "16", desc: "圆角，数字为 rpx" },
              { name: "headStyle / bodyStyle / footStyle", type: "object", defaultValue: "{}", desc: "头部 / 主体 / 底部自定义样式" },
              { name: "headBorderBottom", type: "boolean", defaultValue: "true", desc: "是否显示头部下边框" },
              { name: "footBorderTop", type: "boolean", defaultValue: "true", desc: "是否显示底部上边框" },
              { name: "thumb", type: "string", defaultValue: "''", desc: "左上角缩略图路径" },
              { name: "thumbWidth", type: "string | number", defaultValue: "60", desc: "缩略图边长，数字为 rpx" },
              { name: "thumbCircle", type: "boolean", defaultValue: "false", desc: "缩略图是否圆形" },
              { name: "padding", type: "string | number", defaultValue: "30", desc: "头、身、底内边距，数字为 rpx" },
              { name: "showHead", type: "boolean", defaultValue: "true", desc: "是否显示头部" },
              { name: "showFoot", type: "boolean", defaultValue: "true", desc: "是否显示底部（需提供 foot 插槽）" },
              { name: "boxShadow", type: "string", defaultValue: "'none'", desc: "外围阴影" },
              { name: "shadow", type: "boolean | string", defaultValue: "''", desc: "true 使用内置浅影，或传入阴影 CSS" },
              { name: "clickable", type: "boolean", defaultValue: "false", desc: "是否开启卡片按下态反馈" }
            ],
            events: [
              { name: "click", desc: "卡片任意位置被点击，回调 index" },
              { name: "headClick", desc: "点击头部，回调 index" },
              { name: "bodyClick", desc: "点击主体，回调 index" },
              { name: "footClick", desc: "点击底部，回调 index" }
            ],
            slots: [
              { name: "head", desc: "自定义头部" },
              { name: "body / default", desc: "主体内容" },
              { name: "foot", desc: "底部内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "grid",
        name: "Grid 宫格",
        group: "数据",
        title: "Grid 宫格",
        desc: "宫格布局。u-grid 设置列数，u-grid-item 为格子。",
        usage: "<u-grid :col=\"4\">\n  <u-grid-item name=\"home\">\n    <u-icon name=\"home\" size=\"36\"></u-icon>\n    <u-text text=\"首页\" size=\"22\"></u-text>\n  </u-grid-item>\n</u-grid>",
        notes: "col / border / align 写在 u-grid；子项 name / bgColor，点击会冒泡到 grid 的 click。",
        sections: [
          {
            title: "u-grid Props",
            props: [
              { name: "col", type: "number", defaultValue: "3", desc: "每行列数" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示边框" },
              { name: "gap", type: "number", defaultValue: "0", desc: "gap" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-grid-item Props",
            props: [
              { name: "name", type: "[string,number]", defaultValue: "''", desc: "标识名称" },
              { name: "clickable", type: "boolean", defaultValue: "true", desc: "是否开启宫格项按下态反馈" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "swiper",
        name: "Swiper 轮播",
        group: "数据",
        title: "Swiper 轮播",
        desc: "对官方 swiper 的封装。list 可以是图片地址字符串，或 { image, title } 对象。",
        usage: "<u-swiper :list=\"[{ url: '/static/ux-ui/swiper-1.png', title: '轮播 1' }, { url: '/static/ux-ui/swiper-2.png', title: '轮播 2' }]\" height=\"140\" :indicator=\"true\" :autoplay=\"false\"></u-swiper>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "list", type: "array", defaultValue: "() => []", desc: "数据列表" },
              { name: "height", type: "[number,string]", defaultValue: "300", desc: "轮播高度，数字按 rpx" },
              { name: "autoplay", type: "boolean", defaultValue: "true", desc: "是否自动播放或自动开始" },
              { name: "circular", type: "boolean", defaultValue: "true", desc: "是否衔接滑动" },
              { name: "interval", type: "number", defaultValue: "3000", desc: "自动播放间隔（毫秒）" },
              { name: "duration", type: "number", defaultValue: "500", desc: "动画或间隔时长（毫秒）" },
              { name: "indicator", type: "boolean", defaultValue: "true", desc: "是否显示指示点" },
              { name: "indicatorColor", type: "string", defaultValue: "'rgba(255,255,255,0.5)'", desc: "指示点颜色" },
              { name: "indicatorActiveColor", type: "string", defaultValue: "'#ffffff'", desc: "当前指示点颜色" },
              { name: "current", type: "number", defaultValue: "0", desc: "当前索引或当前步骤" },
              { name: "imgMode", type: "string", defaultValue: "'aspectFill'", desc: "图片裁剪模式" },
              { name: "keyName", type: "string", defaultValue: "'image'", desc: "选项文本字段名" },
              { name: "titleName", type: "string", defaultValue: "'title'", desc: "titleName" }
            ],
            events: [
              { name: "change", desc: "值变化时触发" },
              { name: "click", desc: "点击时触发" },
              { name: "update:current", desc: "用于 v-model:current 同步当前项" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "steps",
        name: "Steps 步骤条",
        group: "布局",
        title: "Steps 步骤条",
        desc: "步骤条。list 提供 title / desc，current 表示当前步骤（从 0 起，已完成项小于等于 current）。可横向或纵向。",
        usage: "<u-steps :list=\"[{ title: '下单' }, { title: '发货' }, { title: '签收' }]\" :current=\"1\"></u-steps>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "list", type: "array", defaultValue: "[]", desc: "步骤数组，元素可为字符串或 { title, desc, error, iconSize }" },
              { name: "current", type: "number | string", defaultValue: "0", desc: "当前步骤，从 0 开始" },
              { name: "direction", type: "string", defaultValue: "'row'", desc: "row 横向 / column 竖向" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活色" },
              { name: "inactiveColor", type: "string", defaultValue: "''", desc: "未激活色" },
              { name: "activeIcon", type: "string", defaultValue: "''", desc: "已完成步骤图标名" },
              { name: "inactiveIcon", type: "string", defaultValue: "''", desc: "未激活步骤图标名" },
              { name: "dot", type: "boolean", defaultValue: "false", desc: "是否点状步骤" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "time-line",
        name: "TimeLine 时间轴",
        group: "布局",
        title: "TimeLine 时间轴",
        desc: "时间轴。在 u-time-line 中放置多个 u-time-line-item。",
        usage: "<u-time-line>\n  <u-time-line-item title=\"已下单\" time=\"10:00\"></u-time-line-item>\n  <u-time-line-item title=\"已发货\" time=\"12:30\"></u-time-line-item>\n</u-time-line>",
        notes: "",
        sections: [
          {
            title: "u-time-line Props",
            props: [
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-time-line-item Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "time", type: "string", defaultValue: "''", desc: "倒计时毫秒数，或时间文案" },
              { name: "color", type: "string", defaultValue: "''", desc: "颜色" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "skeleton",
        name: "Skeleton 骨架屏",
        group: "数据",
        title: "Skeleton 骨架屏",
        desc: "骨架屏。占位色 #F1F2F4、圆角 3px；呼吸动画用 opacity/setInterval（蒸汽模式不用 @keyframes）。",
        usage: "<u-skeleton :loading=\"loading\" :avatar=\"true\" :title=\"true\" :rows=\"3\"></u-skeleton>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "loading", type: "boolean", defaultValue: "true", desc: "是否显示骨架" },
              { name: "animate", type: "boolean", defaultValue: "true", desc: "是否呼吸动画" },
              { name: "avatar", type: "boolean", defaultValue: "false", desc: "是否显示头像占位" },
              { name: "avatarSize", type: "number | string", defaultValue: "32", desc: "头像尺寸 px" },
              { name: "avatarShape", type: "string", defaultValue: "'circle'", desc: "circle | square" },
              { name: "title", type: "boolean", defaultValue: "true", desc: "是否显示标题占位" },
              { name: "titleWidth", type: "number | string", defaultValue: "'50%'", desc: "标题宽度" },
              { name: "titleHeight", type: "number | string", defaultValue: "18", desc: "标题高度 px" },
              { name: "rows", type: "number", defaultValue: "3", desc: "段落行数" },
              { name: "rowsWidth", type: "number | string | array", defaultValue: "'100%'", desc: "行宽" },
              { name: "rowsHeight", type: "number | string | array", defaultValue: "18", desc: "行高 px" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "sticky",
        name: "Sticky 吸顶",
        group: "布局",
        title: "Sticky 吸顶",
        desc: "吸顶容器，使用 position: sticky。",
        usage: "<u-sticky :offset-top=\"0\">\n  <u-text text=\"吸顶标题\"></u-text>\n</u-sticky>",
        notes: "写在 scroll-view 内或目标端不支持 sticky 时可能无效。请在页面滚动容器中验证。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "offsetTop", type: "[number,string]", defaultValue: "0", desc: "吸顶时距顶部的距离" },
              { name: "zIndex", type: "number", defaultValue: "99", desc: "层级" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "no-network",
        name: "NoNetwork 无网络",
        group: "布局",
        title: "NoNetwork 无网络",
        desc: "无网络提示。auto 为 true 时监听网络状态；也可传入 show 强制展示。右侧预览同时展示在线引导态与离线态。",
        usage: "<u-no-network :auto=\"false\" :show=\"true\" @retry=\"onRetry\"></u-no-network>",
        notes: "默认 auto=true：有网时不渲染，断网时展示提示与重试。文档预览用 auto=false 强制展示离线 UI，并额外给出「网络正常」引导示意，便于对照官方文档的在线/离线说明。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "tips", type: "string", defaultValue: "'哎呀，网络信号丢失'", desc: "提示文案（对齐官方）" },
              { name: "image", type: "string", defaultValue: "''", desc: "图标名或图片地址" },
              { name: "zIndex", type: "string | number", defaultValue: "''", desc: "层级" },
              { name: "auto", type: "boolean", defaultValue: "true", desc: "是否自动根据网络状态显示" }
            ],
            events: [
              { name: "retry", desc: "点击重新加载时触发" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "waterfall",
        name: "Waterfall 瀑布流",
        group: "数据",
        title: "Waterfall 瀑布流",
        desc: "真正的两列瀑布流：按左右列当前高度把新卡片放进较短一侧。支持 v-model / add-time / id-key / clear / remove 与 left、right 插槽；也可用 :list 单向传入。默认按 image / title / desc 渲染卡片。",
        usage: "<u-waterfall v-model=\"flowList\" :add-time=\"80\" id-key=\"id\"></u-waterfall>",
        notes: "文档预览的 phone-inner 有 transform:scale，测高比较的是两列相对高度，不影响分列。图片请用本地路径。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue / v-model", type: "array", defaultValue: "[]", desc: "瀑布流数据（推荐）" },
              { name: "list", type: "array", defaultValue: "[]", desc: "兼容：单向列表" },
              { name: "addTime", type: "number | string", defaultValue: "200", desc: "单条入队间隔（ms）" },
              { name: "idKey", type: "string", defaultValue: "'id'", desc: "唯一键名，供 remove 使用" },
              { name: "srcKey", type: "string", defaultValue: "'image'", desc: "默认卡片图片字段" },
              { name: "titleKey", type: "string", defaultValue: "'title'", desc: "默认卡片标题字段" },
              { name: "descKey", type: "string", defaultValue: "'desc'", desc: "默认卡片描述字段" },
              { name: "gap", type: "number | string", defaultValue: "8", desc: "列内间距（rpx，下边距为 2×gap）" },
              { name: "borderRadius", type: "number | string", defaultValue: "8", desc: "默认卡片圆角（rpx）" }
            ],
            events: [
              { name: "click", desc: "点击默认卡片，回调 { item, index }" },
              { name: "update:modelValue", desc: "v-model 同步" }
            ],
            slots: [
              { name: "left", desc: "左列，作用域参数 leftList" },
              { name: "right", desc: "右列，作用域参数 rightList" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "cell",
        name: "Cell 单元格",
        group: "布局",
        title: "Cell 单元格",
        desc: "列表单元格与分组。可显示标题、值、说明和右侧箭头。",
        usage: "<u-cell-group title=\"常用入口\">\n  <u-cell title=\"个人资料\" value=\"已完善\" :is-link=\"true\" @click=\"onClick\"></u-cell>\n  <u-cell title=\"账号安全\" label=\"建议开启两步验证\" :is-link=\"true\"></u-cell>\n</u-cell-group>",
        notes: "本页预览在基础用法后面还有「实战：设置页」页面片段，可直接操作。",
        sections: [
          {
            title: "u-cell Props",
            props: [
              { name: "title", type: "string | number", defaultValue: "''", desc: "左侧标题" },
              { name: "label", type: "string | number", defaultValue: "''", desc: "标题下方描述" },
              { name: "value", type: "string | number", defaultValue: "''", desc: "右侧内容" },
              { name: "icon", type: "string", defaultValue: "''", desc: "左侧图标名" },
              { name: "isLink", type: "boolean", defaultValue: "false", desc: "是否显示右侧箭头并开启点击反馈" },
              { name: "clickable", type: "boolean", defaultValue: "false", desc: "是否开启点击反馈" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示下边框" },
              { name: "required", type: "boolean", defaultValue: "false", desc: "是否显示必填星号" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用" },
              { name: "center", type: "boolean", defaultValue: "false", desc: "内容是否垂直居中" },
              { name: "url", type: "string", defaultValue: "''", desc: "点击跳转路径" },
              { name: "linkType", type: "string", defaultValue: "'navigateTo'", desc: "跳转方式" },
              { name: "rightIcon", type: "string", defaultValue: "'arrow'", desc: "右侧箭头图标名" },
              { name: "arrowDirection", type: "string", defaultValue: "'right'", desc: "箭头方向：right / left / up / down" },
              { name: "size", type: "string", defaultValue: "''", desc: "传 large 时加大内边距与字号" },
              { name: "name", type: "string | number", defaultValue: "''", desc: "click 回调标识" },
              { name: "stop", type: "boolean", defaultValue: "true", desc: "是否阻止冒泡" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
              { name: "icon", desc: "自定义左侧图标（勿再传 icon）" },
              { name: "title", desc: "自定义左侧标题" },
              { name: "label", desc: "自定义描述" },
              { name: "value", desc: "自定义右侧内容" },
              { name: "right / right-icon", desc: "右侧扩展；right-icon 用于替换箭头" }
            ],
            externalClasses: [
              { name: "value-class", desc: "内部右侧数值文字的扩展样式类。用法：value-class=\"your-class\"。" },
              { name: "right-class", desc: "内部右侧区域的扩展样式类。用法：right-class=\"your-class\"。" }
            ]
          },
          {
            title: "u-cell-group Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示边框" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      }
    ]
  },
  {
    title: "导航",
    items: [
      {
        id: "navbar",
        name: "Navbar 导航栏",
        group: "导航",
        title: "Navbar 导航栏",
        desc: "自定义导航栏。建议页面 navigationStyle 为 custom。fixed + placeholder 可避免内容顶入状态栏。",
        usage: "<u-navbar title=\"组件文档\" :left-arrow=\"true\" :auto-back=\"true\" :placeholder=\"true\" :fixed=\"true\"></u-navbar>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "leftArrow", type: "boolean", defaultValue: "false", desc: "是否显示左侧返回箭头" },
              { name: "leftText", type: "string", defaultValue: "''", desc: "左侧文字" },
              { name: "rightText", type: "string", defaultValue: "''", desc: "右侧文字" },
              { name: "fixed", type: "boolean", defaultValue: "true", desc: "是否固定定位" },
              { name: "placeholder", type: "boolean", defaultValue: "true", desc: "fixed 时是否占位，避免内容顶到导航下" },
              { name: "safeAreaInsetTop", type: "boolean", defaultValue: "true", desc: "是否预留顶部状态栏" },
              { name: "border", type: "boolean", defaultValue: "false", desc: "是否显示边框" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" },
              { name: "titleColor", type: "string", defaultValue: "''", desc: "标题颜色" },
              { name: "autoBack", type: "boolean", defaultValue: "false", desc: "点击左侧是否自动返回" },
              { name: "fallbackUrl", type: "string", defaultValue: "'/pages/index/index'", desc: "autoBack 且页面栈仅剩 1 页时的兜底跳转地址" },
              { name: "fallbackType", type: "string", defaultValue: "'reLaunch'", desc: "兜底跳转方式：reLaunch / switchTab / redirectTo" },
              { name: "leftIcon", type: "string", defaultValue: "''", desc: "左侧图标名。设置 leftArrow 时默认 arrow-left" },
              { name: "rightIcon", type: "string", defaultValue: "''", desc: "右侧图标名，取值同 u-icon" },
              { name: "leftIconColor", type: "string", defaultValue: "''", desc: "左侧图标和左右文字颜色" },
              { name: "height", type: "[string,number]", defaultValue: "44", desc: "导航内容高度，单位 px，不含状态栏" }
            ],
            events: [
              { name: "leftClick", desc: "点击左侧时触发" },
              { name: "rightClick", desc: "点击右侧时触发" }
            ],
            slots: [
              { name: "left", desc: "左侧内容" },
              { name: "center", desc: "中间内容" },
              { name: "right", desc: "右侧内容" }
            ],
            externalClasses: [
              { name: "title-class", desc: "内部标题文字的扩展样式类。用法：title-class=\"your-class\"。" }
            ]
          }
        ]
      },
      {
        id: "tabbar",
        name: "Tabbar 底部导航",
        group: "导航",
        title: "Tabbar 底部导航",
        desc: "底部标签栏。用 v-model 绑定当前 name，子项为 u-tabbar-item。",
        usage: "<u-tabbar v-model=\"tab\" :fixed=\"true\" :placeholder=\"true\">\n  <u-tabbar-item name=\"home\" text=\"组件\" icon=\"home\"></u-tabbar-item>\n  <u-tabbar-item name=\"charts\" text=\"图表\" icon=\"list\"></u-tabbar-item>\n  <u-tabbar-item name=\"me\" text=\"我的\" icon=\"user\"></u-tabbar-item>\n</u-tabbar>",
        notes: "",
        sections: [
          {
            title: "u-tabbar Props",
            props: [
              { name: "modelValue", type: "[string,number]", defaultValue: "0", desc: "当前选中项的 name，配合 v-model" },
              { name: "fixed", type: "boolean", defaultValue: "true", desc: "是否固定定位" },
              { name: "placeholder", type: "boolean", defaultValue: "true", desc: "fixed 时是否占位" },
              { name: "safeAreaInsetBottom", type: "boolean", defaultValue: "true", desc: "是否预留底部安全区" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示边框" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活态颜色" },
              { name: "inactiveColor", type: "string", defaultValue: "''", desc: "未激活态颜色" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-tabbar-item Props",
            props: [
              { name: "name", type: "[string,number]", defaultValue: "''", desc: "标识名称" },
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "icon", type: "string", defaultValue: "''", desc: "图标名称，对应 u-icon 的 name" },
              { name: "badge", type: "[string,number]", defaultValue: "''", desc: "徽标内容" },
              { name: "dot", type: "boolean", defaultValue: "false", desc: "是否显示圆点徽标，或键盘是否带小数点" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "dropdown",
        name: "Dropdown 下拉菜单",
        group: "导航",
        title: "Dropdown 下拉菜单",
        desc: "下拉菜单。在 u-dropdown 中放置多个 u-dropdown-item，点击展开选项列表。",
        usage: "<u-dropdown>\n  <u-dropdown-item name=\"sort\" title=\"排序\" v-model=\"sort\" :options=\"[{ text: '默认', value: 'default' }, { text: '价格', value: 'price' }]\"></u-dropdown-item>\n</u-dropdown>",
        notes: "",
        sections: [
          {
            title: "u-dropdown Props",
            props: [
              { name: "maxHeight", type: "string | number", defaultValue: "'560rpx'", desc: "下拉面板最大高度，超出时内部 scroll-view 可滚动" },
            ],
            events: [
              { name: "open", desc: "打开时触发" },
              { name: "close", desc: "关闭时触发" },
              { name: "select", desc: "选中选项时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-dropdown-item Props",
            props: [
              { name: "name", type: "string", defaultValue: "''", desc: "标识名称" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "options", type: "array", defaultValue: "() => []", desc: "选项列表" },
              { name: "modelValue", type: "[string,number]", defaultValue: "''", desc: "当前值，配合 v-model 使用" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "back-top",
        name: "BackTop 返回顶部",
        group: "导航",
        title: "BackTop 返回顶部",
        desc: "返回顶部按钮。需传入页面 scrollTop，并在 click 里把滚动容器滚回顶部。",
        usage: "<scroll-view scroll-y :scroll-top=\"scrollTop\" @scroll=\"onScroll\">\n  <!-- 内容 -->\n</scroll-view>\n<u-back-top :scroll-top=\"pageScroll\" :threshold=\"200\" @click=\"backToTop\"></u-back-top>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "scrollTop", type: "number", defaultValue: "0", desc: "页面滚动距离，用于控制返回顶部显示" },
              { name: "threshold", type: "number", defaultValue: "200", desc: "显示阈值或滑动阈值" },
              { name: "bottom", type: "number", defaultValue: "240", desc: "距底部距离" },
              { name: "right", type: "number", defaultValue: "24", desc: "距右侧距离" },
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "icon", type: "string", defaultValue: "'top'", desc: "图标名称，对应 u-icon 的 name" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "tabs",
        name: "Tabs 标签页",
        group: "导航",
        title: "Tabs 标签页",
        desc: "横向标签。list 可以是字符串或对象，v-model:current 为当前下标。",
        usage: "<u-tabs :list=\"['全部', '待付款', '已完成']\" v-model:current=\"current\"></u-tabs>\n\n<script setup lang=\"ts\">\nconst current = ref(0)\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "list", type: "array", defaultValue: "[]", desc: "标签数组，支持 name/badge/disabled" },
              { name: "current", type: "number | string", defaultValue: "0", desc: "当前选中索引" },
              { name: "scrollable", type: "boolean", defaultValue: "true", desc: "是否可横向滚动；少标签建议 false 均分" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活文字色" },
              { name: "inactiveColor", type: "string", defaultValue: "''", desc: "未激活文字色" },
              { name: "lineColor", type: "string", defaultValue: "''", desc: "底部滑块颜色" },
              { name: "lineWidth", type: "string | number", defaultValue: "20", desc: "滑块宽度，单位 px" },
              { name: "lineHeight", type: "string | number", defaultValue: "3", desc: "滑块高度，单位 px" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色" },
              { name: "keyName", type: "string", defaultValue: "'name'", desc: "从 list 对象读取的键名" },
              { name: "duration", type: "string | number", defaultValue: "300", desc: "预留：滑块动画时长 ms" },
              { name: "activeStyle", type: "object", defaultValue: "{}", desc: "激活项文字样式对象" },
              { name: "inactiveStyle", type: "object", defaultValue: "{}", desc: "未激活项文字样式对象" },
              { name: "itemStyle", type: "object", defaultValue: "{}", desc: "菜单项容器样式对象" }
            ],
            events: [
              { name: "click", desc: "点击标签" },
              { name: "change", desc: "选中变化" },
              { name: "longPress", desc: "长按标签" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "subsection",
        name: "Subsection 分段器",
        group: "导航",
        title: "Subsection 分段器",
        desc: "分段控制器，适合少量互斥选项。",
        usage: "<u-subsection :list=\"['按日', '按周', '按月']\" v-model:current=\"current\"></u-subsection>\n\n<script setup lang=\"ts\">\nconst current = ref(0)\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "list", type: "array", defaultValue: "[]", desc: "选项数组，字符串或对象" },
              { name: "current", type: "number | string", defaultValue: "0", desc: "当前选中索引" },
              { name: "mode", type: "string", defaultValue: "'button'", desc: "button 圆角按钮 / subsection 分段" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活色" },
              { name: "inactiveColor", type: "string", defaultValue: "''", desc: "未激活文字色（button 模式）" },
              { name: "bgColor", type: "string", defaultValue: "''", desc: "背景色，button 模式有效" },
              { name: "fontSize", type: "string | number", defaultValue: "12", desc: "字号，单位 px" },
              { name: "bold", type: "boolean", defaultValue: "true", desc: "激活项是否加粗" },
              { name: "keyName", type: "string", defaultValue: "'name'", desc: "对象列表读取的键名" }
            ],
            events: [
              { name: "update:current", desc: "用于 v-model:current 同步当前项" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "index-list",
        name: "IndexList 索引列表",
        group: "数据",
        title: "IndexList 索引列表",
        desc: "带右侧字母的索引列表。可传 list: { index, data } 自动渲染，或自己使用 u-index-anchor / u-index-item。跳转依赖 scroll-into-view。",
        usage: "<u-index-list :list=\"[{ index: 'A', data: [{ name: '阿里' }] }, { index: 'B', data: [{ name: '北京' }] }]\" :height=\"400\"></u-index-list>",
        notes: "部分端对 scroll-into-view 支持不稳定，右侧字母跳转需真机确认。",
        sections: [
          {
            title: "u-index-list Props",
            props: [
              { name: "list", type: "array", defaultValue: "() => []", desc: "数据列表" },
              { name: "indexList", type: "array", defaultValue: "() => []", desc: "右侧索引字母列表" },
              { name: "height", type: "[number,string]", defaultValue: "520", desc: "高度" }
            ],
            events: [
              { name: "select", desc: "选中选项时触发" },
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-index-anchor Props",
            props: [
              { name: "index", type: "string", defaultValue: "''", desc: "index" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "u-index-item Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "link",
        name: "Link 链接",
        group: "导航",
        title: "Link 链接",
        desc: "文字链接。站内路径（以 / 开头）走 navigateTo，外链会复制到剪贴板。",
        usage: "<u-link text=\"打开说明\" href=\"https://uniapp.dcloud.net.cn/\"></u-link>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "href", type: "string", defaultValue: "''", desc: "链接地址" },
              { name: "color", type: "string", defaultValue: "''", desc: "颜色" },
              { name: "underLine", type: "boolean", defaultValue: "true", desc: "是否显示下划线" },
              { name: "lineColor", type: "string", defaultValue: "''", desc: "线条颜色" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "section",
        name: "Section 标题栏",
        group: "导航",
        title: "Section 标题栏",
        desc: "分区标题行。左侧主色竖线、15px 加粗标题、右侧「更多」与箭头。",
        usage: "<u-section title=\"推荐内容\" sub-title=\"更多\" :arrow=\"true\" @click=\"onMore\"></u-section>",
        notes: "按 props 配置实现。showMore 为兼容别名。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "subTitle", type: "string", defaultValue: "'更多'", desc: "右侧副标题" },
              { name: "right", type: "boolean", defaultValue: "true", desc: "是否显示右侧" },
              { name: "showMore", type: "boolean", defaultValue: "true", desc: "兼容旧 API，等同 right" },
              { name: "fontSize", type: "number | string", defaultValue: "15", desc: "标题字号（px）" },
              { name: "bold", type: "boolean", defaultValue: "true", desc: "标题是否加粗" },
              { name: "color", type: "string", defaultValue: "'#303133'", desc: "标题颜色" },
              { name: "subColor", type: "string", defaultValue: "'#909399'", desc: "副标题颜色" },
              { name: "showLine", type: "boolean", defaultValue: "true", desc: "是否显示左侧竖线" },
              { name: "lineColor", type: "string", defaultValue: "''", desc: "竖线颜色，默认主色" },
              { name: "arrow", type: "boolean", defaultValue: "true", desc: "是否显示右侧箭头" }
            ],
            events: [
              { name: "click", desc: "点击时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "pagination",
        name: "Pagination 分页",
        group: "导航",
        title: "Pagination 分页",
        desc: "分页。默认页码模式（激活色主色 #2A63D4）；也支持简洁 / 图标模式。",
        usage: "<u-pagination v-model:current=\"page\" :total=\"48\" :page-size=\"10\" mode=\"number\" @change=\"onChange\"></u-pagination>\n\n<script setup lang=\"ts\">\nconst page = ref(1)\n\nconst onChange = (p: any) => {\n  page.value = p != null && p.current != null ? p.current : Number(p)\n}\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "current", type: "number", defaultValue: "1", desc: "当前页" },
              { name: "total", type: "number", defaultValue: "0", desc: "总条数" },
              { name: "pageSize", type: "number", defaultValue: "10", desc: "每页条数" },
              { name: "mode", type: "string", defaultValue: "'number'", desc: "number | simple" },
              { name: "showIcon", type: "boolean", defaultValue: "false", desc: "上一页/下一页用图标" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "激活色，默认主色" },
              { name: "forceEllipses", type: "boolean", defaultValue: "true", desc: "页码过多时省略" }
            ],
            events: [
              { name: "update:current", desc: "用于 v-model:current 同步当前项" },
              { name: "change", desc: "值变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "submit-bar",
        name: "SubmitBar 提交栏",
        group: "导航",
        title: "SubmitBar 底部提交栏",
        desc: "通用底部吸底操作/提交栏，覆盖电商结算、商品详情页底部操作（客服/收藏/加购/立即购买）、表单底部固定提交等高频场景，自动适配底部安全区与暗色模式。",
        usage: "<u-submit-bar\n  :price=\"299.5\"\n  label=\"合计：\"\n  tip=\"满 299 元已享免运费优惠\"\n  tip-icon=\"info\"\n  button-text=\"立即结算\"\n  @submit=\"onSubmit\"\n></u-submit-bar>",
        notes: "传空 price 或 :show-price=\"false\" 时自动隐藏价格区，按钮撑满形成表单底部提交栏；传入 actions 可作为商品详情页底部操作栏使用。",
        sections: [
          {
            title: "SubmitBar",
            props: [
              { name: "price", type: "number | string", defaultValue: "''", desc: "金额，为空时隐藏价格区域" },
              { name: "priceUnit", type: "'yuan' | 'fen'", defaultValue: "'yuan'", desc: "金额单位，传 fen 时自动除以 100" },
              { name: "currency", type: "string", defaultValue: "'¥'", desc: "货币符号" },
              { name: "label", type: "string", defaultValue: "'合计：'", desc: "价格左侧说明文案" },
              { name: "suffixLabel", type: "string", defaultValue: "''", desc: "价格右侧补充文案（如 免运费）" },
              { name: "decimalLength", type: "number", defaultValue: "2", desc: "小数位数" },
              { name: "showPrice", type: "boolean", defaultValue: "true", desc: "是否显示价格区域" },
              { name: "actions", type: "SubmitBarAction[]", defaultValue: "[]", desc: "左侧快捷图标动作列表（icon / text / badge / dot / color / disabled）" },
              { name: "buttonText", type: "string", defaultValue: "'提交订单'", desc: "主按钮文案" },
              { name: "buttonType", type: "string", defaultValue: "'primary'", desc: "主按钮语义类型" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "主按钮加载中状态" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用主按钮" },
              { name: "secondaryText", type: "string", defaultValue: "''", desc: "可选次按钮文案（如 加入购物车）" },
              { name: "secondaryType", type: "string", defaultValue: "'default'", desc: "次按钮语义类型" },
              { name: "tip", type: "string", defaultValue: "''", desc: "顶部提示条文案" },
              { name: "tipIcon", type: "string", defaultValue: "''", desc: "顶部提示条左侧图标名" },
              { name: "fixed", type: "boolean", defaultValue: "true", desc: "是否固定在页面底部" },
              { name: "placeholder", type: "boolean", defaultValue: "true", desc: "固定定位时是否生成等高占位" },
              { name: "safeAreaInsetBottom", type: "boolean", defaultValue: "true", desc: "是否自动适配底部安全区" }
            ],
            events: [
              { name: "submit", desc: "点击主提交按钮时触发" },
              { name: "secondaryClick", desc: "点击次操作按钮时触发" },
              { name: "actionClick", desc: "点击左侧快捷图标动作时触发，回调 { action, index }" }
            ],
            slots: [
              { name: "tip", desc: "自定义顶部提示条内容" },
              { name: "left", desc: "左侧扩展区（如全选复选框）" },
              { name: "price", desc: "自定义价格显示区域" },
              { name: "default", desc: "无价格无动作时的默认扩展区" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "filter-bar",
        name: "FilterBar 筛选排序条",
        group: "导航",
        title: "FilterBar 筛选与排序条",
        desc: "通用列表筛选与排序条，支持普通切换项（tab）、升降序排序项（sort）、下拉单选面板（dropdown，限高可滚动且遮罩防穿透）以及右侧筛选入口按钮（带已选数量徽标）。",
        usage: "<u-filter-bar\n  v-model=\"filterState\"\n  :items=\"filterItems\"\n  :show-filter=\"true\"\n  :filter-count=\"2\"\n  @change=\"onFilterChange\"\n  @filter-click=\"openDrawer\"\n></u-filter-bar>",
        notes: "支持 sticky 吸顶配置；所有点击项与下拉选项均带即时按压态并全量适配暗色模式。可通过 ref.close() 主动关闭展开的下拉面板。",
        sections: [
          {
            title: "FilterBar",
            props: [
              { name: "items", type: "FilterBarItem[]", defaultValue: "[]", desc: "筛选项配置：key / label / type('tab'|'sort'|'dropdown') / options / disabled" },
              { name: "modelValue", type: "FilterBarState", defaultValue: "null", desc: "v-model 绑定状态：{ activeKey, sortKey, sortOrder, values }" },
              { name: "showFilter", type: "boolean", defaultValue: "false", desc: "是否显示右侧「筛选」按钮" },
              { name: "filterText", type: "string", defaultValue: "'筛选'", desc: "右侧筛选按钮文案" },
              { name: "filterCount", type: "number", defaultValue: "0", desc: "已选筛选条件数量，大于 0 显示徽标" },
              { name: "sticky", type: "boolean", defaultValue: "false", desc: "是否吸顶" },
              { name: "stickyTop", type: "string | number", defaultValue: "0", desc: "吸顶距离，数字默认 px" },
              { name: "maxHeight", type: "string | number", defaultValue: "'560rpx'", desc: "下拉面板最大滚动高度" },
              { name: "activeColor", type: "string", defaultValue: "''", desc: "选中态高亮色，默认取主题主色" },
              { name: "border", type: "boolean", defaultValue: "true", desc: "是否显示底部边框" }
            ],
            events: [
              { name: "update:modelValue", desc: "v-model 状态同步" },
              { name: "change", desc: "任意筛选或排序变化时触发，回调 { key, type, value, sortOrder, state }" },
              { name: "sortChange", desc: "排序项切换升降序时触发，回调 { key, order }" },
              { name: "dropdownSelect", desc: "下拉项选中选项时触发，回调 { key, option, value }" },
              { name: "filterClick", desc: "点击右侧「筛选」按钮时触发" },
              { name: "open", desc: "下拉面板展开时触发" },
              { name: "close", desc: "下拉面板关闭时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      }
    ]
  },
  {
    title: "其他",
    items: [
      {
        id: "code-input",
        name: "CodeInput 验证码输入",
        group: "其他",
        title: "CodeInput 验证码输入",
        desc: "验证码格输入（清单中的 MessageInput）。v-model 为已输入字符串，输入满 maxlength 后触发 finish。",
        usage: "<u-code-input v-model=\"code\" :maxlength=\"4\" @finish=\"onFinish\"></u-code-input>\n\n<script setup lang=\"ts\">\nconst code = ref('')\n\nconst onFinish = (val: any) => {\n  // 输入完成后提交校验码，不写死校验结果\n  uni.showToast({ title: '验证码：' + String(val), icon: 'none' })\n}\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "modelValue", type: "string", defaultValue: "''", desc: "当前值，配合 v-model 使用" },
              { name: "maxlength", type: "number", defaultValue: "4", desc: "最大字符数" },
              { name: "dot", type: "boolean", defaultValue: "false", desc: "是否用圆点隐藏已输入字符" },
              { name: "disabled", type: "boolean", defaultValue: "false", desc: "是否禁用（同步禁用隐藏输入框并置灰样式）" }
            ],
            events: [
              { name: "update:modelValue", desc: "用于 v-model 同步值" },
              { name: "change", desc: "值变化时触发" },
              { name: "finish", desc: "完成时触发" },
              { name: "focus", desc: "获得焦点时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "loadmore",
        name: "Loadmore 加载更多",
        group: "数据",
        title: "Loadmore 加载更多",
        desc: "列表底部状态。status 为 loadmore / loading / nomore。",
        usage: "<u-loadmore :status=\"status\" @loadmore=\"onLoadmore\"></u-loadmore>\n\n<script setup lang=\"ts\">\nconst status = ref('loadmore')\n\nconst onLoadmore = () => {\n  status.value = 'loading'\n  setTimeout(() => {\n    status.value = 'nomore'\n  }, 600)\n}\n</script>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "status", type: "string", defaultValue: "'loadmore'", desc: "状态，如 loadmore / loading / nomore" },
              { name: "loadingText", type: "string", defaultValue: "'正在加载...'", desc: "加载中文案" },
              { name: "loadmoreText", type: "string", defaultValue: "'加载更多'", desc: "加载更多文案" },
              { name: "nomoreText", type: "string", defaultValue: "'没有更多了'", desc: "没有更多文案" },
              { name: "errorText", type: "string", defaultValue: "'加载失败，点击重试'", desc: "status=error 时的失败提示文案" }
            ],
            events: [
              { name: "loadmore", desc: "点击加载更多时触发" },
              { name: "retry", desc: "status=error 时点击重试触发（同时也会触发 loadmore）" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "read-more",
        name: "ReadMore 展开阅读",
        group: "其他",
        title: "ReadMore 展开阅读",
        desc: "长文本展开与收起。可用 text 或默认插槽，showHeight 为收起高度（rpx）。",
        usage: "<u-read-more text=\"很长的一段说明文字……\" :show-height=\"80\"></u-read-more>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
              { name: "text", type: "string", defaultValue: "''", desc: "文字内容" },
              { name: "showHeight", type: "number", defaultValue: "120", desc: "收起时的内容高度，单位 rpx" },
              { name: "openText", type: "string", defaultValue: "'展开阅读全文'", desc: "展开按钮文字" },
              { name: "closeText", type: "string", defaultValue: "'收起'", desc: "收起按钮文字" }
            ],
            events: [
              { name: "open", desc: "打开时触发" },
              { name: "close", desc: "关闭时触发" }
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "safe-bottom",
        name: "SafeBottom 安全区",
        group: "其他",
        title: "SafeBottom 安全区",
        desc: "底部安全区占位，高度来自 getSafeAreaBottom()，单位 px。",
        usage: "<u-safe-bottom></u-safe-bottom>",
        notes: "",
        sections: [
          {
            title: "Props",
            props: [
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "transition",
        name: "Transition 动画",
        group: "其他",
        title: "Transition 动画",
        desc: "轻量显隐过渡。支持官方常用 mode（fade / zoom / fade-zoom / fade-* / slide-*），蒸汽模式用 opacity/transform，不用 @keyframes。",
        usage: "<u-transition :show=\"visible\" mode=\"fade-up\" :duration=\"300\" timing-function=\"ease-out\">\n  <u-text text=\"淡入内容\"></u-text>\n</u-transition>",
        notes: "若某端 view 的 CSS transition 无效，则只有显隐没有动画。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "show", type: "boolean", defaultValue: "false", desc: "是否显示" },
              { name: "mode", type: "string", defaultValue: "'fade'", desc: "fade / zoom / fade-zoom / fade-up|down|left|right / slide-up|down|left|right" },
              { name: "duration", type: "number | string", defaultValue: "300", desc: "动画时长（毫秒），官方默认 300" },
              { name: "timingFunction", type: "string", defaultValue: "'ease-out'", desc: "过渡曲线" }
            ],
            events: [
            ],
            slots: [
              { name: "default", desc: "默认插槽，自定义内容" }
            ],
            externalClasses: [
            ]
          }
        ]
      }
    ]
  },
  {
    title: "图表",
    items: [
      {
        id: "charts",
        name: "Charts 图表",
        group: "图表",
        title: "Charts 图表",
        desc: "Canvas 2d 自绘图表，不依赖 ECharts。type 决定图形：饼图（含环、玫瑰、嵌套环、进度）、折线/面积、柱状（含混合、条形、分组、堆叠、百分比及其横向类型）、缩放、仪表盘和雷达。theme 可为 light 或 dark。浅色默认色板已同步主色 #2A63D4。本页下方是配置清单：每个字段写在哪个对象上、不写时怎样、画出来是哪一块。",
        usage: "<u-charts type=\"pie\" :data=\"data\" title=\"消费分类占比\" :height=\"420\" :show-legend=\"true\"></u-charts>\n\n<script setup lang=\"ts\">\nconst data = [\n  { name: '餐饮', value: 17.0, color: '#2A63D4' },\n  { name: '交通', value: 9.6, color: '#1f8a44' },\n  { name: '住房', value: 13.8, color: '#c88800' },\n  { name: '娱乐', value: 7.4, color: '#dc3d3d' },\n  { name: '购物', value: 31.9, color: '#9b59b6' },\n  { name: '教育', value: 4.3, color: '#00c9a7' },\n  { name: '医疗', value: 5.3, color: '#3498db' },\n  { name: '通信', value: 3.5, color: '#e67e22' },\n  { name: '旅行', value: 4.8, color: '#ff6b9d' },\n  { name: '其他', value: 2.4, color: '#7bed9f' }\n]\n</script>\n\n<u-charts type=\"line\" :categories=\"categories\" :series=\"series\" :loading=\"loading\" loading-text=\"加载中\"></u-charts>\n\n<script setup lang=\"ts\">\nconst loading = ref(true)\nconst categories = ref([])\nconst series = ref([])\n// 请求结束后：categories / series 赋值，再把 loading 设为 false\n</script>",
        notes: "progress 是 12 点顺时针的 360° 环形进度；gauge 是 270° 马蹄仪表盘；gauge-half 是 180° 半环。样式用 gauge：color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor。马蹄也可以写 shape: 'half'。不要和 progress 混用。缩放用 dataZoom / enableScroll / zoomStart / zoomWindow：zoomWindow 和 dataZoom.windowSize 是窗口内显示的类目条数，不是 0–1。触控坐标在部分端需要 getBoundingClientRect（蒸汽 5.23+）。未指定仪表盘底轨时源码固定为 #404040，浅色页面建议写成 #ebebeb。图表默认会播放入场绘制动画：饼图/环形/玫瑰/嵌套环从 12 点沿顺时针转一圈画出（扇区依次展开），折线沿路径描绘、面积跟随铺开，柱状和条形依次生长，雷达与仪表盘沿弧展开。不必打开 loading。不想要动画时把 animation 设为 false。改变 playId 或调用 replay() 可重播。请求数据尚未返回时把 loading 设为 true，图表内部会显示加载层，不必再叠一层；数据就绪后设为 false，会接着播放入场绘制动画，而不是整图弹出。loadingText 默认为「加载中」，传空字符串可只保留加载层图形。打开 showValue 后，折线、面积、柱状、条形和混合图上的数值会自动避让，避免互相重叠；过密时合并几乎重合的相同值，或省略一部分标签，优先保留各类目的最高点和最低点。",
        sections: [
          {
            title: "Props",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "type 取值",
            props: [
              { name: "pie", type: "type", defaultValue: "—", desc: "饼图。数据用 data" },
              { name: "ring", type: "type", defaultValue: "—", desc: "环形图。数据用 data" },
              { name: "rose", type: "type", defaultValue: "—", desc: "玫瑰图。数据用 data" },
              { name: "nest / nested-ring", type: "type", defaultValue: "—", desc: "嵌套环。数据用 series，每项 data 是一圈" },
              { name: "progress", type: "type", defaultValue: "—", desc: "环形进度，12 点起顺时针。数据用 data，满分看 max" },
              { name: "line", type: "type", defaultValue: "line", desc: "折线。数据用 data 或 series，类目用 categories" },
              { name: "area", type: "type 或 area", defaultValue: "false", desc: "面积图。也可 type=\"line\" 且 area 为 true" },
              { name: "bar / column", type: "type", defaultValue: "—", desc: "竖向柱。column 与 bar 相同" },
              { name: "mix", type: "type", defaultValue: "—", desc: "柱折混合。每条系列用 series.type：bar / line / area" },
              { name: "hbar", type: "type", defaultValue: "—", desc: "横向条形" },
              { name: "group", type: "type 或 stackMode", defaultValue: "—", desc: "分组柱。也可 type=\"bar\" 且 stackMode=\"group\"" },
              { name: "stack", type: "type 或 stackMode", defaultValue: "—", desc: "堆叠柱。也可 type=\"bar\" 且 stackMode=\"stack\"" },
              { name: "percent / stack-percent", type: "type 或 stackMode", defaultValue: "—", desc: "百分比柱。也可 type=\"bar\" 且 stackMode=\"percent\"" },
              { name: "group-hbar / stack-hbar / percent-hbar", type: "type 或 stackMode", defaultValue: "—", desc: "横向的分组、堆叠、百分比。也可 type=\"hbar\" 且 stackMode 为 group / stack / percent" },
              { name: "gauge", type: "type", defaultValue: "—", desc: "270° 马蹄仪表盘。样式写在 gauge" },
              { name: "gauge-half", type: "type 或 gauge.shape", defaultValue: "—", desc: "180° 半环。别名 half-gauge、gauge_half、semicircle；或 gauge.shape 为 half / semi / semicircle" },
              { name: "radar", type: "type", defaultValue: "—", desc: "雷达折线" },
              { name: "radar-area", type: "type", defaultValue: "—", desc: "雷达面积。别名 radar_area、radarArea；也可 type=\"radar\" 且 area 为 true" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "data 每一项",
            props: [
              { name: "name", type: "data[]", defaultValue: "项1、项2…", desc: "名称。饼图扇区、图例、类目文字" },
              { name: "value", type: "data[]", defaultValue: "0", desc: "数值。写成 data 字段时同样认" },
              { name: "color", type: "data[]", defaultValue: "colors 或内置色板", desc: "这一项的颜色，盖过 colors 数组" },
              { name: "max", type: "data[]", defaultValue: "100", desc: "满分。环形进度和仪表盘用，柱状折线不用" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "series 每一项",
            props: [
              { name: "name", type: "series[]", defaultValue: "系列1、系列2…", desc: "系列名，显示在图例" },
              { name: "type", type: "series[]", defaultValue: "随图表 type", desc: "只在 mix 里区分：bar 柱、line 线、area 面积" },
              { name: "data", type: "series[]", defaultValue: "[]", desc: "数值数组。嵌套环时改为 { name, value, color } 数组，一圈一个 series" },
              { name: "color", type: "series[]", defaultValue: "colors 或内置色板", desc: "整条系列的颜色" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "categories 与坐标轴",
            props: [
              { name: "categories", type: "组件 prop", defaultValue: "用 data 的 name", desc: "类目文字，按下标对齐 series.data" },
              { name: "xAxis / yAxis 字符串", type: "组件 prop", defaultValue: "''", desc: "写成字符串时就是轴标题" },
              { name: "name", type: "xAxis / yAxis", defaultValue: "''", desc: "轴标题。纵轴画在绘图区左上，横排" },
              { name: "max", type: "xAxis / yAxis", defaultValue: "按数据取整", desc: "刻度最大值" },
              { name: "unit", type: "xAxis / yAxis", defaultValue: "''", desc: "刻度后缀，如 元。百分比轴不加" },
              { name: "format", type: "xAxis / yAxis", defaultValue: "max≥1000 时 compact", desc: "plain 原数字，percent 加 %，compact 显示 k" },
              { name: "labelRotate", type: "组件 prop", defaultValue: "0", desc: "类目标签旋转角度，单位度" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "图例、缩放、提示",
            props: [
              { name: "showLegend", type: "组件 prop", defaultValue: "true", desc: "是否画图例" },
              { name: "legend", type: "组件 prop", defaultValue: "null", desc: "false 或 { show: false } 关闭图例，优先于 showLegend" },
              { name: "showValue", type: "组件 prop", defaultValue: "false", desc: "是否把数值标在柱或点上。多系列或点较密时会自动避让，过密则合并相同值或省略部分标签" },
              { name: "colors", type: "组件 prop", defaultValue: "内置色板", desc: "系列颜色数组，按顺序取。单项 color 优先。浅色默认 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色默认 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "dataZoom", type: "组件 prop", defaultValue: "false", desc: "true 开启底部缩放条。折线、面积、柱和条形可用" },
              { name: "show", type: "dataZoom", defaultValue: "true", desc: "对象里写 false 关闭" },
              { name: "start", type: "dataZoom", defaultValue: "0", desc: "窗口起点下标（类目索引），与 zoomStart 同一含义，不是 0–1" },
              { name: "windowSize", type: "dataZoom", defaultValue: "最多 18 条", desc: "窗口里显示几条，与 zoomWindow 同一含义，不是 0–1" },
              { name: "end", type: "dataZoom", defaultValue: "—", desc: "和 start 一起算窗口长度：end - start" },
              { name: "enableScroll", type: "组件 prop", defaultValue: "false", desc: "允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "组件 prop", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "组件 prop", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取" },
              { name: "showTooltip", type: "组件 prop", defaultValue: "分组/堆叠/百分比默认开", desc: "触控提示。分组、堆叠、百分比柱和对应条形默认开启" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          },
          {
            title: "gauge 仪表盘字段",
            props: [
              { name: "shape", type: "gauge", defaultValue: "马蹄", desc: "half、semi、semicircle 画 180° 半环" },
              { name: "color", type: "gauge", defaultValue: "未指定时 #4c8dff", desc: "弧的纯色。写了它就不用数据项上的 color。不写且没有渐变时，源码默认 #4c8dff" },
              { name: "colors", type: "gauge", defaultValue: "—", desc: "渐变色数组，从起点铺到终点" },
              { name: "startColor / midColor / endColor", type: "gauge", defaultValue: "—", desc: "渐变的起、中、止。和 colors 二选一" },
              { name: "trackColor", type: "gauge", defaultValue: "#404040", desc: "底轨颜色。不写时固定为 #404040；浅色页面建议写成 #ebebeb" },
              { name: "lineWidth", type: "gauge", defaultValue: "约 10–18", desc: "弧线宽，像素，大约限制在 4–40" },
              { name: "pointer", type: "gauge", defaultValue: "true", desc: "是否画指针" },
              { name: "tick", type: "gauge", defaultValue: "true", desc: "是否画刻度" },
              { name: "round", type: "gauge", defaultValue: "true", desc: "false 时弧的两端是平的" },
              { name: "labelColor", type: "gauge", defaultValue: "主题文字色", desc: "名称颜色" },
              { name: "valueColor", type: "gauge", defaultValue: "主题文字色", desc: "中间数值的颜色" },
              { name: "value / max / label", type: "gauge 或 data[0]", defaultValue: "取 data 第一项", desc: "当前值、满分、名称。写在 gauge 上时盖过 data" }
            ],
            events: [
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-pie",
        name: "饼图",
        group: "图表",
        title: "饼图",
        desc: "饼图系列放在一起：饼图、环形图、玫瑰图、嵌套环、环形进度。浅色示例色使用当前默认色板（主色 #2A63D4）。",
        usage: "<u-charts type=\"pie\" :data=\"data\" title=\"消费分类占比\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<script setup lang=\"ts\">\nconst data = [\n  { name: '餐饮', value: 17.0, color: '#2A63D4' },\n  { name: '交通', value: 9.6, color: '#1f8a44' },\n  { name: '住房', value: 13.8, color: '#c88800' },\n  { name: '娱乐', value: 7.4, color: '#dc3d3d' },\n  { name: '购物', value: 31.9, color: '#9b59b6' },\n  { name: '教育', value: 4.3, color: '#00c9a7' },\n  { name: '医疗', value: 5.3, color: '#3498db' },\n  { name: '通信', value: 3.5, color: '#e67e22' },\n  { name: '旅行', value: 4.8, color: '#ff6b9d' },\n  { name: '其他', value: 2.4, color: '#7bed9f' }\n]\n</script>\n\n<u-charts type=\"ring\" :data=\"data\" title=\"消费分类占比\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"rose\" :data=\"data\" title=\"消费分类占比\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"nest\" :series=\"series\" title=\"消费结构（嵌套环）\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<script setup lang=\"ts\">\nconst series = [\n  { name: '大类', data: [\n    { name: '生活', value: 62.7, color: '#2A63D4' },\n    { name: '出行', value: 17.9, color: '#e67e22' },\n    { name: '其他', value: 19.4, color: '#c88800' }\n  ] },\n  { name: '细项', data }\n]\n</script>\n\n<u-charts type=\"progress\" :data=\"progress\" title=\"环形进度条\" :height=\"420\" :show-legend=\"false\"></u-charts>\n\n<script setup lang=\"ts\">\nconst progress = [\n  { name: '完成率', value: 85, max: 100, color: '#2A63D4' }\n]\n</script>",
        notes: "progress 是 12 点顺时针的 360° 环形进度，不要和仪表盘混用。嵌套环把每一圈写成 series 的一项，data 为 { name, value, color } 数组。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-line",
        name: "Line 折线图",
        group: "图表",
        title: "Line 折线图",
        desc: "折线图，空心圆点，可标值。可同时画多条系列，并用 xAxis / yAxis 写轴标题和刻度上限。",
        usage: "<u-charts\n  type=\"line\"\n  :categories=\"categories\"\n  :series=\"series\"\n  title=\"多条折线（销售/成本/利润）\"\n  :height=\"420\"\n  :show-legend=\"true\"\n  :show-value=\"true\"\n  :x-axis=\"xAxis\"\n  :y-axis=\"yAxis\"\n></u-charts>\n\n<script setup lang=\"ts\">\nconst categories = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']\nconst series = [\n  { name: 'sales', data: [18, 26, 22, 38, 34, 46, 40, 58, 50, 62, 55, 72], color: '#2A63D4' },\n  { name: 'cost', data: [12, 16, 14, 20, 18, 26, 22, 30, 28, 34, 32, 38], color: '#c88800' },\n  { name: 'profit', data: [6, 10, 8, 18, 16, 20, 18, 28, 22, 28, 23, 34], color: '#1f8a44' },\n  { name: 'test', data: [8, 12, 10, 14, 22, 18, 24, 20, 16, 28, 21, 30], color: '#ff6b9d' }\n]\nconst xAxis = { name: '月份' }\nconst yAxis = { name: '值', max: 80 }\n</script>",
        notes: "打开 showValue 后，多条折线的数值会自动避让，过密时合并几乎重合的相同值或省略部分标签，不会再叠在一起。长序列需要左右查看时，加 :data-zoom=\"true\" 和 :zoom-window=\"18\"（窗口条数，不是 0–1），详见「缩放图」。type=\"line\" 且 area 为 true 时画面积。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-area",
        name: "Area 面积图",
        group: "图表",
        title: "Area 面积图",
        desc: "面积图，折线下方填充。也可 type=\"line\" 且 area 为 true。",
        usage: "<u-charts\n  type=\"area\"\n  :categories=\"categories\"\n  :series=\"series\"\n  title=\"多条面积（销售/成本/利润）\"\n  :height=\"420\"\n  :show-legend=\"true\"\n  :show-value=\"true\"\n  :x-axis=\"xAxis\"\n  :y-axis=\"yAxis\"\n></u-charts>\n\n<script setup lang=\"ts\">\nconst categories = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']\nconst series = [\n  { name: 'sales', data: [18, 26, 22, 38, 34, 46, 40, 58, 50, 62, 55, 72], color: '#2A63D4' },\n  { name: 'cost', data: [12, 16, 14, 20, 18, 26, 22, 30, 28, 34, 32, 38], color: '#c88800' },\n  { name: 'profit', data: [6, 10, 8, 18, 16, 20, 18, 28, 22, 28, 23, 34], color: '#1f8a44' },\n  { name: 'test', data: [8, 12, 10, 14, 22, 18, 24, 20, 16, 28, 21, 30], color: '#ff6b9d' }\n]\nconst xAxis = { name: '月份' }\nconst yAxis = { name: '值', max: 80 }\n</script>",
        notes: "打开 showValue 后，多条面积的数值会自动避让，过密时合并几乎重合的相同值或省略部分标签，不会再叠在一起。数据和折线图相同。长序列缩放见「缩放图」。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-bar",
        name: "柱状图",
        group: "图表",
        title: "柱状图",
        desc: "柱状图放在一起：竖向柱、柱折混合、条形、分组、堆叠、百分比，以及对应的横向类型 group-hbar / stack-hbar / percent-hbar。column 是竖向别名。",
        usage: "<u-charts type=\"bar\" :categories=\"categories\" :series=\"barSeries\" title=\"月度柱状图\" :height=\"420\" :show-value=\"true\" :x-axis=\"xAxis\" :y-axis=\"salesAxis\"></u-charts>\n\n<script setup lang=\"ts\">\nconst categories = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']\nconst barSeries = [\n  { name: '销售额', data: [23, 35, 18, 42, 31, 27, 68, 40, 5, 27, 80, 100], color: '#2A63D4' }\n]\nconst xAxis = { name: '月份' }\nconst salesAxis = { name: '销售额(元)', max: 100, unit: '元' }\n</script>\n\n<u-charts type=\"mix\" :categories=\"categories\" :series=\"mixSeries\" title=\"月度柱折混合\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\" :x-axis=\"xAxis\" :y-axis=\"salesAxis\"></u-charts>\n\n<script setup lang=\"ts\">\nconst mixSeries = [\n  { name: '销售额', type: 'bar', data: [23, 35, 18, 42, 31, 27, 68, 40, 5, 27, 80, 100], color: '#2A63D4' },\n  { name: '目标', type: 'line', data: [30, 32, 35, 40, 38, 42, 55, 50, 36, 45, 70, 90], color: '#c88800' }\n]\n</script>\n\n<u-charts type=\"hbar\" :categories=\"categories\" :series=\"barSeries\" title=\"月度条形图\" :height=\"420\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"group\" :categories=\"categories\" :series=\"groupSeries\" title=\"分组柱状图（销售 vs 成本）\" :height=\"420\" :show-legend=\"true\" :show-tooltip=\"true\" :x-axis=\"xAxis\" :y-axis=\"groupAxis\"></u-charts>\n\n<script setup lang=\"ts\">\nconst groupSeries = [\n  { name: 'sales', data: [28, 36, 31, 42, 38, 55, 48, 62, 50, 70, 66, 80], color: '#2A63D4' },\n  { name: 'cost', data: [16, 18, 20, 22, 24, 28, 26, 30, 27, 32, 34, 38], color: '#c88800' }\n]\nconst groupAxis = { name: '销售额(元)', max: 100 }\n</script>\n\n<u-charts type=\"stack\" :categories=\"categories\" :series=\"groupSeries\" title=\"堆叠柱状图（销售 vs 成本）\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"percent\" :categories=\"categories\" :series=\"groupSeries\" title=\"百分比柱状图（销售 vs 成本）\" :height=\"420\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"group-hbar\" :categories=\"categories\" :series=\"groupSeries\" title=\"分组柱状图（横向）\" :height=\"560\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"stack-hbar\" :categories=\"categories\" :series=\"groupSeries\" title=\"堆叠柱状图（横向）\" :height=\"560\" :show-legend=\"true\" :show-value=\"true\"></u-charts>\n\n<u-charts type=\"percent-hbar\" :categories=\"categories\" :series=\"groupSeries\" title=\"百分比柱状图（横向）\" :height=\"560\" :show-legend=\"true\" :show-value=\"true\"></u-charts>",
        notes: "分组、堆叠、百分比及其横向类型默认开启触控提示。也可用 type=\"bar\" 或 type=\"hbar\" 加 stackMode。长序列缩放见「缩放图」。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-zoom",
        name: "缩放图",
        group: "图表",
        title: "缩放图",
        desc: "折线、面积、柱和条形可开底部缩放条，左右拖拽平移。zoomWindow / dataZoom.windowSize 是窗口内显示的类目条数，不是 0–1。",
        usage: "<u-charts\n  type=\"line\"\n  :categories=\"dayCats\"\n  :series=\"zoomSeries\"\n  title=\"折线缩放（60天 PV/UV，左右拖拽）\"\n  :height=\"420\"\n  :show-legend=\"true\"\n  :show-tooltip=\"true\"\n  :enable-scroll=\"true\"\n  :data-zoom=\"true\"\n  :zoom-window=\"18\"\n  :zoom-start=\"0\"\n  :x-axis=\"xAxis\"\n  :y-axis=\"yAxis\"\n></u-charts>\n\n<script setup lang=\"ts\">\nconst dayCats: string[] = []\nconst pvData: number[] = []\nconst uvData: number[] = []\nfor (let i = 1; i <= 60; i++) {\n  dayCats.push(i + '日')\n  const pv = Math.round(520 + 260 * Math.sin(i / 6) + 160 * Math.sin(i / 3.2) + (i % 7) * 18)\n  const uv = Math.round(pv * (0.38 + 0.12 * Math.sin(i / 5)) + 30)\n  pvData.push(Math.max(180, Math.min(980, pv)))\n  uvData.push(Math.max(80, Math.min(700, uv)))\n}\nconst zoomSeries = [\n  { name: 'pv', data: pvData, color: '#2A63D4' },\n  { name: 'uv', data: uvData, color: '#ff6b9d' }\n]\nconst xAxis = { name: '日期' }\nconst yAxis = { name: '值', max: 1000, format: 'compact' }\n</script>\n\n<u-charts type=\"group\" :categories=\"dayCats\" :series=\"zoomSeries\" title=\"柱状缩放（60天 PV/UV，左右拖拽）\" :height=\"420\" :show-legend=\"true\" :show-tooltip=\"true\" :enable-scroll=\"true\" :data-zoom=\"true\" :zoom-window=\"18\"></u-charts>\n\n<u-charts\n  type=\"line\"\n  :categories=\"longCats\"\n  :series=\"longSeries\"\n  title=\"长标签缩放（左右拖拽）\"\n  :height=\"420\"\n  :show-legend=\"true\"\n  :show-tooltip=\"true\"\n  :enable-scroll=\"true\"\n  :data-zoom=\"true\"\n  :zoom-window=\"18\"\n  :label-rotate=\"-40\"\n></u-charts>",
        notes: "dataZoom 为 true，或传入 { start, windowSize, end }，或设置 enableScroll / zoomWindow 都会打开缩放。zoomStart 是起点下标。长标签可用 labelRotate。窗口变化会触发 zoomChange。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-gauge",
        name: "仪表盘",
        group: "图表",
        title: "仪表盘",
        desc: "同一页包含基础马蹄、自定义渐变和 180° 半环。马蹄用 type=\"gauge\"，半环用 type=\"gauge-half\"，或在马蹄上写 gauge.shape = 'half'。不要和 progress 混淆。",
        usage: "<u-charts type=\"gauge\" :data=\"basic\" title=\"基础仪表盘\" :height=\"420\"></u-charts>\n\n<script setup lang=\"ts\">\nconst basic = [\n  { name: 'SCORE', value: 72, max: 100 }\n]\n</script>\n\n<u-charts type=\"gauge\" :data=\"gold\" :gauge=\"goldOption\" title=\"自定义颜色仪表盘\" :height=\"420\"></u-charts>\n\n<script setup lang=\"ts\">\nconst gold = [\n  { name: 'SCORE', value: 64, max: 100 }\n]\nconst goldOption = {\n  label: 'SCORE',\n  startColor: '#ff9f43',\n  midColor: '#f1c40f',\n  endColor: '#ffd36b',\n  pointer: true,\n  trackColor: '#ebebeb'\n}\n</script>\n\n<u-charts type=\"gauge-half\" :data=\"half\" :gauge=\"halfOption\" title=\"半环仪表盘\" :height=\"420\"></u-charts>\n\n<script setup lang=\"ts\">\nconst half = [\n  { name: '完成率', value: 68, max: 100 }\n]\nconst halfOption = {\n  color: '#2A63D4',\n  trackColor: '#ebebeb',\n  lineWidth: 18,\n  pointer: true,\n  tick: true,\n  round: true,\n  labelColor: '#6b7280',\n  valueColor: '#303133'\n}\n</script>",
        notes: "颜色、线宽、底轨、刻度、指针、圆角和文字颜色都在 gauge 里改。round 为 false 时弧线两端是平头。不写 trackColor 时底轨固定为 #404040；浅色页面建议写成 #ebebeb。不写弧色且没有渐变时，源码默认 #4c8dff。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      },
      {
        id: "chart-radar",
        name: "Radar 雷达图",
        group: "图表",
        title: "Radar 雷达图",
        desc: "雷达图，radar-area 为带填充的雷达。也可 type=\"radar\" 且 area 为 true。",
        usage: "<u-charts type=\"radar\" :categories=\"categories\" :series=\"series\" title=\"雷达图\" :height=\"520\" :show-legend=\"true\" :y-axis=\"yAxis\"></u-charts>\n\n<script setup lang=\"ts\">\nconst categories = ['Design', 'Development', 'Marketing', 'Users', 'Test', 'Language', 'Technology', 'Support']\nconst series = [\n  { name: 'a', data: [80, 70, 60, 75, 65, 70, 85, 60], color: '#9b59b6' },\n  { name: 'b', data: [60, 85, 55, 70, 80, 60, 70, 90], color: '#1f8a44' }\n]\nconst yAxis = { max: 100 }\n</script>\n\n<u-charts type=\"radar-area\" :categories=\"categories\" :series=\"series\" title=\"雷达图\" :height=\"520\" :show-legend=\"true\" :y-axis=\"yAxis\"></u-charts>",
        notes: "用 categories 作为各轴名称，series 为多组得分。yAxis.max 可固定刻度上限。",
        sections: [
          {
            title: "u-charts Props（通用）",
            props: [
              { name: "type", type: "string", defaultValue: "'line'", desc: "图表类型，如 line / bar / pie / gauge / radar 等。完整取值见「Charts 图表」页" },
              { name: "data", type: "array", defaultValue: "() => []", desc: "饼图、进度、仪表盘的数据项。折线、柱状优先用 series + categories" },
              { name: "series", type: "array", defaultValue: "() => []", desc: "图表系列" },
              { name: "categories", type: "array", defaultValue: "() => []", desc: "图表类目轴" },
              { name: "width", type: "[number,string]", defaultValue: "702", desc: "宽度" },
              { name: "height", type: "[number,string]", defaultValue: "420", desc: "高度" },
              { name: "colors", type: "array", defaultValue: "() => []", desc: "自定义颜色。不写时浅色主题用 #2A63D4、#1f8a44、#c88800、#dc3d3d 等，深色主题用 #4c8dff、#ff9f43、#2ed573 等" },
              { name: "showLegend", type: "boolean", defaultValue: "true", desc: "是否显示图例" },
              { name: "legend", type: "[boolean,object]", defaultValue: "null", desc: "图例配置，或布尔值" },
              { name: "showValue", type: "boolean", defaultValue: "false", desc: "是否在图上标注数值。折线、面积、柱状、条形和混合图会自动避让，过密或几乎重合时合并相同值或省略部分标签，避免互相盖住" },
              { name: "title", type: "string", defaultValue: "''", desc: "标题" },
              { name: "theme", type: "string", defaultValue: "'light'", desc: "主题，light 或 dark" },
              { name: "xAxis", type: "[string,object]", defaultValue: "''", desc: "横轴配置，字符串时就是轴标题" },
              { name: "yAxis", type: "[string,object]", defaultValue: "''", desc: "纵轴配置，字符串时就是轴标题" },
              { name: "stackMode", type: "string", defaultValue: "''", desc: "堆叠模式，如 stack / percent / group。写在 type=\"bar\" 或 type=\"hbar\" 上" },
              { name: "dataZoom", type: "[boolean,object]", defaultValue: "false", desc: "缩放配置，或布尔值。true 开启底部缩放条" },
              { name: "enableScroll", type: "boolean", defaultValue: "false", desc: "是否允许拖拽平移，效果同打开 dataZoom" },
              { name: "zoomStart", type: "number", defaultValue: "0", desc: "缩放窗口起点下标（类目索引），不是 0–1" },
              { name: "zoomWindow", type: "number", defaultValue: "0", desc: "窗口内显示的类目条数；0 表示按最多 18 条自动取，不是 0–1" },
              { name: "labelRotate", type: "number", defaultValue: "0", desc: "类目标签旋转角度，单位度" },
              { name: "showTooltip", type: "boolean", defaultValue: "false", desc: "是否显示触控提示。分组、堆叠、百分比及其横向类型默认开启" },
              { name: "gauge", type: "object", defaultValue: "null", desc: "仪表盘样式：shape、color、colors、startColor、endColor、midColor、trackColor、lineWidth、pointer、tick、round、labelColor、valueColor" },
              { name: "area", type: "boolean", defaultValue: "false", desc: "折线是否绘制面积；雷达设为 true 时等同 radar-area" },
              { name: "loading", type: "boolean", defaultValue: "false", desc: "为 true 时在图表内显示加载层（等待数据时用）。数据就绪后设为 false，随后播放入场绘制动画，而不是整图弹出" },
              { name: "loadingText", type: "string", defaultValue: "'加载中'", desc: "仅用于请求数据时的加载层文案；传空字符串则只显示加载图形，不显示文字" },
              { name: "animation", type: "boolean", defaultValue: "true", desc: "是否播放入场绘制动画。默认开启。饼图从 12 点顺时针转一圈画出，折线沿路径描绘，面积跟随铺开，柱状依次生长，雷达与仪表盘沿弧展开" },
              { name: "animationDuration", type: "number", defaultValue: "900", desc: "入场绘制动画时长，单位毫秒" },
              { name: "playId", type: "number", defaultValue: "0", desc: "改变该值会重新播放入场绘制动画。也可调用组件的 replay() 方法" }
            ],
            events: [
              { name: "tooltip", desc: "触达图表提示时触发" },
              { name: "zoomChange", desc: "缩放窗口变化时触发" }
            ],
            slots: [
            ],
            externalClasses: [
            ]
          }
        ]
      }
    ]
  },
  {
    title: "示例界面",
    items: [
      {
        id: "example-shop",
        name: "商品列表",
        group: "示例界面",
        title: "商品列表",
        desc: "商城商品列表页：搜索、分类分段、商品行（缩略图 / 标题 / 标签 / 售价）和购物车图标加购（先选规格）。与「购物车」「确认下单」共用 uni_modules/ux-ui/libs/shop-cart.ts 里的状态与逻辑。本页不是 Form 组件的 API 演示，请从文档顶栏「实战」进入。",
        usage: "<template>\n  <view class=\"page\">\n    <u-search v-model=\"keyword\" placeholder=\"搜索商品名称\" :show-action=\"false\" shape=\"round\"></u-search>\n    <u-subsection :list=\"['全部', '数码', '生活', '服饰']\" v-model:current=\"cate\" mode=\"button\"></u-subsection>\n    <view v-for=\"item in list\" :key=\"item.id\" class=\"shop-row\">\n      <u-image :src=\"item.src\" :width=\"144\" :height=\"144\" :radius=\"16\"></u-image>\n      <text>{{ item.title }}</text>\n      <text>¥{{ item.price }}</text>\n      <u-button text=\"加入\" type=\"primary\" size=\"mini\" @click=\"onAdd(item.id)\"></u-button>\n    </view>\n  </view>\n</template>",
        notes: "点击购物车图标会弹出规格选择，确认后写入共用购物车（同一商品同一规格合并数量）。业务逻辑在 libs/shop-cart.ts，拷到自己的页面后 import 该模块并把商品数据换成接口即可。",
        sections: [
        ]
      },
      {
        id: "example-cart",
        name: "购物车",
        group: "示例界面",
        title: "购物车",
        desc: "购物车页：勾选、改规格、改数量、删除（数量为 0 会先确认），全选与合计（只算已选），底部结算。规格弹层与商品列表共用。结算后同步到「确认下单」。从文档顶栏「实战」进入。",
        usage: "<template>\n  <view class=\"page\">\n    <view v-for=\"(item, index) in cartItems\" :key=\"item.id\" class=\"cart-row\">\n      <u-checkbox :model-value=\"item.checked\" shape=\"circle\" @change=\"onCheck(index, $event)\"></u-checkbox>\n      <u-image :src=\"item.src\" :width=\"144\" :height=\"144\" :radius=\"16\"></u-image>\n      <text>{{ item.title }}</text>\n      <text>¥{{ item.price }}</text>\n      <u-number-box :model-value=\"item.qty\" :min=\"1\" :max=\"99\" @change=\"onQty(index, $event)\"></u-number-box>\n    </view>\n    <u-checkbox :model-value=\"allChecked\" label=\"全选\" @change=\"onCheckAll\"></u-checkbox>\n    <text>合计 ¥{{ total }}</text>\n    <u-button :text=\"'结算(' + count + ')'\" type=\"primary\" @click=\"onCheckout\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport {\n  cartItems,\n  cartAllChecked,\n  cartTotalText,\n  cartSelectedCount,\n  setCartChecked,\n  setCartCheckAll,\n  setCartQty\n} from '@/uni_modules/ux-ui/index.ts'\n\n// 全选、合计、件数全部由购物车状态推导\nconst allChecked = cartAllChecked\nconst total = cartTotalText\nconst count = cartSelectedCount\nconst selected = cartSelectedCount\nconst remark = ref('')\n\nconst readChecked = (e: any): boolean => {\n  if (e != null && e.checked != null) return !!e.checked\n  if (e != null && e.value != null) return !!e.value\n  return !!e\n}\n\nconst onCheck = (index: number, e: any) => setCartChecked(index, readChecked(e))\nconst onQty = (index: number, e: any) => setCartQty(index, Number(e != null && e.value != null ? e.value : e))\nconst onCheckAll = (e: any) => setCartCheckAll(readChecked(e))\n\nconst onCheckout = () => {\n  if (count.value === 0) return\n  uni.showToast({ title: '结算 ' + count.value + ' 件', icon: 'none' })\n}\n\n// onShow：其他页面可能改过购物车，这里落一次本地缓存\nonShow(() => {\n  uni.setStorageSync('ux-cart', cartItems.value)\n})\n</script>",
        notes: "步进器用 u-number-box，勾选和全选用 u-checkbox。点规格行或「改规格」打开与商品列表相同的规格弹层，确认后更新或合并该行。合计、加购、改规格和删除确认逻辑在 uni_modules/ux-ui/libs/shop-cart.ts，页面 import 后即可复用。预览里可直接操作，不会真正下单。",
        sections: [
        ]
      },
      {
        id: "example-order",
        name: "确认下单",
        group: "示例界面",
        title: "确认下单",
        desc: "结算页：收货地址、已选商品明细、配送 / 支付 / 备注（cell 表单），以及运费与应付。提交时调用 ref.validate()。金额来自「购物车」已选商品。从文档顶栏「实战」进入。",
        usage: "<template>\n  <view class=\"page\">\n    <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\" label-width=\"140\">\n      <u-form-item label=\"配送方式\" prop=\"delivery\" :required=\"true\">\n        <u-radio-group v-model=\"model.delivery\" placement=\"row\">\n          <u-radio name=\"express\" label=\"快递\"></u-radio>\n          <u-radio name=\"pickup\" label=\"自提\"></u-radio>\n        </u-radio-group>\n      </u-form-item>\n      <u-form-item label=\"支付方式\" prop=\"pay\" :required=\"true\">\n        <u-radio-group v-model=\"model.pay\" placement=\"row\">\n          <u-radio name=\"wechat\" label=\"微信\"></u-radio>\n          <u-radio name=\"alipay\" label=\"支付宝\"></u-radio>\n        </u-radio-group>\n      </u-form-item>\n    </u-form>\n    <text>应付 ¥{{ payAmount }}</text>\n    <u-button text=\"提交订单\" type=\"primary\" @click=\"onSubmit\"></u-button>\n  </view>\n</template>",
        notes: "请先在「购物车」勾选商品。满 99 元或到店自提免运费。提交前会校验配送和支付方式。",
        sections: [
        ]
      },
      {
        id: "example-review",
        name: "商品评价",
        group: "示例界面",
        title: "商品评价",
        desc: "商品评价页：商品信息、星级评分、心形推荐指数、快捷标签、评价内容、晒图和匿名开关。调用 ref.validate() 校验后再提交。从文档顶栏「实战」进入，不在 Form 组件文档里。",
        usage: "<template>\n  <view class=\"page\">\n    <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\" label-width=\"150\">\n      <u-form-item label=\"商品评分\" prop=\"score\" :required=\"true\">\n        <u-rate v-model=\"model.score\"></u-rate>\n      </u-form-item>\n      <u-form-item label=\"评价内容\" prop=\"content\" :required=\"true\">\n        <u-textarea v-model=\"model.content\" placeholder=\"分享使用感受\" :count=\"true\" :maxlength=\"200\"></u-textarea>\n      </u-form-item>\n    </u-form>\n    <u-button text=\"提交评价\" type=\"primary\" :block=\"true\" @click=\"onSubmit\"></u-button>\n  </view>\n</template>",
        notes: "评分默认用星标；推荐指数示范了 Rate 的自定义图标。标签可用 u-tag 做多选。图片请在实际上传成功后再写入 fileList。",
        sections: [
        ]
      },
      {
        id: "example-login",
        name: "登录",
        group: "示例界面",
        title: "实战：登录 / 验证码",
        desc: "最简单的手机号登录：手机号、密码两个字段加一个登录按钮，点击校验后提示登录成功。",
        usage: "<template>\n  <view class=\"page\">\n    <text class=\"title\">欢迎回来</text>\n    <text class=\"sub\">使用手机号登录</text>\n    <u-input v-model=\"phone\" type=\"number\" placeholder=\"请输入手机号\" :maxlength=\"11\" :clearable=\"true\"></u-input>\n    <u-input v-model=\"password\" placeholder=\"请输入密码\" :password=\"true\" :clearable=\"true\"></u-input>\n    <u-button text=\"登录\" type=\"primary\" :block=\"true\" @click=\"onLogin\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst phone = ref('')\nconst password = ref('')\nconst onLogin = () => {\n  if (phone.value === '' || password.value === '') {\n    showToast({ title: '请填写手机号和密码', type: 'error' })\n    return\n  }\n  showToast({ title: '登录成功', type: 'success' })\n}\n</script>\n\n<style>\n.page { padding: 32rpx; }\n.title { font-size: 44rpx; font-weight: 600; }\n.sub { font-size: 26rpx; color: #66717F; margin: 8rpx 0 32rpx; }\n</style>",
        notes: "实际项目把 onLogin 换成登录接口，成功后保存 token 并跳转；需要短信验证码时再加 u-code 和倒计时。",
        sections: [
        ]
      },
      {
        id: "example-register",
        name: "注册",
        group: "示例界面",
        title: "实战：注册账号",
        desc: "最简单的注册：手机号、密码、确认密码三个字段，校验两次密码一致后提示注册成功。",
        usage: "<template>\n  <view class=\"page\">\n    <text class=\"title\">创建账号</text>\n    <text class=\"sub\">使用手机号注册</text>\n    <u-input v-model=\"phone\" type=\"number\" placeholder=\"请输入11位手机号\" :maxlength=\"11\" :clearable=\"true\"></u-input>\n    <u-input v-model=\"password\" placeholder=\"请设置密码\" :password=\"true\" :clearable=\"true\"></u-input>\n    <u-input v-model=\"password2\" placeholder=\"请再次输入密码\" :password=\"true\" :clearable=\"true\"></u-input>\n    <u-button text=\"注册\" type=\"primary\" :block=\"true\" @click=\"onRegister\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst phone = ref('')\nconst password = ref('')\nconst password2 = ref('')\nconst onRegister = () => {\n  if (phone.value.length !== 11) {\n    showToast({ title: '请输入正确的手机号', type: 'error' })\n    return\n  }\n  if (password.value === '') {\n    showToast({ title: '请设置密码', type: 'error' })\n    return\n  }\n  if (password2.value !== password.value) {\n    showToast({ title: '两次输入的密码不一致', type: 'error' })\n    return\n  }\n  showToast({ title: '注册成功', type: 'success' })\n}\n</script>\n\n<style>\n.page { padding: 32rpx; }\n.title { font-size: 44rpx; font-weight: 600; }\n.sub { font-size: 26rpx; color: #66717F; margin: 8rpx 0 32rpx; }\n</style>",
        notes: "实际项目在提交前调注册接口，成功后再跳登录；密码建议限制最少 6 位。",
        sections: [
        ]
      },
      {
        id: "example-profile",
        name: "个人中心",
        group: "示例界面",
        title: "实战：个人中心",
        desc: "头像、昵称、手机号、性别等资料展示与编辑，配合 u-avatar、u-cell 与底部操作按钮。",
        usage: "<template>\n  <view class=\"page\">\n    <view class=\"header\">\n      <u-avatar :src=\"user.avatar\" size=\"128\"></u-avatar>\n      <text class=\"name\">{{ user.nickname }}</text>\n    </view>\n    <u-cell-group>\n      <u-cell title=\"手机号\" :value=\"user.phone\" :is-link=\"true\" @click=\"onEdit('phone')\"></u-cell>\n      <u-cell title=\"性别\" :value=\"user.gender\" :is-link=\"true\" @click=\"onEdit('gender')\"></u-cell>\n      <u-cell title=\"收货地址\" value=\"管理\" :is-link=\"true\" @click=\"onAddress\"></u-cell>\n    </u-cell-group>\n    <u-button text=\"退出登录\" type=\"error\" :plain=\"true\" :block=\"true\" @click=\"onLogout\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>",
        notes: "头像建议先上传拿到 URL 再写入 u-avatar 的 src。退出登录用 error 镂空按钮，避免和主操作抢视觉。",
        sections: [
        ]
      },
      {
        id: "example-form",
        name: "表单综合",
        group: "示例界面",
        title: "实战：表单综合",
        desc: "把输入框、选择器、开关、单选、多选、日期和文本域组合在一张完整表单里，统一用 u-form 校验与提交。",
        usage: "<template>\n  <view class=\"page\">\n    <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\" label-width=\"180\">\n      <u-form-item label=\"姓名\" prop=\"name\" :required=\"true\">\n        <u-input v-model=\"model.name\" placeholder=\"请输入姓名\" :border=\"false\"></u-input>\n      </u-form-item>\n      <u-form-item label=\"生日\" prop=\"birthday\" :required=\"true\">\n        <view class=\"cell-pick\" @click=\"dateShow = true\">\n          <text>{{ model.birthday !== '' ? model.birthday : '请选择日期' }}</text>\n        </view>\n      </u-form-item>\n      <u-form-item label=\"所在城市\" prop=\"city\" :required=\"true\">\n        <u-picker :show=\"cityShow\" :columns=\"cityColumns\" @confirm=\"onCity\" @cancel=\"cityShow = false\"></u-picker>\n      </u-form-item>\n      <u-form-item label=\"接收通知\" prop=\"notify\">\n        <u-switch v-model=\"model.notify\"></u-switch>\n      </u-form-item>\n      <u-form-item label=\"备注\" prop=\"remark\" :border-bottom=\"false\">\n        <u-textarea v-model=\"model.remark\" placeholder=\"补充说明\" :count=\"true\" :maxlength=\"200\"></u-textarea>\n      </u-form-item>\n    </u-form>\n    <u-button text=\"提交\" type=\"primary\" :block=\"true\" @click=\"onSubmit\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>",
        notes: "同一张表里混用多种控件时，统一在 u-form 上挂 model 和 rules，控件的值直接绑到 model 字段，校验错误会自动落到对应 u-form-item 上。",
        sections: [
        ]
      },
      {
        id: "example-address",
        name: "收货地址管理",
        group: "示例界面",
        title: "实战：收货地址管理",
        desc: "地址列表、默认地址标记、新增与编辑地址表单，含省市区选择与详细地址。",
        usage: "<template>\n  <view class=\"page\">\n    <u-cell-group>\n      <u-cell v-for=\"(item, index) in list\" :key=\"index\" :title=\"item.name + ' ' + item.phone\" :label=\"item.detail\" :is-link=\"true\" @click=\"onEdit(index)\">\n        <u-tag v-if=\"item.isDefault\" text=\"默认\" type=\"primary\" size=\"mini\"></u-tag>\n      </u-cell>\n    </u-cell-group>\n    <u-button text=\"新增地址\" type=\"primary\" :block=\"true\" @click=\"onAdd\"></u-button>\n    <u-popup :show=\"show\" mode=\"bottom\" round @close=\"show = false\">\n      <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\" label-width=\"160\">\n        <u-form-item label=\"收货人\" prop=\"name\" :required=\"true\">\n          <u-input v-model=\"model.name\" placeholder=\"请输入收货人\" :border=\"false\"></u-input>\n        </u-form-item>\n        <u-form-item label=\"手机号\" prop=\"phone\" :required=\"true\">\n          <u-input v-model=\"model.phone\" type=\"number\" placeholder=\"请输入手机号\" :border=\"false\" :maxlength=\"11\"></u-input>\n        </u-form-item>\n        <u-form-item label=\"详细地址\" prop=\"detail\" :required=\"true\" :border-bottom=\"false\">\n          <u-textarea v-model=\"model.detail\" placeholder=\"街道、门牌号\" :maxlength=\"100\"></u-textarea>\n        </u-form-item>\n      </u-form>\n      <u-button text=\"保存\" type=\"primary\" :block=\"true\" @click=\"onSave\"></u-button>\n    </u-popup>\n    <u-feedback></u-feedback>\n  </view>\n</template>",
        notes: "新增和编辑复用同一个弹层表单，用编辑索引区分。默认地址建议在数据层保证唯一，切换时把其他项的 isDefault 置 false。",
        sections: [
        ]
      },
      {
        id: "example-feedback",
        name: "意见反馈",
        group: "示例界面",
        title: "实战：意见反馈",
        desc: "问题类型选择、反馈内容、联系方式与图片上传的完整反馈表单，带字数统计与提交校验。",
        usage: "<template>\n  <view class=\"page\">\n    <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\" label-width=\"180\">\n      <u-form-item label=\"问题类型\" prop=\"type\" :required=\"true\">\n        <u-radio-group v-model=\"model.type\" placement=\"row\">\n          <u-radio name=\"bug\" label=\"功能异常\"></u-radio>\n          <u-radio name=\"advice\" label=\"改进建议\"></u-radio>\n          <u-radio name=\"other\" label=\"其他\"></u-radio>\n        </u-radio-group>\n      </u-form-item>\n      <u-form-item label=\"问题描述\" prop=\"content\" :required=\"true\">\n        <u-textarea v-model=\"model.content\" placeholder=\"请描述遇到的问题，越详细越好\" :count=\"true\" :maxlength=\"300\"></u-textarea>\n      </u-form-item>\n      <u-form-item label=\"上传截图\" prop=\"files\">\n        <u-upload :file-list=\"model.files\" :max-count=\"3\" @after-read=\"onRead\"></u-upload>\n      </u-form-item>\n      <u-form-item label=\"联系方式\" prop=\"contact\" :border-bottom=\"false\">\n        <u-input v-model=\"model.contact\" placeholder=\"手机号或邮箱，方便我们回复你\"></u-input>\n      </u-form-item>\n    </u-form>\n    <u-button text=\"提交反馈\" type=\"primary\" :block=\"true\" @click=\"onSubmit\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>",
        notes: "图片先上传拿到链接再写入 file-list，避免提交时还在上传中。联系方式设为选填，降低用户填写成本。",
        sections: [
        ]
      },
      {
        id: "example-mine",
        name: "个人中心 / 设置",
        group: "示例界面",
        title: "实战：个人中心与设置页",
        desc: "用户信息卡、数据统计入口、分组设置 Cell（即时按压态）、通知/深色模式 Switch，以及退出登录 u-modal 二次确认的完整移动端模板。",
        usage: "<template>\n  <view class=\"page\">\n    <view class=\"profile-card\">\n      <u-avatar text=\"林\" :size=\"52\"></u-avatar>\n      <text>林知行</text>\n      <u-tag text=\"Pro 会员\" type=\"primary\" size=\"mini\"></u-tag>\n    </view>\n    <u-cell-group title=\"偏好设置\">\n      <u-cell title=\"消息通知\" :arrow=\"false\"><u-switch v-model=\"notifyOn\"></u-switch></u-cell>\n      <u-cell title=\"深色模式\" :arrow=\"false\"><u-switch v-model=\"darkOn\" @change=\"onDarkToggle\"></u-switch></u-cell>\n    </u-cell-group>\n    <u-button text=\"退出登录\" type=\"error\" :plain=\"true\" :block=\"true\" @click=\"logoutShow = true\"></u-button>\n    <u-modal v-model:show=\"logoutShow\" title=\"退出登录\" content=\"退出后需重新验证手机号，确定继续吗？\" :show-cancel-button=\"true\" @confirm=\"onLogout\"></u-modal>\n  </view>\n</template>",
        notes: "结合第 2 批改造的 u-cell 即时按压态与全库暗色模式，页面内切换深色开关即可实时预览全套语义色变化。",
        sections: [
        ]
      },
      {
        id: "example-result",
        name: "状态结果 / 弱网重试",
        group: "示例界面",
        title: "实战：状态结果与弱网重试",
        desc: "基于 u-result 一键切换「支付成功（含订单摘要卡）」「提交审核中」「网络异常（点击重试带 loading 自动恢复）」三种高频业务状态页。",
        usage: "<template>\n  <view class=\"page\">\n    <u-subsection :list=\"['支付成功', '提交审核中', '网络异常']\" v-model:current=\"tab\"></u-subsection>\n    <u-result\n      :status=\"status\"\n      :title=\"title\"\n      :description=\"desc\"\n      :primary-text=\"primaryText\"\n      :primary-loading=\"retrying\"\n      :secondary-text=\"secondaryText\"\n      @primary=\"onPrimary\"\n    >\n      <template #extra>...</template>\n    </u-result>\n  </view>\n</template>",
        notes: "弱网/接口失败页建议在点击重试时开启 primary-loading，请求恢复后切回正常数据视图或成功态，避免用户重复点击。",
        sections: [
        ]
      }
    ]
  },
  {
    "title": "网络",
    "items": [
      {
        "id": "request",
        "name": "Http 请求",
        "group": "网络",
        "title": "Http 请求封装",
        "desc": "axios 风格的请求封装，底层走 uni.request / uni.uploadFile / uni.downloadFile：支持 baseURL、query 参数、超时、全局 loading、请求/响应拦截器；自动校验 HTTP 状态码与业务码（默认 code 为 0 或 200 视为成功），失败统一 reject 为 HttpError，type 区分 network / timeout / http / business。",
        "usage": "<template>\n  <view class=\"page\">\n    <text class=\"hint\">用户：{{ userName }}</text>\n    <u-button text=\"加载用户\" type=\"primary\" :loading=\"loading\" @click=\"loadUser\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { http, createRequest, type HttpError } from '@/uni_modules/ux-ui/index.ts'\n\n// 1. 创建业务实例：统一成功码 + 统一错误处理\nconst api = createRequest({\n  baseURL: 'https://api.example.com',\n  timeout: 15000,\n  successCode: [0, 200],\n  showError: true,\n  onError: (err: HttpError) => {\n    console.log(err.type, err.statusCode, err.bizCode, err.message)\n  }\n})\n\n// 2. token 注入 + 401 统一跳登录\nhttp.interceptors.request.use((config) => {\n  const token = String(uni.getStorageSync('token') ?? '')\n  if (token !== '') {\n    if (config.header == null) config.header = {}\n    config.header.Authorization = 'Bearer ' + token\n  }\n  return config\n})\nhttp.interceptors.response.use(\n  (res) => res,\n  (err) => {\n    if (err.statusCode === 401) uni.reLaunch({ url: '/pages/login/login' })\n    return err\n  }\n)\n\nconst userName = ref('')\nconst loading = ref(false)\n\n// 3. 页面里调用：返回值就是业务 data\nconst loadUser = async () => {\n  loading.value = true\n  try {\n    const user = await api.get('/user', { params: { id: 1 } })\n    userName.value = user.name\n  } catch (e) {\n    if (e.type === 'business') {\n      // e.bizCode 业务码，e.message 后端提示\n    } else if (e.type === 'timeout') {\n      // 请求超时\n    } else if (e.type === 'http') {\n      // e.statusCode 401 / 403 / 500\n    } else {\n      // 断网或域名错误\n    }\n  } finally {\n    loading.value = false\n  }\n}\n\n// 4. 其余方法与上传下载\nconst submit = async () => {\n  await api.post('/order', { goodsId: 1 })\n  await api.put('/user/1', { name: 'UX' })\n  await api.patch('/user/1', { name: 'UX' })\n  await api.delete('/cart/1')\n  await api.head('/user/1')\n  // const path = await api.upload('/upload', filePath, { scene: 'avatar' })\n  // const temp = await api.download('/report.pdf')\n}\n\nonLoad(() => {\n  loadUser()\n})\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "拦截器建议在 App.uvue 的 onLaunch 里注册一次，示例写在页面内只为展示；重复注册会叠加执行。业务码规则：响应体没有 code 字段时直接返回整个 body；命中 successCode 时取 data，否则 reject 为 type=business。需要完整响应时传 { raw: true }。网络失败 statusCode 为 0、bizCode 为 -1。默认实例 http 已开启 showError。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "createRequest(options)",
                "type": "function",
                "defaultValue": "-",
                "desc": "创建实例：baseURL / timeout / header / successCode / showError / onError"
              },
              {
                "name": "api.get(url, config)",
                "type": "function",
                "defaultValue": "-",
                "desc": "返回 Promise<data>"
              },
              {
                "name": "api.post / put / patch(url, data, config)",
                "type": "function",
                "defaultValue": "-",
                "desc": "第二个参数就是请求体"
              },
              {
                "name": "api.delete(url, config)",
                "type": "function",
                "defaultValue": "-",
                "desc": "删除，参数走 config.params"
              },
              {
                "name": "api.head(url, config)",
                "type": "function",
                "defaultValue": "-",
                "desc": "只取响应头"
              },
              {
                "name": "api.upload(url, filePath, formData)",
                "type": "function",
                "defaultValue": "-",
                "desc": "uni.uploadFile 封装，按业务码解析"
              },
              {
                "name": "api.download(url, config)",
                "type": "function",
                "defaultValue": "-",
                "desc": "uni.downloadFile 封装，返回临时文件路径"
              },
              {
                "name": "config.successCode",
                "type": "number | number[]",
                "defaultValue": "[0, 200]",
                "desc": "业务成功码，可按接口覆盖"
              },
              {
                "name": "config.raw",
                "type": "boolean",
                "defaultValue": "false",
                "desc": "true 时返回完整响应，不解析业务码"
              },
              {
                "name": "config.showError",
                "type": "boolean",
                "defaultValue": "false",
                "desc": "失败时自动 toast 提示"
              },
              {
                "name": "interceptors.request.use(fn)",
                "type": "function",
                "defaultValue": "-",
                "desc": "改 header / 加 token / 改 baseURL"
              },
              {
                "name": "interceptors.response.use(ok, fail)",
                "type": "function",
                "defaultValue": "-",
                "desc": "统一处理响应与错误，如 401 跳登录"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      }
    ]
  },
  {
    "title": "工具库",
    "items": [
      {
        "id": "debounce",
        "name": "节流防抖",
        "group": "工具库",
        "title": "节流防抖 debounce / throttle",
        "desc": "控制高频触发：防抖在停止触发 wait 毫秒后执行，节流在 wait 毫秒内最多执行一次。两者都返回带 cancel() 的函数，页面卸载时调用可释放定时器。",
        "usage": "<template>\n  <view class=\"page\">\n    <u-input v-model=\"keyword\" placeholder=\"输入搜索关键词\" :clearable=\"true\"></u-input>\n    <text class=\"hint\">防抖结果：{{ result }}</text>\n\n    <u-button text=\"快速点我\" type=\"primary\" @click=\"onTap\"></u-button>\n    <text class=\"hint\">点击 {{ tapCount }} 次，节流执行 {{ throttleCount }} 次</text>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref, watch } from 'vue'\nimport { debounce, throttle } from '@/uni_modules/ux-ui/index.ts'\n\nconst keyword = ref('')\nconst result = ref('')\nconst tapCount = ref(0)\nconst throttleCount = ref(0)\n\n// 搜索：停止输入 400ms 后才更新\nconst search = debounce((value: string) => {\n  result.value = value\n}, 400)\n\nwatch(keyword, (value) => search(value))\n\n// 按钮：300ms 内最多执行一次\nconst doTap = throttle(() => {\n  throttleCount.value++\n}, 300)\n\nconst onTap = () => {\n  tapCount.value++\n  doTap()\n}\n\nonUnload(() => {\n  search.cancel()\n  doTap.cancel()\n})\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "防抖适合搜索、表单校验、窗口尺寸变化；节流适合滚动、拖拽、按钮连点。immediate / trailing 按需要开启。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "debounce(fn, wait, immediate)",
                "type": "function",
                "defaultValue": "300, false",
                "desc": "停止触发 wait 后执行，immediate 为 true 时先执行一次"
              },
              {
                "name": "throttle(fn, wait, trailing)",
                "type": "function",
                "defaultValue": "300, true",
                "desc": "wait 内最多执行一次，trailing 控制是否补尾部调用"
              },
              {
                "name": "cancel()",
                "type": "function",
                "defaultValue": "-",
                "desc": "取消未执行的定时器，onUnload 时调用"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "clone",
        "name": "对象深度克隆",
        "group": "工具库",
        "title": "对象深度克隆 deepClone",
        "desc": "基于 JSON 的深拷贝，切断引用关系，避免改副本影响原对象。适合表单草稿、列表快照。",
        "usage": "<template>\n  <view class=\"page\">\n    <text class=\"hint\">原对象：{{ originName }}</text>\n    <text class=\"hint\">副本：{{ draftName }}</text>\n    <u-button text=\"修改副本\" type=\"primary\" @click=\"renameDraft\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { deepClone } from '@/uni_modules/ux-ui/index.ts'\n\nconst origin = { user: { name: 'UX' } }\nconst draft = ref(deepClone(origin))\n\nconst originName = ref(origin.user.name)\nconst draftName = ref(draft.value.user.name)\n\n// 改副本不影响原对象\nconst renameDraft = () => {\n  draft.value.user.name = '新名字'\n  draftName.value = draft.value.user.name\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "JSON 拷贝不保留 Date、Map、Set、函数等特殊类型；这类对象请手动处理或改用专门的序列化方案。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "deepClone(value)",
                "type": "function",
                "defaultValue": "-",
                "desc": "返回结构相同、引用独立的新对象"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "time",
        "name": "时间格式化",
        "group": "工具库",
        "title": "时间格式化",
        "desc": "常用时间处理：模板格式化、相对时间、倒计时时长、星期、同一天判断，统一支持 Date / 毫秒 / 10 位秒时间戳 / 日期字符串。",
        "usage": "<template>\n  <view class=\"page\">\n    <u-card v-for=\"item in rows\" :key=\"item.label\" :title=\"item.label\">\n      <text class=\"hint\">{{ item.value }}</text>\n    </u-card>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport {\n  formatDateTime,\n  formatTimeAgo,\n  formatDuration,\n  formatWeek\n} from '@/uni_modules/ux-ui/index.ts'\n\nconst now = Date.now()\n\nconst rows = [\n  { label: '完整时间', value: formatDateTime(now) },\n  { label: '自定义模板', value: formatDateTime(now, 'YYYY/MM/DD HH:mm') },\n  { label: '相对时间', value: formatTimeAgo(now - 5 * 60 * 1000) },\n  { label: '时长', value: formatDuration(3725) + ' / ' + formatDuration(3725, 'text') },\n  { label: '星期', value: formatWeek(now) }\n]\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "模板支持 YYYY/MM/DD/HH/mm/ss 与不补零的 M/D/H/m/s。相对时间超过一年会退化为 YYYY-MM-DD。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "toDateTime(value)",
                "type": "function",
                "defaultValue": "-",
                "desc": "Date / 毫秒 / 10 位秒时间戳 / 字符串统一转 Date"
              },
              {
                "name": "formatDateTime(value, pattern)",
                "type": "function",
                "defaultValue": "YYYY-MM-DD HH:mm:ss",
                "desc": "按模板输出"
              },
              {
                "name": "formatTimeAgo(value, now)",
                "type": "function",
                "defaultValue": "Date.now()",
                "desc": "刚刚 / 12分钟前 / 3小时前 / 昨天 09:30 / 5天前"
              },
              {
                "name": "formatDuration(seconds, style)",
                "type": "function",
                "defaultValue": "clock",
                "desc": "3725 -> 01:02:05；style=text -> 1小时2分"
              },
              {
                "name": "formatWeek(value)",
                "type": "function",
                "defaultValue": "-",
                "desc": "周一 / 周日"
              },
              {
                "name": "isSameDay(a, b)",
                "type": "function",
                "defaultValue": "-",
                "desc": "是否同一天"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "uid",
        "name": "全局唯一标识符",
        "group": "工具库",
        "title": "全局唯一标识符 randomId",
        "desc": "生成短随机 ID，可用作列表 key、临时文件名、请求幂等号。",
        "usage": "<template>\n  <view class=\"page\">\n    <text class=\"hint\">当前 ID：{{ id }}</text>\n    <u-button text=\"生成 ID\" type=\"primary\" @click=\"regenerate\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { randomId } from '@/uni_modules/ux-ui/index.ts'\n\nconst id = ref(randomId(8))\n\nconst regenerate = () => {\n  id.value = randomId(8)\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "基于 Math.random，不是加密安全随机数；需要 UUID 或加密场景请使用专门实现。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "randomId(length)",
                "type": "function",
                "defaultValue": "12",
                "desc": "返回指定长度的随机字符串"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "money",
        "name": "金额格式化",
        "group": "工具库",
        "title": "金额与数字格式化",
        "desc": "接口按分返回、展示按元显示：提供金额小数位、分转元、千分位格式化。",
        "usage": "<template>\n  <view class=\"page\">\n    <u-input v-model=\"fen\" type=\"number\" placeholder=\"输入金额（分）\"></u-input>\n    <text class=\"hint\">展示价：￥{{ price }}</text>\n    <text class=\"hint\">千分位：{{ total }}</text>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref, computed } from 'vue'\nimport { fenToYuan, formatNumber } from '@/uni_modules/ux-ui/index.ts'\n\n// 接口按分返回\nconst fen = ref('1990')\n\nconst price = computed(() => fenToYuan(Number(fen.value) || 0))\nconst total = computed(() => formatNumber(Number(fen.value) || 0))\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "接口统一用整数分存储，避免浮点误差；展示时再 fenToYuan。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "formatMoney(amount, digits)",
                "type": "function",
                "defaultValue": "2",
                "desc": "金额保留指定小数位"
              },
              {
                "name": "fenToYuan(fen)",
                "type": "function",
                "defaultValue": "-",
                "desc": "分转元字符串"
              },
              {
                "name": "formatNumber(value)",
                "type": "function",
                "defaultValue": "-",
                "desc": "千分位格式化"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "phone",
        "name": "手机号工具",
        "group": "工具库",
        "title": "手机号校验与脱敏",
        "desc": "登录、订单、个人中心常用：大陆手机号格式校验与中间四位脱敏。",
        "usage": "<template>\n  <view class=\"page\">\n    <u-input v-model=\"phone\" placeholder=\"请输入手机号\" :clearable=\"true\"></u-input>\n    <text class=\"hint\">脱敏：{{ masked }}</text>\n    <u-button text=\"提交\" type=\"primary\" :disabled=\"!valid\" @click=\"submit\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref, computed } from 'vue'\nimport { isPhone, maskPhone } from '@/uni_modules/ux-ui/index.ts'\n\nconst phone = ref('')\nconst valid = computed(() => isPhone(phone.value))\nconst masked = computed(() => (valid.value ? maskPhone(phone.value) : '-'))\n\nconst submit = () => {\n  if (!valid.value) {\n    uni.showToast({ title: '手机号格式不正确', icon: 'none' })\n    return\n  }\n  uni.showToast({ title: '提交成功', icon: 'none' })\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "只校验大陆 11 位手机号（1 开头、第二位 3-9）；国际号码需自行扩展。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "isPhone(phone)",
                "type": "function",
                "defaultValue": "-",
                "desc": "返回 boolean"
              },
              {
                "name": "maskPhone(phone)",
                "type": "function",
                "defaultValue": "-",
                "desc": "11 位号码脱敏为 138****8000"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "storage",
        "name": "数据缓存",
        "group": "工具库",
        "title": "数据缓存 storage",
        "desc": "对 uni storage 的轻封装：自动 JSON 序列化、统一 ux. 前缀、支持过期时间。",
        "usage": "<template>\n  <view class=\"page\">\n    <u-button text=\"写入缓存（7 天）\" @click=\"save\"></u-button>\n    <u-button text=\"读取\" @click=\"read\"></u-button>\n    <text class=\"hint\">结果：{{ result }}</text>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { setStorage, getStorage } from '@/uni_modules/ux-ui/index.ts'\n\nconst result = ref('未读取')\n\nconst save = () => {\n  setStorage('profile', { id: 1, name: 'UX' }, 7 * 24 * 3600)\n  result.value = '已写入，7 天后过期'\n}\n\nconst read = () => {\n  const value = getStorage('profile', null)\n  result.value = value == null ? '无缓存或已过期' : JSON.stringify(value)\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "键会自动加 ux. 前缀，不会和业务缓存冲突；过期后读取会返回默认值并自动清理。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "setStorage(key, value, expireSeconds)",
                "type": "function",
                "defaultValue": "0",
                "desc": "写入缓存，expireSeconds > 0 时到期失效"
              },
              {
                "name": "getStorage(key, defaultValue)",
                "type": "function",
                "defaultValue": "null",
                "desc": "读取缓存，过期或解析失败返回默认值"
              },
              {
                "name": "removeStorage(key)",
                "type": "function",
                "defaultValue": "-",
                "desc": "删除缓存"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "copy",
        "name": "复制文本",
        "group": "工具库",
        "title": "复制文本 copyText",
        "desc": "把订单号、邀请码、链接写入剪贴板，返回 Promise，失败可捕获。",
        "usage": "<template>\n  <view class=\"page\">\n    <text class=\"hint\">订单号：{{ orderNo }}</text>\n    <u-button text=\"复制订单号\" type=\"primary\" @click=\"copy\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { copyText } from '@/uni_modules/ux-ui/index.ts'\n\nconst orderNo = 'A001'\n\nconst copy = async () => {\n  await copyText(orderNo)\n  uni.showToast({ title: '已复制', icon: 'none' })\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "部分平台复制成功会自带系统提示，如不需要可自行关闭业务 toast。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "copyText(text)",
                "type": "function",
                "defaultValue": "-",
                "desc": "复制到剪贴板，返回 Promise"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      },
      {
        "id": "sleep",
        "name": "延时与异步",
        "group": "工具库",
        "title": "延时 sleep",
        "desc": "把 setTimeout 包成 Promise，配合 async / await 做串行等待、轮询间隔。",
        "usage": "<template>\n  <view class=\"page\">\n    <u-button :text=\"loading ? '提交中…' : '提交'\" :loading=\"loading\" type=\"primary\" @click=\"submit\"></u-button>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { sleep } from '@/uni_modules/ux-ui/index.ts'\n\nconst loading = ref(false)\n\nconst submit = async () => {\n  loading.value = true\n  await sleep(800)   // 模拟接口耗时\n  loading.value = false\n  uni.showToast({ title: '提交成功', icon: 'none' })\n}\n</script>\n\n<style>\n.page {\n  flex: 1;\n  padding: 24rpx;\n  background-color: var(--color-bg-canvas);\n}\n.hint {\n  margin-top: 16rpx;\n  font-size: 26rpx;\n  color: var(--color-text-muted);\n}\n</style>",
        "notes": "需要取消等待时，用 Promise.race 配合超时 Promise；不要用它做轮询的唯一节奏控制。",
        "sections": [
          {
            "title": "API",
            "props": [
              {
                "name": "sleep(ms)",
                "type": "function",
                "defaultValue": "-",
                "desc": "等待指定毫秒后 resolve"
              }
            ],
            "events": [],
            "slots": [],
            "externalClasses": []
          }
        ]
      }
    ]
  }
]

export type DocDemo = {
  parent: string
  id: string
  title: string
  desc: string
  usage: string
  notes: string
  pageHint: string
}

export const DOC_DEMOS: DocDemo[] = [
  {
    parent: "form",
    id: "example-login",
    title: "实战：登录 / 验证码",
    desc: "完整的手机号登录页：页面头、验证码/密码切换、登录按钮，以及可点击的《用户协议》《隐私政策》。验证码按钮用 u-code，页面放 u-feedback 即可弹出提示。拷到页面后补上自己的发码和登录接口即可。",
    usage: "<template>\n  <view class=\"page\">\n    <text class=\"title\">欢迎回来</text>\n    <text class=\"sub\">使用手机号登录</text>\n    <u-input v-model=\"phone\" type=\"number\" placeholder=\"请输入手机号\" :maxlength=\"11\" :clearable=\"true\"></u-input>\n    <view class=\"code-row\">\n      <u-input v-model=\"code\" type=\"number\" placeholder=\"请输入验证码\" :maxlength=\"6\"></u-input>\n      <u-code ref=\"codeRef\" :seconds=\"60\" :auto-start=\"false\" @click=\"onSendCode\"></u-code>\n    </view>\n    <u-input v-model=\"password\" placeholder=\"请输入密码\" :password=\"true\" :clearable=\"true\"></u-input>\n    <u-button text=\"登录\" type=\"primary\" :block=\"true\" @click=\"onLogin\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst codeRef = ref<any>(null)\nconst phone = ref('')\nconst code = ref('')\nconst password = ref('')\nconst onSendCode = () => {\n  if (phone.value.length !== 11) {\n    showToast({ title: '请先填写手机号', type: 'error' })\n    return\n  }\n  if (codeRef.value != null) codeRef.value.start()\n  showToast({ title: '验证码已发送', type: 'success' })\n}\nconst onLogin = () => {\n  if (phone.value === '' || code.value === '') {\n    showToast({ title: '请填写手机号和验证码', type: 'error' })\n    return\n  }\n  showToast({ title: '登录成功', type: 'success' })\n}\n</script>",
    notes: "登录发码前建议设 autoStart 为 false，校验通过（并发码成功）后再调用 start()；失败时调用 reset()。密码为可选项，也可以改成仅验证码登录。",
    pageHint: ""
  },
  {
    parent: "form",
    id: "example-register",
    title: "实战：注册账号",
    desc: "姓名、性别、手机号和协议勾选的注册表单，调用 ref.validate() 校验后再提交。拷到页面后补上自己的注册接口即可。",
    usage: "<template>\n  <view class=\"page\">\n    <text class=\"title\">创建账号</text>\n    <text class=\"sub\">填写姓名、性别和手机号，即可开始使用</text>\n    <u-form ref=\"formRef\" :model=\"formModel\" :rules=\"formRules\" label-width=\"160\">\n      <u-form-item label=\"姓名\" prop=\"name\" :required=\"true\">\n        <u-input v-model=\"formModel.name\" placeholder=\"请输入真实姓名\" :maxlength=\"20\" :border=\"false\" :clearable=\"true\"></u-input>\n      </u-form-item>\n      <u-form-item label=\"性别\" prop=\"gender\" :required=\"true\">\n        <view class=\"cell-pick\" @click=\"genderShow = true\">\n          <text>{{ formModel.gender !== '' ? formModel.gender : '请选择性别' }}</text>\n        </view>\n      </u-form-item>\n      <u-form-item label=\"手机号\" prop=\"phone\" :required=\"true\">\n        <u-input v-model=\"formModel.phone\" type=\"number\" placeholder=\"请输入11位手机号\" :maxlength=\"11\" :border=\"false\" :clearable=\"true\"></u-input>\n      </u-form-item>\n      <u-form-item prop=\"agree\" :border-bottom=\"false\">\n        <u-checkbox-group v-model=\"formModel.agree\">\n          <u-checkbox name=\"ok\"></u-checkbox>\n        </u-checkbox-group>\n        <text>我已阅读并同意《用户协议》和《隐私政策》</text>\n      </u-form-item>\n    </u-form>\n    <u-button text=\"注册\" type=\"primary\" :block=\"true\" shape=\"circle\" @click=\"onRegister\"></u-button>\n    <u-action-sheet v-model:show=\"genderShow\" title=\"请选择性别\" :actions=\"[{ name: '男' }, { name: '女' }]\" cancel-text=\"取消\" @select=\"onGenderSelect\"></u-action-sheet>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst formRef = ref<any>(null)\nconst genderShow = ref(false)\nconst formModel = reactive({ name: '', gender: '', phone: '', agree: [] as string[] })\nconst formRules = {\n  name: [\n    { required: true, message: '请输入姓名', trigger: ['blur', 'submit'] },\n    { min: 2, message: '姓名不少于 2 个字', trigger: ['blur', 'submit'] }\n  ],\n  gender: [{ required: true, message: '请选择性别', trigger: ['change', 'submit'] }],\n  phone: [\n    { required: true, message: '请输入手机号', trigger: ['blur', 'submit'] },\n    { type: 'mobile', message: '请输入正确的11位手机号', trigger: ['blur', 'submit'] }\n  ],\n  agree: [{ type: 'array', min: 1, message: '请阅读并同意协议', trigger: ['change', 'submit'] }]\n}\nconst onGenderSelect = (e: any) => {\n  formModel.gender = e != null ? String(e.name) : ''\n}\nconst onRegister = () => {\n  formRef.value.validate().then(() => {\n    showToast({ title: '注册成功', type: 'success' })\n  }).catch(() => {\n    showToast({ title: '请完善注册信息', type: 'error' })\n  })\n}\n</script>",
    notes: "这是完整注册页的表单主体。预览里可以直接操作；提交成功后不会跳转，也不会写入服务器。",
    pageHint: ""
  },
  {
    parent: "form",
    id: "example-profile",
    title: "实战：个人资料",
    desc: "编辑资料页：页面头、头像入口、昵称、性别选项和简介，底部保存。适合「我的 - 编辑资料」这类页面。",
    usage: "<template>\n  <view class=\"page\">\n    <view class=\"avatar-wrap\">\n      <u-avatar text=\"王\" size=\"large\" bg-color=\"#2A63D4\"></u-avatar>\n      <text class=\"hint\">点击更换头像</text>\n    </view>\n    <u-field v-model=\"nickname\" label=\"昵称\" placeholder=\"请输入昵称\" :required=\"true\"></u-field>\n    <view class=\"gender\">\n      <text class=\"gender-label\">性别</text>\n      <u-radio-group v-model=\"gender\">\n        <u-radio name=\"male\" label=\"男\"></u-radio>\n        <u-radio name=\"female\" label=\"女\"></u-radio>\n      </u-radio-group>\n    </view>\n    <u-textarea v-model=\"bio\" placeholder=\"介绍一下自己\" :count=\"true\" :maxlength=\"60\"></u-textarea>\n    <u-button text=\"保存\" type=\"primary\" :block=\"true\" @click=\"onSave\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst nickname = ref('王小明')\nconst gender = ref('male')\nconst bio = ref('')\nconst onSave = () => {\n  if (nickname.value === '') {\n    showToast({ title: '请填写昵称', type: 'error' })\n    return\n  }\n  showToast({ title: '已保存', type: 'success' })\n}\n</script>",
    notes: "头像可再叠 u-upload 或选择图片后再把 src 赋给 u-avatar。",
    pageHint: ""
  },
  {
    parent: "form",
    id: "example-form",
    title: "实战：表单校验",
    desc: "注册表单页：页面头、用户名、手机号、密码，以及可点击的协议链接。调用 ref.validate() 校验后再提交，失败项会显示红字和红色边框。",
    usage: "<template>\n  <view class=\"page\">\n    <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\">\n      <u-form-item label=\"用户名\" prop=\"name\" :required=\"true\">\n        <u-input v-model=\"model.name\" placeholder=\"请填写用户名\" :clearable=\"true\"></u-input>\n      </u-form-item>\n      <u-form-item label=\"手机号\" prop=\"phone\" :required=\"true\">\n        <u-input v-model=\"model.phone\" type=\"number\" placeholder=\"请填写手机号\" :maxlength=\"11\"></u-input>\n      </u-form-item>\n      <u-form-item label=\"密码\" prop=\"password\" :required=\"true\">\n        <u-input v-model=\"model.password\" placeholder=\"至少 6 位\" :password=\"true\" :clearable=\"true\"></u-input>\n      </u-form-item>\n      <u-form-item label=\"协议\" prop=\"agree\">\n        <u-checkbox-group v-model=\"model.agree\">\n          <u-checkbox name=\"ok\" label=\"已阅读并同意用户协议\"></u-checkbox>\n        </u-checkbox-group>\n      </u-form-item>\n    </u-form>\n    <u-button text=\"提交\" type=\"primary\" :block=\"true\" @click=\"onSubmit\"></u-button>\n    <u-button text=\"重置\" type=\"default\" :block=\"true\" @click=\"onReset\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst formRef = ref<any>(null)\nconst model = reactive({\n  name: '',\n  phone: '',\n  password: '',\n  agree: [] as string[]\n})\nconst rules = {\n  name: [{ required: true, message: '请填写用户名', trigger: ['blur', 'change'] }],\n  phone: [\n    { required: true, message: '请填写手机号', trigger: ['blur', 'change'] },\n    { type: 'mobile', message: '手机号格式不正确', trigger: ['blur', 'change'] }\n  ],\n  password: [\n    { required: true, message: '请填写密码', trigger: ['blur', 'change'] },\n    { min: 6, message: '密码至少 6 位', trigger: ['blur', 'change'] }\n  ],\n  agree: [{ type: 'array', min: 1, message: '请勾选协议', trigger: ['change'] }]\n}\nconst onSubmit = () => {\n  formRef.value.validate().then(() => {\n    showToast({ title: '提交成功', type: 'success' })\n  }).catch(() => {\n    showToast({ title: '请检查表单', type: 'error' })\n  })\n}\nconst onReset = () => {\n  formRef.value.resetFields()\n}\n</script>",
    notes: "pattern 按当前端对正则字面量的支持来写。resetFields 会恢复进入页面时的初始值并清掉错误提示。",
    pageHint: ""
  },
  {
    parent: "form",
    id: "example-address",
    title: "实战：收货地址",
    desc: "新增收货地址页：页面头、收货人、手机、省市区和详细地址，可设为默认地址。",
    usage: "<template>\n  <view class=\"page\">\n    <u-field v-model=\"name\" label=\"收货人\" placeholder=\"请填写姓名\" :required=\"true\"></u-field>\n    <u-field v-model=\"phone\" label=\"手机号\" placeholder=\"请填写手机号\" type=\"number\" :required=\"true\"></u-field>\n    <u-cell title=\"所在地区\" :value=\"regionText\" :is-link=\"true\" @click=\"regionShow = true\"></u-cell>\n    <u-textarea v-model=\"detail\" placeholder=\"详细地址，如街道、门牌号\" :count=\"true\" :maxlength=\"80\"></u-textarea>\n    <u-cell title=\"设为默认地址\">\n      <template #right>\n        <u-switch v-model=\"isDefault\"></u-switch>\n      </template>\n    </u-cell>\n    <u-button text=\"保存地址\" type=\"primary\" :block=\"true\" @click=\"onSave\"></u-button>\n    <u-region-picker v-model:show=\"regionShow\" v-model=\"regionCodes\" :level=\"3\" title=\"选择省市区\" @confirm=\"onRegion\"></u-region-picker>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst name = ref('')\nconst phone = ref('')\nconst detail = ref('')\nconst isDefault = ref(true)\nconst regionShow = ref(false)\nconst regionCodes = ref<string[]>([])\nconst regionText = ref('请选择')\nconst onRegion = (e: any) => {\n  regionText.value = (e.names || []).join(' ')\n}\nconst onSave = () => {\n  if (name.value === '' || phone.value === '' || regionText.value === '请选择' || detail.value === '') {\n    showToast({ title: '请填写完整地址', type: 'error' })\n    return\n  }\n  showToast({ title: '地址已保存', type: 'success' })\n}\n</script>",
    notes: "省市区数据来自组件内置区划。confirm 事件里一般能取到 names 和 codes，请按当前版本文档核对。",
    pageHint: ""
  },
  {
    parent: "form",
    id: "example-feedback",
    title: "实战：意见反馈",
    desc: "意见反馈页：页面头、满意度评分、问题描述和选填图片，适合设置里的「意见反馈」或订单评价。",
    usage: "<template>\n  <view class=\"page\">\n    <text class=\"label\">满意度</text>\n    <u-rate v-model=\"score\"></u-rate>\n    <u-textarea v-model=\"content\" placeholder=\"请描述你的问题或建议\" :count=\"true\" :maxlength=\"200\"></u-textarea>\n    <u-upload v-model:file-list=\"fileList\" :max-count=\"3\"></u-upload>\n    <u-button text=\"提交反馈\" type=\"primary\" :block=\"true\" @click=\"onSubmit\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst score = ref(5)\nconst content = ref('')\nconst fileList = ref<string[]>([])\nconst onSubmit = () => {\n  if (content.value === '') {\n    showToast({ title: '请填写反馈内容', type: 'error' })\n    return\n  }\n  showToast({ title: '感谢反馈', type: 'success' })\n}\n</script>",
    notes: "图片请在实际上传成功后再写入 fileList。评分默认可改，只展示时加 :readonly=\"true\"。",
    pageHint: ""
  },
  {
    parent: "example-cart",
    id: "example-cart",
    title: "实战：购物车",
    desc: "购物车页：勾选、改规格、改数量、删除确认，全选与合计，底部结算。逻辑在 uni_modules/ux-ui/libs/shop-cart.ts，页面只负责展示。拷到自己的项目后 import 该模块即可。",
    usage: "<template>\n  <view class=\"page\">\n    <view class=\"cart-row\" v-for=\"(item, index) in cartItems\" :key=\"item.id\">\n      <u-checkbox :model-value=\"item.checked\" shape=\"circle\" active-color=\"#2A63D4\" @change=\"onCheck(index, $event)\"></u-checkbox>\n      <u-image :src=\"item.src\" width=\"144\" height=\"144\" :radius=\"16\"></u-image>\n      <view class=\"meta\">\n        <text>{{ item.title }}</text>\n        <text>{{ item.sku }}</text>\n        <view class=\"foot\">\n          <text>¥{{ item.price }}</text>\n          <u-number-box :model-value=\"item.qty\" :min=\"1\" :max=\"99\" :integer=\"true\" @change=\"onQty(index, $event)\"></u-number-box>\n        </view>\n      </view>\n    </view>\n    <u-form label-width=\"140\">\n      <u-form-item label=\"订单备注\" :border-bottom=\"false\">\n        <u-input v-model=\"remark\" placeholder=\"选填，可填写特殊要求\" :border=\"false\"></u-input>\n      </u-form-item>\n    </u-form>\n    <view class=\"bar\">\n      <u-checkbox :model-value=\"allChecked\" shape=\"circle\" active-color=\"#2A63D4\" label=\"全选\" @change=\"onCheckAll\"></u-checkbox>\n      <text>合计 ¥{{ total }}</text>\n      <u-button :text=\"'结算(' + selected + ')'\" type=\"primary\" @click=\"onCheckout\"></u-button>\n    </view>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport {\n  cartItems,\n  cartAllChecked,\n  cartTotalText,\n  cartSelectedCount,\n  setCartChecked,\n  setCartCheckAll,\n  setCartQty\n} from '@/uni_modules/ux-ui/index.ts'\n\n// 全选、合计、件数全部由购物车状态推导\nconst allChecked = cartAllChecked\nconst total = cartTotalText\nconst count = cartSelectedCount\nconst selected = cartSelectedCount\nconst remark = ref('')\n\nconst readChecked = (e: any): boolean => {\n  if (e != null && e.checked != null) return !!e.checked\n  if (e != null && e.value != null) return !!e.value\n  return !!e\n}\n\nconst onCheck = (index: number, e: any) => setCartChecked(index, readChecked(e))\nconst onQty = (index: number, e: any) => setCartQty(index, Number(e != null && e.value != null ? e.value : e))\nconst onCheckAll = (e: any) => setCartCheckAll(readChecked(e))\n\nconst onCheckout = () => {\n  if (count.value === 0) return\n  uni.showToast({ title: '结算 ' + count.value + ' 件', icon: 'none' })\n}\n\n// onShow：其他页面可能改过购物车，这里落一次本地缓存\nonShow(() => {\n  uni.setStorageSync('ux-cart', cartItems.value)\n})\n</script>",
    notes: "步进器用现成的 u-number-box，勾选和全选用 u-checkbox。合计只统计已勾选商品。预览里可以直接操作，不会真正下单。",
    pageHint: ""
  },
  {
    parent: "example-review",
    id: "example-review",
    title: "实战：商品评论",
    desc: "商品评价页：商品信息、星级评分、心形推荐指数（自定义图标）、快捷标签、评价内容、晒图和匿名开关。调用 ref.validate() 校验后再提交。",
    usage: "<template>\n  <view class=\"page\">\n    <u-form ref=\"formRef\" :model=\"model\" :rules=\"rules\" label-width=\"150\">\n      <u-form-item label=\"商品评分\" prop=\"score\" :required=\"true\">\n        <u-rate v-model=\"model.score\"></u-rate>\n      </u-form-item>\n      <u-form-item label=\"推荐指数\">\n        <u-rate v-model=\"model.recommend\" active-icon=\"heart-fill\" inactive-icon=\"heart\" active-color=\"#AE1320\"></u-rate>\n      </u-form-item>\n      <u-form-item label=\"评价内容\" prop=\"content\" :required=\"true\">\n        <u-textarea v-model=\"model.content\" placeholder=\"分享使用感受，不少于5个字\" :count=\"true\" :maxlength=\"200\"></u-textarea>\n      </u-form-item>\n      <u-form-item label=\"晒图\">\n        <u-upload v-model:file-list=\"model.files\" :max-count=\"4\"></u-upload>\n      </u-form-item>\n      <u-form-item label=\"匿名评价\" :border-bottom=\"false\">\n        <u-switch v-model=\"model.anonymous\"></u-switch>\n      </u-form-item>\n    </u-form>\n    <u-button text=\"提交评价\" type=\"primary\" :block=\"true\" @click=\"onSubmit\"></u-button>\n    <u-feedback></u-feedback>\n  </view>\n</template>",
    notes: "评分默认用星标；推荐指数示范了 Rate 已支持的自定义图标。标签可用 u-tag 做多选。图片请在实际上传成功后再写入 fileList。",
    pageHint: ""
  },
  {
    parent: "search",
    id: "example-search",
    title: "实战：搜索筛选",
    desc: "搜索商品页：页面头、搜索栏、筛选标签和结果列表，可按热销、新品或价格查看。适合商品列表、内容检索等场景。",
    usage: "<template>\n  <view class=\"page\">\n    <u-search v-model=\"keyword\" placeholder=\"搜索商品\" @search=\"onSearch\"></u-search>\n    <view class=\"filters\">\n      <view class=\"filter-item\" v-for=\"item in filters\" :key=\"item.id\">\n        <u-tag :text=\"item.name\" :type=\"item.id === filterId ? 'primary' : 'info'\" :plain=\"item.id !== filterId\" @click=\"onFilter(item.id)\"></u-tag>\n      </view>\n    </view>\n    <u-cell-group>\n      <u-cell v-for=\"item in results\" :key=\"item.id\" :title=\"item.title\" :value=\"item.price\" :label=\"item.desc\" :is-link=\"true\" @click=\"onOpen(item.title)\"></u-cell>\n    </u-cell-group>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst keyword = ref('')\nconst filterId = ref('all')\nconst filters = [\n  { id: 'all', name: '全部' },\n  { id: 'hot', name: '热销' },\n  { id: 'new', name: '新品' },\n  { id: 'price', name: '价格' }\n]\nconst results = [\n  { id: '1', title: '无线耳机', price: '¥199', desc: '降噪 · 30 小时续航' },\n  { id: '2', title: '机械键盘', price: '¥329', desc: '热插拔 · 三模' }\n]\nconst onSearch = (v: string) => {\n  showToast({ title: v !== '' ? v : '请输入关键词', type: 'info' })\n}\nconst onFilter = (id: string) => { filterId.value = id }\nconst onOpen = (title: string) => { showToast({ title, type: 'info' }) }\n</script>",
    notes: "筛选结果应结合自己的列表数据过滤。长列表请在页面里用官方 list-view，不要封装 list-item。",
    pageHint: ""
  },
  {
    parent: "cell",
    id: "example-settings",
    title: "实战：设置页",
    desc: "设置页：页面头、账号卡片，再用单元格分组放置资料入口、通知开关和通用选项。右侧插槽可放 u-switch。",
    usage: "<template>\n  <view class=\"page\">\n    <u-cell-group title=\"账号\">\n      <u-cell title=\"个人资料\" value=\"已完善\" :is-link=\"true\" @click=\"onOpen('个人资料')\"></u-cell>\n      <u-cell title=\"账号安全\" label=\"建议开启两步验证\" :is-link=\"true\" @click=\"onOpen('账号安全')\"></u-cell>\n    </u-cell-group>\n    <u-cell-group title=\"通知\">\n      <u-cell title=\"消息通知\">\n        <template #right>\n          <u-switch v-model=\"notifyOn\"></u-switch>\n        </template>\n      </u-cell>\n      <u-cell title=\"声音与振动\">\n        <template #right>\n          <u-switch v-model=\"soundOn\"></u-switch>\n        </template>\n      </u-cell>\n    </u-cell-group>\n    <u-cell-group title=\"其他\">\n      <u-cell title=\"清除缓存\" value=\"12.4 MB\" :is-link=\"true\" @click=\"onClear\"></u-cell>\n      <u-cell title=\"关于\" value=\"ux-ui 1.6.4\" :is-link=\"true\"></u-cell>\n    </u-cell-group>\n    <u-feedback></u-feedback>\n  </view>\n</template>\n\n<script setup lang=\"ts\">\nimport { showToast } from '@/uni_modules/ux-ui/index.ts'\nconst notifyOn = ref(true)\nconst soundOn = ref(false)\nconst onOpen = (name: string) => { showToast({ title: name, type: 'info' }) }\nconst onClear = () => { showToast({ title: '缓存已清除', type: 'success' }) }\n</script>",
    notes: "开关放在单元格的 right 插槽里。若某个端不识别 #right，可改成 <view slot=\"right\">...</view>。",
    pageHint: ""
  }
]

export function resolveDocId(id: string): string {
  if (id === 'example-search') {
    return 'search'
  }
  if (id === 'example-settings') {
    return 'cell'
  }
  return id
}

export function getDemosByDocId(id: string): DocDemo[] {
  const resolved = resolveDocId(id)
  const out: DocDemo[] = []
  for (let i = 0; i < DOC_DEMOS.length; i++) {
    if (DOC_DEMOS[i].parent === resolved) {
      out.push(DOC_DEMOS[i])
    }
  }
  return out
}

export function getDocById(id: string): DocItem {
  const resolved = resolveDocId(id)
  for (let i = 0; i < DOC_GROUPS.length; i++) {
    const items = DOC_GROUPS[i].items
    for (let j = 0; j < items.length; j++) {
      if (items[j].id === resolved) return items[j]
    }
  }
  return DOC_GROUPS[0].items[0]
}

export function getDefaultDocId(): string {
  return 'intro'
}
