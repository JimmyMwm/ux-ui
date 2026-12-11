/**
 * ux-ui 设计 token（配色改版：冷静蓝 + 冷灰）。
 * 基础色阶与语义层分离。组件只消费语义 token，禁止新增裸 hex 与裸 px 字号。
 * 运行时由 theme.ts 写入 CSS 变量；编译期由 theme.scss / index.scss 输出默认亮色值。
 * 色相约定：品牌蓝 258°，中性灰 258°（极轻冷调），信息色独立青蓝 196°，全库 6 个色相。
 */

export type UxThemeMode = 'light' | 'dark'

export type PaletteScale = {
  '25': string
  '50': string
  '100': string
  '200': string
  '300': string
  '400': string
  '500': string
  '600': string
  '700': string
  '800': string
  '900': string
  '950': string
}

/** 品牌色阶。600 为亮色主色，400 为暗色主色（升阶）。 */
export const paletteBrand: PaletteScale = {
  '25': '#F7F9FE',
  '50': '#F2F6FD',
  '100': '#E5EDFB',
  '200': '#CCDCF8',
  '300': '#A6C2F1',
  '400': '#75A0E7',
  '500': '#477FDD',
  '600': '#2A63D4',
  '700': '#2150AF',
  '800': '#1A408A',
  '900': '#142F65',
  '950': '#0B1B3C'
}

/** 中性色阶。亮色取 Stripe 冷调，暗色取 Linear 中性黑，统一冷向。 */
export const paletteNeutral: PaletteScale = {
  '25': '#FBFCFE',
  '50': '#F6F9FC',
  '100': '#EEF2F7',
  '200': '#E3E8EE',
  '300': '#CBD4E0',
  '400': '#9AA6B5',
  '500': '#66717F',
  '600': '#505C6B',
  '700': '#3A4552',
  '800': '#232A33',
  '900': '#131820',
  '950': '#08090A'
}

export const paletteSuccess: PaletteScale = {
  '25': '#F7FDF9',
  '50': '#EFFAF3',
  '100': '#DCF4E4',
  '200': '#B7E7C8',
  '300': '#86D3A4',
  '400': '#4CB87A',
  '500': '#1E9A5B',
  '600': '#0E7A47',
  '700': '#0B6139',
  '800': '#084A2C',
  '900': '#06351F',
  '950': '#031F12'
}

export const paletteWarning: PaletteScale = {
  '25': '#FFFCF5',
  '50': '#FFF8EC',
  '100': '#FEEED3',
  '200': '#FBDDA6',
  '300': '#F5C467',
  '400': '#EAA42B',
  '500': '#D18708',
  '600': '#B45B00',
  '700': '#8F4700',
  '800': '#6B3500',
  '900': '#472300',
  '950': '#241100'
}

export const paletteDanger: PaletteScale = {
  '25': '#FFF9F8',
  '50': '#FEF4F3',
  '100': '#FDE5E3',
  '200': '#FAC9C6',
  '300': '#F2A19C',
  '400': '#E4716B',
  '500': '#D64A46',
  '600': '#C9353A',
  '700': '#A6252C',
  '800': '#7D1B22',
  '900': '#551217',
  '950': '#2C090C'
}

/** 信息色：独立青蓝，避免与品牌主色按钮撞色。 */
export const paletteInfo: PaletteScale = {
  '25': '#F4FCFE',
  '50': '#E7F8FD',
  '100': '#D0F1FA',
  '200': '#A6E4F5',
  '300': '#6FD0EC',
  '400': '#35B5DB',
  '500': '#1296BD',
  '600': '#0E7490',
  '700': '#0C5D74',
  '800': '#0A4A5D',
  '900': '#083A49',
  '950': '#04232D'
}

/** 规范指定的唯一遮罩色。 */
export const OVERLAY_COLOR = 'rgba(11, 14, 20, 0.48)'
export const OVERLAY_RGB = '11, 14, 20'
export const OVERLAY_ALPHA = 0.48

export const WHITE = '#FFFFFF'
export const FONT_FAMILY = 'Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif'
export const FONT_FAMILY_MONO = '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace'
export const EASE_STANDARD = 'cubic-bezier(0.2, 0, 0, 1)'

export const SHADOW_SM = '0 2rpx 4rpx rgba(11, 14, 20, 0.06)'
export const SHADOW_MD = '0 8rpx 24rpx rgba(11, 14, 20, 0.08), 0 2rpx 4rpx rgba(11, 14, 20, 0.06)'
export const SHADOW_LG = '0 24rpx 64rpx rgba(11, 14, 20, 0.12), 0 4rpx 12rpx rgba(11, 14, 20, 0.06)'
export const SHADOW_SM_DARK = '0 2rpx 4rpx rgba(0, 0, 0, 0.40)'
export const SHADOW_MD_DARK = '0 8rpx 24rpx rgba(0, 0, 0, 0.50), 0 2rpx 4rpx rgba(0, 0, 0, 0.40)'
export const SHADOW_LG_DARK = '0 24rpx 64rpx rgba(0, 0, 0, 0.60), 0 4rpx 12rpx rgba(0, 0, 0, 0.45)'

export type SemanticTokenMap = Record<string, string>

export const lightSemantic: SemanticTokenMap = {
  'color-bg-canvas': WHITE,
  'color-bg-surface': WHITE,
  'color-bg-subtle': paletteNeutral['50'],
  'color-bg-muted': paletteNeutral['100'],
  'color-bg-disabled': paletteNeutral['100'],
  'color-text': paletteNeutral['900'],
  'color-text-primary': paletteNeutral['900'],
  'color-text-secondary': paletteNeutral['600'],
  'color-text-muted': paletteNeutral['500'],
  'color-text-tertiary': paletteNeutral['500'],
  'color-text-placeholder': paletteNeutral['400'],
  'color-text-disabled': paletteNeutral['300'],
  'color-text-inverse': WHITE,
  'color-border': paletteNeutral['200'],
  'color-border-strong': paletteNeutral['300'],
  'color-border-light': paletteNeutral['100'],
  'color-primary': paletteBrand['600'],
  'color-primary-hover': paletteBrand['700'],
  'color-primary-active': paletteBrand['800'],
  'color-primary-subtle': paletteBrand['50'],
  'color-primary-subtle-border': paletteBrand['200'],
  'color-primary-subtle-text': paletteBrand['700'],
  'color-primary-light': paletteBrand['50'],
  'color-primary-border': paletteBrand['200'],
  'color-primary-text': paletteBrand['700'],
  'color-on-primary': WHITE,
  'color-success': paletteSuccess['600'],
  'color-success-hover': paletteSuccess['700'],
  'color-success-light': paletteSuccess['50'],
  'color-success-border': paletteSuccess['200'],
  'color-success-text': paletteSuccess['700'],
  'color-on-success': WHITE,
  'color-warning': paletteWarning['600'],
  'color-warning-hover': paletteWarning['700'],
  'color-warning-light': paletteWarning['50'],
  'color-warning-border': paletteWarning['200'],
  'color-warning-text': paletteWarning['800'],
  'color-on-warning': WHITE,
  'color-danger': paletteDanger['600'],
  'color-danger-hover': paletteDanger['700'],
  'color-danger-light': paletteDanger['50'],
  'color-danger-border': paletteDanger['200'],
  'color-danger-text': paletteDanger['600'],
  'color-on-danger': WHITE,
  'color-info': paletteInfo['600'],
  'color-info-hover': paletteInfo['700'],
  'color-info-light': paletteInfo['50'],
  'color-info-border': paletteInfo['200'],
  'color-info-text': paletteInfo['700'],
  'color-on-info': WHITE,
  'color-focus-ring': paletteBrand['500'],
  'color-overlay': OVERLAY_COLOR,
  'color-mask-soft': 'rgba(255, 255, 255, 0.72)',
  'shadow-sm': SHADOW_SM,
  'shadow-md': SHADOW_MD,
  'shadow-lg': SHADOW_LG,
  'shadow-overlay': SHADOW_MD
}

export const darkSemantic: SemanticTokenMap = {
  'color-bg-canvas': paletteNeutral['950'],
  'color-bg-surface': '#141517',
  'color-bg-subtle': '#1A1C1F',
  'color-bg-muted': '#232528',
  'color-bg-disabled': '#232528',
  'color-text': '#F2F3F5',
  'color-text-primary': '#F2F3F5',
  'color-text-secondary': '#B7BCC4',
  'color-text-muted': '#8A9098',
  'color-text-tertiary': '#8A9098',
  'color-text-placeholder': '#757B84',
  'color-text-disabled': '#4A4F57',
  'color-text-inverse': paletteBrand['950'],
  'color-border': '#262728',
  'color-border-strong': '#35373B',
  'color-border-light': '#1F2124',
  'color-primary': paletteBrand['400'],
  'color-primary-hover': paletteBrand['300'],
  'color-primary-active': paletteBrand['500'],
  'color-primary-subtle': paletteBrand['900'],
  'color-primary-subtle-border': paletteBrand['800'],
  'color-primary-subtle-text': paletteBrand['300'],
  'color-primary-light': paletteBrand['900'],
  'color-primary-border': paletteBrand['800'],
  'color-primary-text': paletteBrand['300'],
  'color-on-primary': paletteBrand['950'],
  // 暗色实心统一用 400 阶 + 950 深字，白字在 400 阶只有 3:1，不达 AA。
  'color-success': paletteSuccess['400'],
  'color-success-hover': paletteSuccess['300'],
  'color-success-light': paletteSuccess['900'],
  'color-success-border': paletteSuccess['800'],
  'color-success-text': paletteSuccess['400'],
  'color-on-success': paletteSuccess['950'],
  'color-warning': paletteWarning['400'],
  'color-warning-hover': paletteWarning['300'],
  'color-warning-light': paletteWarning['900'],
  'color-warning-border': paletteWarning['800'],
  'color-warning-text': paletteWarning['400'],
  'color-on-warning': paletteWarning['950'],
  'color-danger': paletteDanger['400'],
  'color-danger-hover': paletteDanger['300'],
  'color-danger-light': paletteDanger['900'],
  'color-danger-border': paletteDanger['800'],
  'color-danger-text': paletteDanger['400'],
  'color-on-danger': paletteDanger['950'],
  'color-info': paletteInfo['400'],
  'color-info-hover': paletteInfo['300'],
  'color-info-light': paletteInfo['900'],
  'color-info-border': paletteInfo['800'],
  'color-info-text': paletteInfo['400'],
  'color-on-info': paletteInfo['950'],
  'color-focus-ring': paletteBrand['400'],
  'color-overlay': OVERLAY_COLOR,
  'color-mask-soft': 'rgba(11, 14, 20, 0.72)',
  'shadow-sm': SHADOW_SM_DARK,
  'shadow-md': SHADOW_MD_DARK,
  'shadow-lg': SHADOW_LG_DARK,
  'shadow-overlay': SHADOW_MD_DARK
}

/** 与模式无关的几何 / 排版 / 动效 token（已换算为 rpx：1px ≈ 2rpx）。最小字号 12px / 24rpx。 */
export const foundationTokens: SemanticTokenMap = {
  'font-family': FONT_FAMILY,
  'font-sans': FONT_FAMILY,
  'font-family-mono': FONT_FAMILY_MONO,
  'font-mono': FONT_FAMILY_MONO,
  'font-xs': '24rpx',
  'font-sm': '26rpx',
  'font-md': '28rpx',
  'font-lg': '32rpx',
  'font-xl': '36rpx',
  'font-2xl': '40rpx',
  'font-3xl': '48rpx',
  'text-display': '96rpx',
  'text-display-line': '112rpx',
  'text-h1': '72rpx',
  'text-h1-line': '88rpx',
  'text-h2': '60rpx',
  'text-h2-line': '76rpx',
  'text-h3': '48rpx',
  'text-h3-line': '64rpx',
  'text-h4': '40rpx',
  'text-h4-line': '56rpx',
  'text-h5': '36rpx',
  'text-h5-line': '52rpx',
  'text-body-lg': '32rpx',
  'text-body-lg-line': '52rpx',
  'text-body': '28rpx',
  'text-body-line': '44rpx',
  'text-sm': '26rpx',
  'text-sm-line': '40rpx',
  'text-caption': '24rpx',
  'text-caption-line': '36rpx',
  'text-overline': '24rpx',
  'text-overline-line': '32rpx',
  'text-code': '26rpx',
  'text-code-line': '40rpx',
  'text-code-sm': '24rpx',
  'text-code-sm-line': '36rpx',
  'line-xs': '36rpx',
  'line-sm': '40rpx',
  'line-md': '44rpx',
  'line-lg': '52rpx',
  'line-xl': '52rpx',
  'font-weight-regular': '400',
  'font-weight-medium': '500',
  'font-weight-semibold': '600',
  'font-weight-bold': '700',
  'radius-xs': '6rpx',
  'radius-sm': '12rpx',
  'radius-md': '16rpx',
  'radius-lg': '24rpx',
  'radius-full': '999rpx',
  'space-1': '8rpx',
  'space-2': '16rpx',
  'space-3': '24rpx',
  'space-4': '32rpx',
  'space-5': '40rpx',
  'space-6': '48rpx',
  'space-8': '64rpx',
  'space-10': '80rpx',
  'space-12': '96rpx',
  'space-16': '128rpx',
  'space-20': '160rpx',
  'space-24': '192rpx',
  'space-2xs': '8rpx',
  'space-xs': '16rpx',
  'space-sm': '24rpx',
  'space-md': '32rpx',
  'space-lg': '48rpx',
  'space-xl': '64rpx',
  'space-2xl': '96rpx',
  'duration-fast': '120ms',
  'duration-base': '180ms',
  'duration-normal': '180ms',
  'duration-slow': '240ms',
  'ease': EASE_STANDARD,
  'border-width': '2rpx',
  'focus-ring-width': '4rpx',
  'focus-ring-offset': '4rpx',
  'toast-bar-width': '6rpx'
}

export function semanticFor(mode: UxThemeMode): SemanticTokenMap {
  return mode === 'dark' ? darkSemantic : lightSemantic
}

export function overlayRgba(alpha: number): string {
  return 'rgba(' + OVERLAY_RGB + ', ' + alpha + ')'
}
