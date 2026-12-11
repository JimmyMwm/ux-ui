import { reactive } from 'vue'
import {
  type UxThemeMode,
  type SemanticTokenMap,
  lightSemantic,
  darkSemantic,
  foundationTokens,
  semanticFor,
  overlayRgba,
  OVERLAY_COLOR,
  OVERLAY_ALPHA,
  WHITE
} from './tokens'
import { type ThemePresetName, THEME_PRESETS, buildPresetSemantic } from './presets'

export type { UxThemeMode } from './tokens'

/** 公开主题色 API，保持 1.5.x 的字段名，作为语义 token 的兼容别名。 */
export type UxTheme = {
  colorPrimary: string
  colorSuccess: string
  colorWarning: string
  colorError: string
  colorInfo: string
  colorText: string
  colorTextSecondary: string
  colorTips: string
  colorPlaceholder: string
  colorDisabled: string
  colorDisabledBg: string
  colorBg: string
  colorBgWhite: string
  colorBorder: string
  colorOverlay: string
}

export type UxThemeOverrides = Partial<UxTheme> & {
  mode?: UxThemeMode
  colorPrimaryHover?: string
  colorPrimaryActive?: string
  colorPrimaryLight?: string
  colorOnPrimary?: string
  colorFocusRing?: string
  colorSuccessLight?: string
  colorWarningLight?: string
  colorErrorLight?: string
  colorInfoLight?: string
}

const UX_ALIAS: { key: keyof UxTheme, token: string }[] = [
  { key: 'colorPrimary', token: 'color-primary' },
  { key: 'colorSuccess', token: 'color-success' },
  { key: 'colorWarning', token: 'color-warning' },
  { key: 'colorError', token: 'color-danger' },
  { key: 'colorInfo', token: 'color-info' },
  { key: 'colorText', token: 'color-text' },
  { key: 'colorTextSecondary', token: 'color-text-secondary' },
  { key: 'colorTips', token: 'color-text-tertiary' },
  { key: 'colorPlaceholder', token: 'color-text-placeholder' },
  { key: 'colorDisabled', token: 'color-text-disabled' },
  { key: 'colorDisabledBg', token: 'color-bg-disabled' },
  { key: 'colorBg', token: 'color-bg-canvas' },
  { key: 'colorBgWhite', token: 'color-bg-surface' },
  { key: 'colorBorder', token: 'color-border' },
  { key: 'colorOverlay', token: 'color-overlay' }
]

function cloneMap(src: SemanticTokenMap): SemanticTokenMap {
  const out: SemanticTokenMap = {}
  const keys = Object.keys(src)
  for (let i = 0; i < keys.length; i++) {
    out[keys[i]] = src[keys[i]]
  }
  return out
}

function uxFromSemantic(sem: SemanticTokenMap): UxTheme {
  return {
    colorPrimary: sem['color-primary'],
    colorSuccess: sem['color-success'],
    colorWarning: sem['color-warning'],
    colorError: sem['color-danger'],
    colorInfo: sem['color-info'],
    colorText: sem['color-text'],
    colorTextSecondary: sem['color-text-secondary'],
    colorTips: sem['color-text-tertiary'],
    colorPlaceholder: sem['color-text-placeholder'],
    colorDisabled: sem['color-text-disabled'],
    colorDisabledBg: sem['color-bg-disabled'],
    colorBg: sem['color-bg-canvas'],
    colorBgWhite: sem['color-bg-surface'],
    colorBorder: sem['color-border'],
    colorOverlay: sem['color-overlay']
  }
}

function applyUxToTheme(target: UxTheme, next: UxTheme): void {
  target.colorPrimary = next.colorPrimary
  target.colorSuccess = next.colorSuccess
  target.colorWarning = next.colorWarning
  target.colorError = next.colorError
  target.colorInfo = next.colorInfo
  target.colorText = next.colorText
  target.colorTextSecondary = next.colorTextSecondary
  target.colorTips = next.colorTips
  target.colorPlaceholder = next.colorPlaceholder
  target.colorDisabled = next.colorDisabled
  target.colorDisabledBg = next.colorDisabledBg
  target.colorBg = next.colorBg
  target.colorBgWhite = next.colorBgWhite
  target.colorBorder = next.colorBorder
  target.colorOverlay = next.colorOverlay
}

/** 当前主题模式。用 reactive 包装，保证依赖它的计算属性会更新。 */
export const themeState = reactive({
  mode: 'light' as UxThemeMode,
  preset: 'stripe' as ThemePresetName
})

/** 当前语义 token（含 --color-* 对应的值）。 */
export const themeTokens: SemanticTokenMap = reactive(cloneMap(lightSemantic))

/** 运行时主题。用 reactive，保证 setTheme 后依赖 theme 的计算属性会更新。 */
export const theme: UxTheme = reactive(uxFromSemantic(lightSemantic))

function fillSemanticFromUx(): void {
  for (let i = 0; i < UX_ALIAS.length; i++) {
    const item = UX_ALIAS[i]
    themeTokens[item.token] = theme[item.key]
  }
  themeTokens['color-text-inverse'] = themeTokens['color-on-primary'] || WHITE
}

function resetToMode(mode: UxThemeMode): void {
  themeState.mode = mode
  const src = buildPresetSemantic(THEME_PRESETS[themeState.preset], mode)
  const keys = Object.keys(src)
  for (let i = 0; i < keys.length; i++) {
    themeTokens[keys[i]] = src[keys[i]]
  }
  applyUxToTheme(theme, uxFromSemantic(themeTokens))
}

/** 当前主题对应的 CSS 变量表，可用于 page 或 u-config-provider 的 :style。 */
export function themeCssVars(): Record<string, string> {
  const vars: Record<string, string> = {}
  const semKeys = Object.keys(themeTokens)
  for (let i = 0; i < semKeys.length; i++) {
    const key = semKeys[i]
    const value = themeTokens[key]
    vars['--' + key] = value
  }
  const foundKeys = Object.keys(foundationTokens)
  for (let i = 0; i < foundKeys.length; i++) {
    const key = foundKeys[i]
    vars['--' + key] = foundationTokens[key]
  }
  // 兼容 1.5.x 的 --ux-* 别名，全部映到语义 token，避免折断公共 API。
  vars['--ux-color-primary'] = theme.colorPrimary
  vars['--ux-color-success'] = theme.colorSuccess
  vars['--ux-color-warning'] = theme.colorWarning
  vars['--ux-color-error'] = theme.colorError
  vars['--ux-color-info'] = theme.colorInfo
  vars['--ux-color-primary-light'] = themeTokens['color-primary-light']
  vars['--ux-color-success-light'] = themeTokens['color-success-light']
  vars['--ux-color-warning-light'] = themeTokens['color-warning-light']
  vars['--ux-color-error-light'] = themeTokens['color-danger-light']
  vars['--ux-color-info-light'] = themeTokens['color-info-light']
  vars['--ux-color-text'] = theme.colorText
  vars['--ux-color-text-secondary'] = theme.colorTextSecondary
  vars['--ux-color-text-inverse'] = themeTokens['color-on-primary']
  vars['--ux-color-tips'] = theme.colorTips
  vars['--ux-color-placeholder'] = theme.colorPlaceholder
  vars['--ux-color-disabled'] = theme.colorDisabled
  vars['--ux-color-disabled-bg'] = theme.colorDisabledBg
  vars['--ux-color-bg'] = theme.colorBg
  vars['--ux-color-bg-white'] = theme.colorBgWhite
  vars['--ux-color-border'] = theme.colorBorder
  vars['--ux-color-border-light'] = themeTokens['color-border-light']
  vars['--ux-color-overlay'] = theme.colorOverlay
  vars['--ux-color-overlay-medium'] = OVERLAY_COLOR
  vars['--ux-color-overlay-strong'] = OVERLAY_COLOR
  vars['--ux-color-overlay-light'] = OVERLAY_COLOR
  vars['--ux-color-mask-soft'] = themeTokens['color-mask-soft']
  vars['--ux-color-primary-hover'] = themeTokens['color-primary-hover']
  vars['--ux-color-primary-active'] = themeTokens['color-primary-active']
  vars['--ux-color-on-primary'] = themeTokens['color-on-primary']
  vars['--ux-color-focus-ring'] = themeTokens['color-focus-ring']
  vars['--ux-font-xs'] = foundationTokens['font-xs']
  vars['--ux-font-sm'] = foundationTokens['font-sm']
  vars['--ux-font-md'] = foundationTokens['font-md']
  vars['--ux-font-lg'] = foundationTokens['font-lg']
  vars['--ux-font-xl'] = foundationTokens['font-xl']
  vars['--ux-radius-xs'] = foundationTokens['radius-xs']
  vars['--ux-radius-sm'] = foundationTokens['radius-sm']
  vars['--ux-radius-md'] = foundationTokens['radius-md']
  vars['--ux-radius-lg'] = foundationTokens['radius-lg']
  vars['--ux-radius-round'] = foundationTokens['radius-full']
  vars['--ux-spacing-xs'] = foundationTokens['space-xs']
  vars['--ux-spacing-sm'] = foundationTokens['space-sm']
  vars['--ux-spacing-md'] = foundationTokens['space-md']
  vars['--ux-spacing-lg'] = foundationTokens['space-lg']
  vars['--ux-spacing-xl'] = foundationTokens['space-xl']
  vars['--ux-duration-fast'] = foundationTokens['duration-fast']
  vars['--ux-duration-normal'] = foundationTokens['duration-normal']
  vars['--ux-duration-slow'] = foundationTokens['duration-slow']
  vars['--ux-ease'] = foundationTokens['ease']
  return vars
}

function assignVarsToStyle(style: any, vars: Record<string, string>): void {
  if (style == null || typeof style.setProperty !== 'function') return
  const keys = Object.keys(vars)
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    style.setProperty(key, vars[key])
  }
}

/** 把当前 theme 写到 Web 根节点和各页面的 page 节点，让已编译的 var(--ux-*) / var(--color-*) 生效。 */
export function applyThemeVars(): void {
  const vars = themeCssVars()
  // #ifdef WEB
  try {
    const root = document.documentElement
    if (root != null) {
      assignVarsToStyle(root.style, vars)
      if (typeof root.setAttribute === 'function') {
        root.setAttribute('data-ux-theme', themeState.mode)
      }
    }
  } catch (e) {}
  // #endif
  try {
    const pages = getCurrentPages()
    if (pages == null) return
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i] as any
      if (page == null || typeof page.querySelector !== 'function') continue
      const el = page.querySelector('page')
      if (el != null) {
        assignVarsToStyle(el.style, vars)
      }
    }
  } catch (e) {}
}

/**
 * 更新主题。可传入部分色值（兼容 1.5.x），也可传 mode: 'light' | 'dark' 切换亮暗。
 * 切换模式时先写入该模式的默认语义 token，再套用同时传入的色值覆盖。
 */
export function setTheme(partial: UxThemeOverrides): void {
  if (partial.mode === 'light' || partial.mode === 'dark') {
    resetToMode(partial.mode)
  }
  if (partial.colorPrimary != null) {
    theme.colorPrimary = partial.colorPrimary
    themeTokens['color-primary'] = partial.colorPrimary
  }
  if (partial.colorSuccess != null) {
    theme.colorSuccess = partial.colorSuccess
    themeTokens['color-success'] = partial.colorSuccess
  }
  if (partial.colorWarning != null) {
    theme.colorWarning = partial.colorWarning
    themeTokens['color-warning'] = partial.colorWarning
  }
  if (partial.colorError != null) {
    theme.colorError = partial.colorError
    themeTokens['color-danger'] = partial.colorError
  }
  if (partial.colorInfo != null) {
    theme.colorInfo = partial.colorInfo
    themeTokens['color-info'] = partial.colorInfo
  }
  if (partial.colorText != null) {
    theme.colorText = partial.colorText
    themeTokens['color-text'] = partial.colorText
  }
  if (partial.colorTextSecondary != null) {
    theme.colorTextSecondary = partial.colorTextSecondary
    themeTokens['color-text-secondary'] = partial.colorTextSecondary
  }
  if (partial.colorTips != null) {
    theme.colorTips = partial.colorTips
    themeTokens['color-text-tertiary'] = partial.colorTips
  }
  if (partial.colorPlaceholder != null) {
    theme.colorPlaceholder = partial.colorPlaceholder
    themeTokens['color-text-placeholder'] = partial.colorPlaceholder
  }
  if (partial.colorDisabled != null) {
    theme.colorDisabled = partial.colorDisabled
    themeTokens['color-text-disabled'] = partial.colorDisabled
  }
  if (partial.colorDisabledBg != null) {
    theme.colorDisabledBg = partial.colorDisabledBg
    themeTokens['color-bg-disabled'] = partial.colorDisabledBg
  }
  if (partial.colorBg != null) {
    theme.colorBg = partial.colorBg
    themeTokens['color-bg-canvas'] = partial.colorBg
  }
  if (partial.colorBgWhite != null) {
    theme.colorBgWhite = partial.colorBgWhite
    themeTokens['color-bg-surface'] = partial.colorBgWhite
  }
  if (partial.colorBorder != null) {
    theme.colorBorder = partial.colorBorder
    themeTokens['color-border'] = partial.colorBorder
  }
  if (partial.colorOverlay != null) {
    theme.colorOverlay = partial.colorOverlay
    themeTokens['color-overlay'] = partial.colorOverlay
  }
  if (partial.colorPrimaryHover != null) themeTokens['color-primary-hover'] = partial.colorPrimaryHover
  if (partial.colorPrimaryActive != null) themeTokens['color-primary-active'] = partial.colorPrimaryActive
  if (partial.colorPrimaryLight != null) themeTokens['color-primary-light'] = partial.colorPrimaryLight
  if (partial.colorOnPrimary != null) themeTokens['color-on-primary'] = partial.colorOnPrimary
  if (partial.colorFocusRing != null) themeTokens['color-focus-ring'] = partial.colorFocusRing
  if (partial.colorSuccessLight != null) themeTokens['color-success-light'] = partial.colorSuccessLight
  if (partial.colorWarningLight != null) themeTokens['color-warning-light'] = partial.colorWarningLight
  if (partial.colorErrorLight != null) themeTokens['color-danger-light'] = partial.colorErrorLight
  if (partial.colorInfoLight != null) themeTokens['color-info-light'] = partial.colorInfoLight
  fillSemanticFromUx()
  applyThemeVars()
}

export function setThemeMode(mode: UxThemeMode): void {
  setTheme({ mode })
}

/** 切换配色预设（stripe / linear / apple / arc），保持当前亮暗模式。 */
export function setThemePreset(name: ThemePresetName): void {
  if (!THEME_PRESETS[name]) return
  themeState.preset = name
  resetToMode(themeState.mode)
  applyThemeVars()
}

export function getThemePreset(): ThemePresetName {
  return themeState.preset
}

export function getThemeMode(): UxThemeMode {
  return themeState.mode
}

export function typeColor(type: string, fallback?: string): string {
  if (type === 'primary') return theme.colorPrimary
  if (type === 'success') return theme.colorSuccess
  if (type === 'warning') return theme.colorWarning
  if (type === 'error' || type === 'danger') return theme.colorError
  if (type === 'info') return theme.colorInfo
  return fallback != null ? fallback : theme.colorText
}

/** 实心填充上的文字色。暗色品牌按钮为亮底深字（#75A0E7 + #0B1B3C）。 */
export function onFillText(type: string): string {
  if (type === 'primary') return themeTokens['color-on-primary'] || WHITE
  if (type === 'success') return themeTokens['color-on-success'] || WHITE
  if (type === 'warning') return themeTokens['color-on-warning'] || WHITE
  if (type === 'error' || type === 'danger') return themeTokens['color-on-danger'] || WHITE
  if (type === 'info') return themeTokens['color-on-info'] || WHITE
  return theme.colorText
}

/** 语义色浅底。随亮/暗模式切换。 */
export function typeLightColor(type: string): string {
  if (type === 'primary') return themeTokens['color-primary-light']
  if (type === 'success') return themeTokens['color-success-light']
  if (type === 'warning') return themeTokens['color-warning-light']
  if (type === 'error' || type === 'danger') return themeTokens['color-danger-light']
  if (type === 'info') return themeTokens['color-info-light']
  return themeTokens['color-bg-subtle']
}

export function typeBorderColor(type: string): string {
  if (type === 'primary') return themeTokens['color-primary-border']
  if (type === 'success') return themeTokens['color-success-border']
  if (type === 'warning') return themeTokens['color-warning-border']
  if (type === 'error' || type === 'danger') return themeTokens['color-danger-border']
  if (type === 'info') return themeTokens['color-info-border']
  return themeTokens['color-border']
}

export function typeTextColor(type: string): string {
  if (type === 'primary') return themeTokens['color-primary-text']
  if (type === 'success') return themeTokens['color-success-text']
  if (type === 'warning') return themeTokens['color-warning-text']
  if (type === 'error' || type === 'danger') return themeTokens['color-danger-text']
  if (type === 'info') return themeTokens['color-info-text']
  return theme.colorText
}

export function typeHoverColor(type: string): string {
  if (type === 'primary') return themeTokens['color-primary-hover']
  if (type === 'success') return themeTokens['color-success-hover']
  if (type === 'warning') return themeTokens['color-warning-hover']
  if (type === 'error' || type === 'danger') return themeTokens['color-danger-hover']
  if (type === 'info') return themeTokens['color-info-hover']
  return theme.colorText
}

/** 焦点环：2px 环 + 2px 内偏移，用双层 box-shadow 模拟。 */
export function focusRingShadow(): string {
  const canvas = themeTokens['color-bg-canvas']
  const ring = themeTokens['color-focus-ring']
  return '0 0 0 4rpx ' + canvas + ', 0 0 0 8rpx ' + ring
}

export function overlayColor(alpha?: number): string {
  if (alpha == null) return theme.colorOverlay || OVERLAY_COLOR
  return overlayRgba(alpha)
}

export const defaultOverlayAlpha = OVERLAY_ALPHA

const NAV_HOOKS = ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab', 'navigateBack']
let uxuiInited = false

function scheduleApplyThemeVars(): void {
  setTimeout(() => {
    applyThemeVars()
  }, 32)
}

/**
 * 在 App.uvue 的 onLaunch 中调用一次。
 * 用于把 CSS 变量应用到当前页，并在路由切换后重新写入。
 * 不会挂载 uni.$u，也不会自动注册组件（组件靠 easycom）。
 */
export function initUxUI(): void {
  applyThemeVars()
  if (uxuiInited) return
  uxuiInited = true
  for (let i = 0; i < NAV_HOOKS.length; i++) {
    const name = NAV_HOOKS[i]
    try {
      uni.addInterceptor(name, {
        success: () => {
          scheduleApplyThemeVars()
        },
        complete: () => {
          scheduleApplyThemeVars()
        }
      })
    } catch (e) {}
  }
}

/** 可选的 Vue 插件入口，等价于 initUxUI()。用法：installUxUI() 或 app.use 风格自行调用。 */
export function install(_app?: any): void {
  initUxUI()
}
