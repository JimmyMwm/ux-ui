export function cls(...names: any[]): string {
  const out: string[] = []
  for (let i = 0; i < names.length; i++) {
    const item = names[i]
    if (typeof item === 'string' && item !== '') {
      out.push(item)
    }
  }
  return out.join(' ')
}

export function getStatusBarHeight(): number {
  try {
    const info = uni.getWindowInfo()
    if (info != null) {
      let h = 0
      if (info.statusBarHeight != null) {
        h = info.statusBarHeight as number
      }
      // Dynamic Island / notch: use the larger of statusBarHeight and safe-area top
      if (info.safeAreaInsets != null && info.safeAreaInsets.top != null) {
        const top = info.safeAreaInsets.top as number
        if (top > h) h = top
      }
      return h
    }
  } catch (e) {}
  return 0
}

export function getSafeAreaBottom(): number {
  try {
    const info = uni.getWindowInfo()
    if (info != null && info.safeAreaInsets != null && info.safeAreaInsets.bottom != null) {
      return info.safeAreaInsets.bottom as number
    }
  } catch (e) {}
  return 0
}

export function getPropValue(model: any, prop: string): any {
  if (model == null || !prop) return undefined
  const parts = prop.split('.')
  let current: any = model
  for (let i = 0; i < parts.length; i++) {
    if (current == null) return undefined
    current = current[parts[i]]
  }
  return current
}

export function setPropValue(model: any, prop: string, value: any): void {
  if (model == null || !prop) return
  const parts = prop.split('.')
  let current: any = model
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]
    if (current[key] == null || typeof current[key] !== 'object') {
      current[key] = {}
    }
    current = current[key]
  }
  current[parts[parts.length - 1]] = value
}

export function isEmptyValue(value: any): boolean {
  if (value === undefined || value === null) return true
  if (typeof value === 'string' && value.trim() === '') return true
  if (Array.isArray(value) && value.length === 0) return true
  return false
}

export function rpxToPx(rpx: number): number {
  try {
    if (typeof uni.upx2px === 'function') return uni.upx2px(rpx)
  } catch (e) {}
  return rpx * 375 / 750
}

export { ICON_MAP, ICON_NAMES, ICON_GROUPS, ICON_FONT_FAMILY, isUxIcon, iconGlyph, iconClassName, iconTextStyle } from './icons'
