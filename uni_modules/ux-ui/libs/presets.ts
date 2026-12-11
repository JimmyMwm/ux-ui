import {
  type UxThemeMode,
  type SemanticTokenMap,
  type PaletteScale,
  lightSemantic,
  darkSemantic,
  paletteBrand,
  paletteSuccess,
  paletteWarning,
  paletteDanger,
  paletteInfo
} from './tokens'

/** 预设主题名。 */
export type ThemePresetName = 'stripe' | 'linear' | 'apple' | 'arc'

/** 暗色层次：画布 → 卡片 → 浮层 → 描边。 */
export interface PresetDark {
  canvas: string
  surface: string
  subtle: string
  muted: string
  border: string
  borderStrong: string
  borderLight: string
  text: string
  secondary: string
  mutedText: string
  placeholder: string
  disabled: string
}

export interface ThemePreset {
  name: ThemePresetName
  label: string
  desc: string
  /** 预设代表色，用于选择器的色点。 */
  swatch: string
  brand: PaletteScale
  neutral: PaletteScale
  dark: PresetDark
}

function clamp(n: number): number {
  return n < 0 ? 0 : n > 255 ? 255 : Math.round(n)
}

function parseHex(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16)
  ]
}

function toHex(r: number, g: number, b: number): string {
  const v = (n: number) => clamp(n).toString(16).padStart(2, '0')
  return ('#' + v(r) + v(g) + v(b)).toUpperCase()
}

/** 线性混合：t=0 返回 a，t=1 返回 b。 */
function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = parseHex(a)
  const [r2, g2, b2] = parseHex(b)
  return toHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t)
}

/** 由 600 阶基准色推导完整 12 阶。 */
function scaleFrom(base: string): PaletteScale {
  return {
    '25': mix(base, '#FFFFFF', 0.97),
    '50': mix(base, '#FFFFFF', 0.94),
    '100': mix(base, '#FFFFFF', 0.87),
    '200': mix(base, '#FFFFFF', 0.74),
    '300': mix(base, '#FFFFFF', 0.56),
    '400': mix(base, '#FFFFFF', 0.36),
    '500': mix(base, '#FFFFFF', 0.14),
    '600': base,
    '700': mix(base, '#000000', 0.16),
    '800': mix(base, '#000000', 0.30),
    '900': mix(base, '#000000', 0.45),
    '950': mix(base, '#000000', 0.62)
  }
}

/** Stripe 冷调中性色（默认）。 */
const neutralStripe: PaletteScale = {
  '25': '#FBFCFE', '50': '#F6F9FC', '100': '#EEF2F7', '200': '#E3E8EE',
  '300': '#CBD4E0', '400': '#9AA6B5', '500': '#66717F', '600': '#505C6B',
  '700': '#3A4552', '800': '#232A33', '900': '#131820', '950': '#08090A'
}

/** Linear 中性近黑。 */
const neutralLinear: PaletteScale = {
  '25': '#FAFAFA', '50': '#F5F5F6', '100': '#EBEBED', '200': '#E0E0E3',
  '300': '#C8C8CD', '400': '#9B9BA3', '500': '#6E6E78', '600': '#52525B',
  '700': '#3B3B43', '800': '#26262C', '900': '#17171A', '950': '#08090A'
}

/** Apple 中性灰。 */
const neutralApple: PaletteScale = {
  '25': '#FBFBFD', '50': '#F5F5F7', '100': '#EBEBEF', '200': '#E3E3E8',
  '300': '#C9C9CF', '400': '#9A9AA1', '500': '#6E6E75', '600': '#52525A',
  '700': '#3C3C42', '800': '#26262A', '900': '#1D1D1F', '950': '#000000'
}

/** Arc 柔紫灰。 */
const neutralArc: PaletteScale = {
  '25': '#FBFAFF', '50': '#F7F5FF', '100': '#EFEBFF', '200': '#E0D9FA',
  '300': '#C8BDF2', '400': '#9E92D0', '500': '#756AA3', '600': '#5B5185',
  '700': '#453D66', '800': '#2E2847', '900': '#1B1B2F', '950': '#0E0E16'
}

export const THEME_PRESETS: Record<ThemePresetName, ThemePreset> = {
  stripe: {
    name: 'stripe',
    label: '专业蓝',
    desc: 'Stripe 冷调中性色，最稳重',
    swatch: '#2A63D4',
    brand: paletteBrand,
    neutral: neutralStripe,
    dark: {
      canvas: '#08090A', surface: '#141517', subtle: '#1A1C1F', muted: '#232528',
      border: '#262728', borderStrong: '#35373B', borderLight: '#1F2124',
      text: '#F2F3F5', secondary: '#B7BCC4', mutedText: '#8A9098',
      placeholder: '#757B84', disabled: '#4A4F57'
    }
  },
  linear: {
    name: 'linear',
    label: '精密暗黑',
    desc: 'Linear 靛蓝 + 中性黑，工程师审美',
    swatch: '#5E6AD2',
    brand: scaleFrom('#5E6AD2'),
    neutral: neutralLinear,
    dark: {
      canvas: '#08090A', surface: '#141517', subtle: '#1A1C1F', muted: '#232528',
      border: '#262728', borderStrong: '#35373B', borderLight: '#1F2124',
      text: '#F2F3F5', secondary: '#B7BCC4', mutedText: '#8A9098',
      placeholder: '#757B84', disabled: '#4A4F57'
    }
  },
  apple: {
    name: 'apple',
    label: '中性留白',
    desc: 'Apple 式大留白，最通用',
    swatch: '#0071E3',
    brand: scaleFrom('#0071E3'),
    neutral: neutralApple,
    dark: {
      canvas: '#000000', surface: '#1C1C1E', subtle: '#242426', muted: '#2C2C2E',
      border: '#38383A', borderStrong: '#48484A', borderLight: '#2C2C2E',
      text: '#F5F5F7', secondary: '#C7C7CC', mutedText: '#98989D',
      placeholder: '#8E8E93', disabled: '#545458'
    }
  },
  arc: {
    name: 'arc',
    label: '情绪柔紫',
    desc: 'Arc 柔紫边界，气质最年轻',
    swatch: '#4C5BFF',
    brand: scaleFrom('#4C5BFF'),
    neutral: neutralArc,
    dark: {
      canvas: '#0E0E16', surface: '#17171F', subtle: '#1E1E28', muted: '#262632',
      border: '#2A2A38', borderStrong: '#3A3A4C', borderLight: '#22222E',
      text: '#EDEAF7', secondary: '#B8B2CC', mutedText: '#8A84A0',
      placeholder: '#7A7490', disabled: '#4A4560'
    }
  }
}

/** 预设列表，便于文档与选择器遍历。 */
export const THEME_PRESET_LIST: ThemePreset[] = [
  THEME_PRESETS.stripe,
  THEME_PRESETS.linear,
  THEME_PRESETS.apple,
  THEME_PRESETS.arc
]

/**
 * 生成指定预设 + 亮暗模式的语义 token。
 * 以现有语义表为基底，仅覆盖品牌与中性相关键，保证键集合完整。
 */
export function buildPresetSemantic(preset: ThemePreset, mode: UxThemeMode): SemanticTokenMap {
  const base = mode === 'dark' ? darkSemantic : lightSemantic
  const out: SemanticTokenMap = {}
  const baseKeys = Object.keys(base)
  for (let i = 0; i < baseKeys.length; i++) out[baseKeys[i]] = base[baseKeys[i]]

  const n = preset.neutral
  const b = preset.brand

  if (mode === 'dark') {
    const d = preset.dark
    out['color-bg-canvas'] = d.canvas
    out['color-bg-surface'] = d.surface
    out['color-bg-subtle'] = d.subtle
    out['color-bg-muted'] = d.muted
    out['color-bg-disabled'] = d.muted
    out['color-text'] = d.text
    out['color-text-primary'] = d.text
    out['color-text-secondary'] = d.secondary
    out['color-text-muted'] = d.mutedText
    out['color-text-tertiary'] = d.mutedText
    out['color-text-placeholder'] = d.placeholder
    out['color-text-disabled'] = d.disabled
    out['color-border'] = d.border
    out['color-border-strong'] = d.borderStrong
    out['color-border-light'] = d.borderLight
    out['color-primary'] = b['400']
    out['color-primary-hover'] = b['300']
    out['color-primary-active'] = b['500']
    out['color-primary-subtle'] = b['900']
    out['color-primary-subtle-border'] = b['800']
    out['color-primary-subtle-text'] = b['300']
    out['color-primary-light'] = b['900']
    out['color-primary-border'] = b['800']
    out['color-primary-text'] = b['300']
    out['color-on-primary'] = b['950']
    out['color-focus-ring'] = b['500']
  } else {
    out['color-bg-subtle'] = n['50']
    out['color-bg-muted'] = n['100']
    out['color-bg-disabled'] = n['100']
    out['color-text'] = n['900']
    out['color-text-primary'] = n['900']
    out['color-text-secondary'] = n['600']
    out['color-text-muted'] = n['500']
    out['color-text-tertiary'] = n['500']
    out['color-text-placeholder'] = n['400']
    out['color-text-disabled'] = n['300']
    out['color-border'] = n['200']
    out['color-border-strong'] = n['300']
    out['color-border-light'] = n['100']
    out['color-primary'] = b['600']
    out['color-primary-hover'] = b['700']
    out['color-primary-active'] = b['800']
    out['color-primary-subtle'] = b['50']
    out['color-primary-subtle-border'] = b['200']
    out['color-primary-subtle-text'] = b['700']
    out['color-primary-light'] = b['50']
    out['color-primary-border'] = b['200']
    out['color-primary-text'] = b['700']
    out['color-focus-ring'] = b['500']
  }
  return out
}

/** 语义色阶对外复用，供预设外的场景使用。 */
export { paletteSuccess, paletteWarning, paletteDanger, paletteInfo }
