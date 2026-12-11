import { theme } from './theme'

export type ChartType = 'line' | 'bar' | 'pie' | 'ring' | 'rose' | 'nest' | 'nested-ring' | 'progress' | 'area' | 'column' | 'mix' | 'hbar' | 'group' | 'stack' | 'percent' | 'stack-percent' | 'group-hbar' | 'stack-hbar' | 'percent-hbar' | 'gauge' | 'gauge-half' | 'radar' | 'radar-area'

export type ChartSeries = {
  name?: string
  type?: 'bar' | 'line' | 'area'
  data?: Array<number | ChartPieItem>
  color?: string
}

export type ChartPieItem = {
  name?: string
  value?: number
  max?: number
  color?: string
}

export type ChartAxis = {
  name?: string
  min?: number
  max?: number
  format?: string
  unit?: string
}

export type ChartDataZoom = {
  show?: boolean
  start?: number
  windowSize?: number
  end?: number
}

export type ChartGaugeOption = {
  value?: number
  max?: number
  label?: string
  shape?: string
  color?: string
  startColor?: string
  endColor?: string
  midColor?: string
  colors?: string[]
  trackColor?: string
  lineWidth?: number
  pointer?: boolean
  tick?: boolean
  round?: boolean
  labelColor?: string
  valueColor?: string
}

export type ChartZoomState = {
  enabled: boolean
  start: number
  windowSize: number
  fullCount: number
}

export type ChartHitBand = {
  index: number
  x: number
  y: number
  w: number
  h: number
}

export type ChartZoomBar = {
  x: number
  y: number
  w: number
  h: number
  thumbX: number
  thumbW: number
}

export type ChartHitMap = {
  plot: { x: number, y: number, w: number, h: number }
  zoomBar: ChartZoomBar | null
  bands: ChartHitBand[]
  horizontal: boolean
  canZoom: boolean
  fullCount: number
  start: number
  windowSize: number
}

export type ChartTooltipItem = {
  name: string
  value: string
  color: string
}

type PieLabelLayout = { side: number, mid: number, x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, text: string, color: string }

export type ChartPalette = {
  bg: string
  text: string
  subText: string
  axis: string
  grid: string
  title: string
  pointFill: string
  value: string
  track: string
}

export const DEFAULT_CHART_COLORS = ['#2A63D4', '#0E7A47', '#B45B00', '#C9353A', '#1E9A5B', '#EAA42B', '#505C6B', '#477FDD', '#D64A46', '#0B6139']

export const DARK_CHART_COLORS = ['#75A0E7', '#4CB87A', '#EAA42B', '#E4716B', '#86D3A4', '#A6C2F1', '#9AA6B5', '#F5C467', '#F2A19C', '#CBD4E0']

export function rpxToPx(rpx: number): number {
  try {
    if (typeof uni.upx2px === 'function') return uni.upx2px(rpx)
  } catch (e) {}
  return rpx * 375 / 750
}

export function getDpr(): number {
  try {
    const info = uni.getDeviceInfo()
    const dpr = info != null ? (info as any).devicePixelRatio : 1
    if (typeof dpr === 'number' && dpr > 0) return dpr
  } catch (e) {}
  return 1
}

export function normalizeType(type: string): string {
  const t = type || 'line'
  if (t === 'column') return 'bar'
  if (t === 'nested-ring') return 'nest'
  if (t === 'stack-percent') return 'percent'
  if (t === 'group-bar') return 'group'
  if (t === 'radar_area' || t === 'radarArea') return 'radar-area'
  if (t === 'half-gauge' || t === 'gauge_half' || t === 'semicircle') return 'gauge-half'
  return t
}

export function resolveChartKind(type: string, stackMode?: string): string {
  const t = normalizeType(type)
  const mode = stackMode != null ? String(stackMode) : ''
  if (t === 'bar') {
    if (mode === 'stack') return 'stack'
    if (mode === 'percent' || mode === 'stack-percent') return 'percent'
    if (mode === 'group') return 'group'
  }
  if (t === 'hbar') {
    if (mode === 'stack') return 'stack-hbar'
    if (mode === 'percent' || mode === 'stack-percent') return 'percent-hbar'
    if (mode === 'group') return 'group-hbar'
  }
  return t
}

export function isTooltipFamily(type: string): boolean {
  const t = normalizeType(type)
  return t === 'group' || t === 'stack' || t === 'percent' || t === 'group-hbar' || t === 'stack-hbar' || t === 'percent-hbar'
}

export function isZoomableType(type: string): boolean {
  const t = normalizeType(type)
  return t === 'line' || t === 'area' || t === 'bar' || t === 'column' || t === 'group' || t === 'stack' || t === 'percent' || t === 'mix' || t === 'hbar' || t === 'group-hbar' || t === 'stack-hbar' || t === 'percent-hbar'
}

export function getChartPalette(themeName: string): ChartPalette {
  if (themeName === 'dark') {
    return {
      bg: '#1a1a1a',
      text: '#f2f2f2',
      subText: '#c8c8c8',
      axis: '#a8a8a8',
      grid: 'rgba(255,255,255,0.08)',
      title: '#ffffff',
      pointFill: '#1a1a1a',
      value: '#ffffff',
      track: '#2b2b2b'
    }
  }
  return {
    bg: theme.colorBgWhite,
    text: theme.colorText,
    subText: theme.colorTips,
    axis: theme.colorTips,
    grid: '#f0f1f5',
    title: theme.colorText,
    pointFill: theme.colorBgWhite,
    value: theme.colorText,
    track: '#ebebeb'
  }
}

function toNumber(value: any): number {
  const n = Number(value)
  return isNaN(n) ? 0 : n
}

function colorOf(colors: string[] | undefined, index: number, fallback?: string): string {
  if (fallback) return fallback
  const list = colors != null && colors.length > 0 ? colors : DEFAULT_CHART_COLORS
  return list[index % list.length]
}

function isPieFamily(type: string): boolean {
  return type === 'pie' || type === 'ring' || type === 'rose' || type === 'nest' || type === 'progress'
}

function parsePieItems(items: any[], colors?: string[]): ChartPieItem[] {
  const pie: ChartPieItem[] = []
  if (!Array.isArray(items)) return pie
  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    if (item != null && typeof item === 'object' && !Array.isArray(item)) {
      pie.push({
        name: String(item.name != null ? item.name : ('项' + (i + 1))),
        value: toNumber(item.value != null ? item.value : item.data),
        max: item.max != null ? toNumber(item.max) : undefined,
        color: colorOf(colors, i, item.color)
      })
    } else {
      pie.push({
        name: '项' + (i + 1),
        value: toNumber(item),
        color: colorOf(colors, i)
      })
    }
  }
  return pie
}

export type NormSeries = {
  name: string
  data: number[]
  color: string
  kind: 'bar' | 'line' | 'area'
}

export type NormChart = {
  categories: string[]
  series: NormSeries[]
  pie: ChartPieItem[]
  rings: { name: string, items: ChartPieItem[] }[]
}

export function normalizeSeries(type: string, data: any, series: any, categories: any, colors?: string[]): NormChart {
  const t = normalizeType(type)
  const cats: string[] = Array.isArray(categories) ? categories.map((c: any) => String(c)) : []
  const list: any[] = Array.isArray(series) && series.length > 0 ? series : []
  const empty: NormChart = { categories: cats, series: [], pie: [], rings: [] }

  if (t === 'nest') {
    const rings: { name: string, items: ChartPieItem[] }[] = []
    const source = list.length > 0 ? list : (Array.isArray(data) ? data : [])
    if (source.length > 0 && source[0] != null && typeof source[0] === 'object' && Array.isArray(source[0].data)) {
      for (let i = 0; i < source.length; i++) {
        rings.push({
          name: String(source[i].name != null ? source[i].name : ('环' + (i + 1))),
          items: parsePieItems(source[i].data, colors)
        })
      }
    } else if (source.length > 0 && Array.isArray(source[0])) {
      for (let i = 0; i < source.length; i++) {
        rings.push({ name: '环' + (i + 1), items: parsePieItems(source[i], colors) })
      }
    } else {
      rings.push({ name: '数据', items: parsePieItems(Array.isArray(data) && data.length ? data : source, colors) })
    }
    return { categories: cats, series: [], pie: rings.length > 0 ? rings[rings.length - 1].items : [], rings }
  }

  if (t === 'gauge' || t === 'gauge-half' || isPieFamily(t)) {
    const items = Array.isArray(data) && data.length > 0 ? data : list
    const pie = parsePieItems(items, colors)
    return { categories: cats, series: [], pie, rings: pie.length ? [{ name: '数据', items: pie }] : [] }
  }

  const out: NormSeries[] = []
  const raw = list.length > 0 ? list : (Array.isArray(data) ? data : [])
  const looksLikeSeries = raw.length > 0 && raw[0] != null && typeof raw[0] === 'object' && (Array.isArray(raw[0].data) || raw[0].name != null)
  if (looksLikeSeries) {
    for (let i = 0; i < raw.length; i++) {
      const s = raw[i]
      const kind = s.type === 'line' || s.type === 'area' || s.type === 'bar' ? s.type : (t === 'area' ? 'area' : (t === 'line' || t === 'mix' ? (t === 'mix' ? 'bar' : 'line') : 'bar'))
      const arr = Array.isArray(s.data) ? s.data.map((n: any) => toNumber(typeof n === 'object' && n != null ? (n.value != null ? n.value : n) : n)) : []
      out.push({
        name: String(s.name != null ? s.name : ('系列' + (i + 1))),
        data: arr,
        color: colorOf(colors, i, s.color),
        kind
      })
    }
  } else if (raw.length > 0) {
    out.push({
      name: '数据',
      data: raw.map((n: any) => toNumber(n)),
      color: colorOf(colors, 0),
      kind: t === 'area' ? 'area' : (t === 'line' ? 'line' : 'bar')
    })
  }
  return { categories: cats, series: out, pie: [], rings: [] }
}

function axisName(axis: any): string {
  if (axis == null || axis === '') return ''
  if (typeof axis === 'string') return axis
  return axis.name != null ? String(axis.name) : ''
}

function axisMax(axis: any, autoMax: number): number {
  if (axis != null && typeof axis === 'object' && axis.max != null && !isNaN(Number(axis.max))) {
    return Number(axis.max)
  }
  return autoMax
}

function maxValue(series: { data: number[] }[]): number {
  let max = 0
  for (let i = 0; i < series.length; i++) {
    for (let j = 0; j < series[i].data.length; j++) {
      if (series[i].data[j] > max) max = series[i].data[j]
    }
  }
  if (max <= 0) return 1
  const pow = Math.pow(10, Math.max(0, String(Math.floor(max)).length - 1))
  return Math.ceil(max / pow) * pow
}

function fillPath(ctx: any, color: any) {
  ctx.fillStyle = color
  if (typeof ctx.fill === 'function') ctx.fill()
}

function strokePath(ctx: any, color: string, width: number) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  if (typeof ctx.stroke === 'function') ctx.stroke()
}

function textWidth(ctx: any, text: string, fallback: number): number {
  try {
    if (typeof ctx.measureText === 'function') {
      const m = ctx.measureText(text)
      if (m != null && m.width != null) return m.width
    }
  } catch (e) {}
  return fallback
}

function parseHex(color: string): { r: number, g: number, b: number } | null {
  if (color == null) return null
  const c = String(color).trim()
  if (c.charAt(0) === '#' && (c.length === 7 || c.length === 4)) {
    let h = c.slice(1)
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2)
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) }
  }
  const m = c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/)
  if (m) return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]) }
  return null
}

function withAlpha(color: string, a: number): string {
  const rgb = parseHex(color)
  if (rgb == null) return color
  return 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', ' + a + ')'
}

function mixRgb(color: string, toward: number, ratio: number): string {
  const rgb = parseHex(color)
  if (rgb == null) return color
  const r = Math.round(rgb.r + (toward - rgb.r) * ratio)
  const g = Math.round(rgb.g + (toward - rgb.g) * ratio)
  const b = Math.round(rgb.b + (toward - rgb.b) * ratio)
  return 'rgb(' + r + ', ' + g + ', ' + b + ')'
}

function gradient(ctx: any, x0: number, y0: number, x1: number, y1: number, from: string, to: string): any {
  try {
    if (typeof ctx.createLinearGradient === 'function') {
      const g = ctx.createLinearGradient(x0, y0, x1, y1)
      if (g != null && typeof g.addColorStop === 'function') {
        g.addColorStop(0, from)
        g.addColorStop(1, to)
        return g
      }
    }
  } catch (e) {}
  return to
}

function roundRect(ctx: any, x: number, y: number, w: number, h: number, r: number, topOnly?: boolean) {
  if (w <= 0 || h <= 0) return
  const radius = Math.max(0, Math.min(r, w / 2, h / 2))
  ctx.beginPath()
  if (radius <= 0) {
    ctx.moveTo(x, y)
    ctx.lineTo(x + w, y)
    ctx.lineTo(x + w, y + h)
    ctx.lineTo(x, y + h)
    ctx.closePath()
    return
  }
  if (topOnly) {
    ctx.moveTo(x, y + h)
    ctx.lineTo(x, y + radius)
    ctx.arc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false)
    ctx.lineTo(x + w - radius, y)
    ctx.arc(x + w - radius, y + radius, radius, -Math.PI / 2, 0, false)
    ctx.lineTo(x + w, y + h)
    ctx.closePath()
    return
  }
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.arc(x + w - radius, y + radius, radius, -Math.PI / 2, 0, false)
  ctx.lineTo(x + w, y + h - radius)
  ctx.arc(x + w - radius, y + h - radius, radius, 0, Math.PI / 2, false)
  ctx.lineTo(x + radius, y + h)
  ctx.arc(x + radius, y + h - radius, radius, Math.PI / 2, Math.PI, false)
  ctx.lineTo(x, y + radius)
  ctx.arc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false)
  ctx.closePath()
}

function percentText(value: number, total: number): string {
  if (total <= 0) return '0%'
  return (value / total * 100).toFixed(1) + '%'
}

export type DrawChartOptions = {
  type: string
  width: number
  height: number
  categories: string[]
  series: NormSeries[]
  pie: ChartPieItem[]
  rings: { name: string, items: ChartPieItem[] }[]
  showLegend: boolean
  showValue: boolean
  colors?: string[]
  title?: string
  theme?: string
  xAxis?: string | ChartAxis
  yAxis?: string | ChartAxis
  stackMode?: string
  dataZoom?: boolean | ChartDataZoom
  enableScroll?: boolean
  zoomStart?: number
  zoomWindow?: number
  labelRotate?: number
  showTooltip?: boolean
  tooltipIndex?: number
  gauge?: ChartGaugeOption
  area?: boolean
  progress?: number
}

export function emptyHitMap(width: number, height: number): ChartHitMap {
  return {
    plot: { x: 0, y: 0, w: width, h: height },
    zoomBar: null,
    bands: [],
    horizontal: false,
    canZoom: false,
    fullCount: 0,
    start: 0,
    windowSize: 0
  }
}

export function resolveZoom(opts: DrawChartOptions, fullCount: number): ChartZoomState {
  const count = fullCount > 0 ? fullCount : 1
  const z = opts.dataZoom
  const obj = z != null && typeof z === 'object'
  let windowSize = opts.zoomWindow != null && opts.zoomWindow > 0 ? opts.zoomWindow : 0
  let start = opts.zoomStart != null ? opts.zoomStart : 0
  if (obj) {
    const zo = z as ChartDataZoom
    if (windowSize <= 0 && zo.windowSize != null && zo.windowSize > 0) windowSize = zo.windowSize
    if ((opts.zoomStart == null) && zo.start != null) start = zo.start
    if (windowSize <= 0 && zo.end != null && zo.start != null) windowSize = Number(zo.end) - Number(zo.start)
  }
  const flagOn = z === true || (obj && (z as ChartDataZoom).show !== false && (z as ChartDataZoom).show === true)
  const enable = opts.enableScroll === true || flagOn || (obj && ((z as ChartDataZoom).windowSize != null || (z as ChartDataZoom).start != null || (z as ChartDataZoom).end != null)) || (opts.zoomWindow != null && opts.zoomWindow > 0)
  if (!enable || count <= 2) {
    return { enabled: false, start: 0, windowSize: count, fullCount: count }
  }
  if (windowSize <= 0) windowSize = Math.min(18, count)
  windowSize = Math.max(2, Math.min(count, windowSize))
  const enabled = count > windowSize
  if (!enabled) return { enabled: false, start: 0, windowSize: count, fullCount: count }
  start = Math.max(0, Math.min(count - windowSize, start))
  return { enabled: true, start, windowSize, fullCount: count }
}

export function clampZoom(start: number, windowSize: number, fullCount: number): ChartZoomState {
  const count = fullCount > 0 ? fullCount : 1
  const size = Math.max(2, Math.min(count, windowSize))
  const enabled = count > size
  const s = Math.max(0, Math.min(count - size, start))
  return { enabled, start: s, windowSize: size, fullCount: count }
}

export function pickTouch(e: any): { x: number, y: number, count: number } | null {
  if (e == null) return null
  const changed = e.changedTouches
  const touches = (changed != null && changed.length > 0) ? changed : e.touches
  if (touches != null && touches.length > 0) {
    const t = touches[0]
    const x = t.clientX != null ? t.clientX : (t.x != null ? t.x : 0)
    const y = t.clientY != null ? t.clientY : (t.y != null ? t.y : 0)
    return { x, y, count: touches.length }
  }
  if (e.clientX != null || e.x != null) {
    return { x: e.clientX != null ? e.clientX : e.x, y: e.clientY != null ? e.clientY : e.y, count: 1 }
  }
  return null
}

export function touchDistance(e: any): number {
  if (e == null || e.touches == null || e.touches.length < 2) return 0
  const a = e.touches[0]
  const b = e.touches[1]
  const ax = a.clientX != null ? a.clientX : 0
  const ay = a.clientY != null ? a.clientY : 0
  const bx = b.clientX != null ? b.clientX : 0
  const by = b.clientY != null ? b.clientY : 0
  const dx = ax - bx
  const dy = ay - by
  return Math.sqrt(dx * dx + dy * dy)
}

export function rectOfElement(el: any): { left: number, top: number, width: number, height: number } | null {
  if (el == null) return null
  try {
    if (typeof el.getBoundingClientRect === 'function') {
      const r = el.getBoundingClientRect()
      if (r != null) {
        const left = r.left != null ? r.left : (r.x != null ? r.x : 0)
        const top = r.top != null ? r.top : (r.y != null ? r.y : 0)
        return { left, top, width: r.width != null ? r.width : 0, height: r.height != null ? r.height : 0 }
      }
    }
  } catch (err) {}
  return null
}

export function toLocalPoint(clientX: number, clientY: number, el: any, cached: { left: number, top: number } | null): { x: number, y: number } | null {
  const r = rectOfElement(el)
  const box = r != null ? r : cached
  if (box == null) return null
  return { x: clientX - box.left, y: clientY - box.top }
}

export function hitTestChart(map: ChartHitMap | null, x: number, y: number): { kind: string, index: number } {
  if (map == null) return { kind: 'none', index: -1 }
  const z = map.zoomBar
  if (z != null && x >= z.x - 2 && x <= z.x + z.w + 2 && y >= z.y - 8 && y <= z.y + z.h + 8) {
    return { kind: 'zoom', index: -1 }
  }
  const p = map.plot
  if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
    const win = map.windowSize > 0 ? map.windowSize : 1
    let idx = 0
    if (map.horizontal) idx = Math.floor((y - p.y) / p.h * win + map.start)
    else idx = Math.floor((x - p.x) / p.w * win + map.start)
    if (idx < 0) idx = 0
    if (idx > map.fullCount - 1) idx = map.fullCount - 1
    return { kind: 'plot', index: idx }
  }
  return { kind: 'none', index: -1 }
}

export function drawChart(ctx: any, opts: DrawChartOptions): ChartHitMap {
  const width = opts.width
  const height = opts.height
  const hit = emptyHitMap(width, height)
  if (ctx == null || width <= 0 || height <= 0) return hit
  const pal = getChartPalette(opts.theme || 'light')
  if (typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = pal.bg
  if (typeof ctx.fillRect === 'function') ctx.fillRect(0, 0, width, height)

  const t = resolveChartKind(opts.type, opts.stackMode)
  const titleH = opts.title ? 26 : 0
  if (opts.title) {
    ctx.fillStyle = pal.title
    ctx.font = 'bold 14px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    if (typeof ctx.fillText === 'function') ctx.fillText(opts.title, width / 2, 8)
  }

  let map = hit
  if (t === 'pie' || t === 'ring' || t === 'rose') {
    drawPolar(ctx, opts, pal, t, titleH)
  } else if (t === 'nest') {
    drawNest(ctx, opts, pal, titleH)
  } else if (t === 'progress') {
    drawProgress(ctx, opts, pal, titleH)
  } else if (t === 'gauge' || t === 'gauge-half') {
    map = drawScoreGauge(ctx, opts, pal, titleH)
  } else if (t === 'radar' || t === 'radar-area') {
    map = drawRadar(ctx, opts, pal, titleH, t === 'radar-area' || opts.area === true)
  } else if (t === 'hbar' || t === 'group-hbar' || t === 'stack-hbar' || t === 'percent-hbar') {
    const mode = t === 'stack-hbar' ? 'stack' : (t === 'percent-hbar' ? 'percent' : 'group')
    map = drawHBarFamily(ctx, opts, pal, titleH, mode)
  } else if (t === 'mix') {
    map = drawMix(ctx, opts, pal, titleH)
  } else if (t === 'bar' || t === 'group' || t === 'stack' || t === 'percent') {
    const mode = t === 'stack' ? 'stack' : (t === 'percent' ? 'percent' : 'group')
    map = drawVBarFamily(ctx, opts, pal, titleH, mode)
  } else {
    map = drawLine(ctx, opts, pal, titleH, t === 'area' || opts.area === true)
  }

  if (opts.showTooltip && opts.tooltipIndex != null && opts.tooltipIndex >= 0) {
    drawTooltipAt(ctx, opts, pal, map, opts.tooltipIndex)
  }
  if (typeof ctx.draw === 'function') ctx.draw()
  return map
}

function axisUnit(axis: any): string {
  if (axis != null && typeof axis === 'object' && axis.unit != null) return String(axis.unit)
  return ''
}

function tickCount(max: number): number {
  if (!(max > 0)) return 4
  const rough = max / 5
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(rough, 1e-6))))
  const err = rough / pow
  let nice = 1
  if (err > 5) nice = 10
  else if (err > 2) nice = 5
  else if (err > 1) nice = 2
  const step = nice * pow
  const n = Math.round(max / step)
  if (n >= 3 && n <= 6 && Math.abs(n * step - max) < max * 0.02) return n
  return 4
}

function formatTick(val: number, max: number, axis: any, percent: boolean): string {
  if (percent) return String(Math.round(val)) + '%'
  const fmt = axis != null && typeof axis === 'object' && axis.format != null ? String(axis.format) : ''
  if (fmt === 'percent') return String(Math.round(val)) + '%'
  if (fmt === 'compact' || (fmt !== 'plain' && max >= 1000)) {
    return (val / 1000).toFixed(1) + 'k'
  }
  const unit = axisUnit(axis)
  return String(Math.round(val)) + unit
}

function visibleRange(zoom: ChartZoomState): { from: number, to: number } {
  const from = Math.max(0, Math.floor(zoom.start))
  const to = Math.min(zoom.fullCount - 1, Math.ceil(zoom.start + zoom.windowSize) - 1)
  return { from, to }
}

function bandOf(plot: { x: number, y: number, w: number, h: number }, i: number, zoom: ChartZoomState, horizontal: boolean): ChartHitBand {
  if (horizontal) {
    const h = plot.h / zoom.windowSize
    const y = plot.y + (i - zoom.start) * h
    return { index: i, x: plot.x, y, w: plot.w, h }
  }
  const w = plot.w / zoom.windowSize
  const x = plot.x + (i - zoom.start) * w
  return { index: i, x, y: plot.y, w, h: plot.h }
}

function pointX(plot: { x: number, y: number, w: number, h: number }, i: number, zoom: ChartZoomState): number {
  return plot.x + plot.w * (i - zoom.start + 0.5) / zoom.windowSize
}

function layoutZoomBar(opts: DrawChartOptions, plot: { x: number, y: number, w: number, h: number }, zoom: ChartZoomState): ChartZoomBar | null {
  if (!zoom.enabled) return null
  const h = 8
  const y = opts.height - 12
  const x = plot.x
  const w = plot.w
  const range = Math.max(0.0001, zoom.fullCount - zoom.windowSize)
  const thumbW = Math.max(18, w * zoom.windowSize / zoom.fullCount)
  const thumbX = x + (w - thumbW) * (zoom.start / range)
  return { x, y, w, h, thumbX, thumbW }
}

function drawZoomBar(ctx: any, bar: ChartZoomBar, pal: ChartPalette) {
  roundRect(ctx, bar.x, bar.y, bar.w, bar.h, 4)
  fillPath(ctx, pal.track)
  roundRect(ctx, bar.thumbX, bar.y, bar.thumbW, bar.h, 4)
  fillPath(ctx, withAlpha('#ffffff', 0.28))
}

function clipRect(ctx: any, x: number, y: number, w: number, h: number): boolean {
  if (typeof ctx.save !== 'function' || typeof ctx.clip !== 'function') return false
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  return true
}

function chartProgress(opts: DrawChartOptions): number {
  const p = opts.progress
  if (p == null) return 1
  if (p <= 0) return 0
  if (p >= 1) return 1
  return p
}

function staggerAt(progress: number, index: number, count: number, window: number): number {
  if (progress >= 1) return 1
  if (progress <= 0) return 0
  const n = count > 0 ? count : 1
  const span = window > 0 ? window : 0.55
  const start = n <= 1 ? 0 : (index / n) * (1 - span)
  const t = (progress - start) / span
  if (t <= 0) return 0
  if (t >= 1) return 1
  return t
}

type AnimPoint = { x: number, y: number }

function walkPath(pts: AnimPoint[], progress: number): AnimPoint[] {
  const n = pts.length
  if (n === 0) return []
  if (progress >= 1) return pts
  if (progress <= 0) return []
  if (n === 1) return [pts[0]]
  let total = 0
  for (let i = 1; i < n; i++) {
    const dx = pts[i].x - pts[i - 1].x
    const dy = pts[i].y - pts[i - 1].y
    total += Math.sqrt(dx * dx + dy * dy)
  }
  if (total <= 0) return [pts[0]]
  let remain = total * progress
  const out: AnimPoint[] = [pts[0]]
  for (let i = 1; i < n; i++) {
    const dx = pts[i].x - pts[i - 1].x
    const dy = pts[i].y - pts[i - 1].y
    const seg = Math.sqrt(dx * dx + dy * dy)
    if (remain >= seg) {
      out.push(pts[i])
      remain -= seg
    } else {
      const t = seg > 0 ? remain / seg : 1
      out.push({ x: pts[i - 1].x + dx * t, y: pts[i - 1].y + dy * t })
      break
    }
  }
  return out
}

function pathReachedIndex(full: AnimPoint[], partial: AnimPoint[]): number {
  if (partial.length === 0) return -1
  if (partial.length >= full.length) return full.length - 1
  return partial.length - 2
}

function clipSweep(ctx: any, cx: number, cy: number, radius: number, start: number, progress: number): boolean {
  if (progress >= 1) return false
  if (typeof ctx.save !== 'function' || typeof ctx.clip !== 'function') return false
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  if (progress <= 0) {
    ctx.closePath()
  } else {
    ctx.arc(cx, cy, Math.max(1, radius), start, start + Math.PI * 2 * progress, false)
    ctx.closePath()
  }
  ctx.clip()
  return true
}


function stackTotalAt(series: NormSeries[], i: number): number {
  let s = 0
  for (let k = 0; k < series.length; k++) {
    const v = series[k].data[i] != null ? series[k].data[i] : 0
    s += v > 0 ? v : 0
  }
  return s
}

function stackMax(series: NormSeries[], count: number): number {
  let max = 0
  for (let i = 0; i < count; i++) {
    const t = stackTotalAt(series, i)
    if (t > max) max = t
  }
  if (max <= 0) return 1
  const pow = Math.pow(10, Math.max(0, String(Math.floor(max)).length - 1))
  return Math.ceil(max / pow) * pow
}

function drawLegend(ctx: any, items: { name: string, color: string }[], width: number, startY: number, pal: ChartPalette): number {
  if (items.length === 0) return startY
  const padX = 12
  let x = padX
  let y = startY + 12
  const rowH = 20
  ctx.font = '12px sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < items.length; i++) {
    const name = items[i].name
    const tw = textWidth(ctx, name, 24)
    const need = 12 + 6 + tw + 14
    if (x + need > width - padX && x > padX) {
      x = padX
      y += rowH
    }
    ctx.beginPath()
    ctx.arc(x + 5, y, 4, 0, Math.PI * 2, false)
    fillPath(ctx, items[i].color)
    ctx.fillStyle = pal.subText
    if (typeof ctx.fillText === 'function') ctx.fillText(name, x + 14, y)
    x += need
  }
  return y + 12
}

function legendAndPlot(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number, items: { name: string, color: string }[], horizontal: boolean, zoom: ChartZoomState, percent = false): { plot: { x: number, y: number, w: number, h: number }, yName: string, xName: string } {
  let y = 8 + titleH
  if (opts.showLegend) y = drawLegend(ctx, items, opts.width, y, pal)
  const yName = axisName(opts.yAxis)
  const xName = axisName(opts.xAxis)
  const rotate = opts.labelRotate != null ? Number(opts.labelRotate) : 0
  const zoomH = zoom.enabled ? 18 : 0
  const labelH = horizontal ? 22 : (rotate ? 40 : 24)
  const nameTop = !horizontal && yName !== '' ? 16 : 0
  const left = horizontal ? (8 + (yName !== '' ? 16 : 0) + 52) : 52
  const right = 12 + (xName ? 8 : 0)
  const bottom = labelH + (xName ? 14 : 0) + zoomH
  const top = y + 6 + nameTop
  const plot = {
    x: left,
    y: top,
    w: Math.max(10, opts.width - left - right),
    h: Math.max(10, opts.height - top - bottom)
  }
  return { plot, yName, xName }
}

function drawYName(ctx: any, name: string, plot: any, pal: ChartPalette) {
  if (!name) return
  ctx.fillStyle = pal.axis
  ctx.font = '11px sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'bottom'
  if (typeof ctx.fillText === 'function') ctx.fillText(name, plot.x, plot.y - 4)
}

function drawXName(ctx: any, name: string, plot: any, pal: ChartPalette, canvasW: number, canvasH: number, zoomH: number) {
  if (!name) return
  ctx.fillStyle = pal.axis
  ctx.font = '11px sans-serif'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  if (typeof ctx.fillText === 'function') ctx.fillText(name, canvasW - 8, canvasH - 4 - zoomH)
}

function drawCartesianAxis(ctx: any, plot: any, categories: string[], max: number, pal: ChartPalette, opts: DrawChartOptions, zoom: ChartZoomState, verticalGrid: boolean, percent: boolean) {
  const steps = percent ? 4 : tickCount(max)
  ctx.font = '10px sans-serif'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (let i = 0; i <= steps; i++) {
    const y = plot.y + plot.h - plot.h * i / steps
    const val = max * i / steps
    ctx.beginPath()
    ctx.moveTo(plot.x, y)
    ctx.lineTo(plot.x + plot.w, y)
    strokePath(ctx, pal.grid, 1)
    ctx.fillStyle = pal.axis
    if (typeof ctx.fillText === 'function') ctx.fillText(formatTick(val, max, opts.yAxis, percent), plot.x - 6, y)
  }
  if (verticalGrid && zoom.windowSize > 0) {
    const vis = visibleRange(zoom)
    for (let i = vis.from; i <= vis.to; i++) {
      const x = pointX(plot, i, zoom)
      if (x < plot.x || x > plot.x + plot.w) continue
      ctx.beginPath()
      ctx.moveTo(x, plot.y)
      ctx.lineTo(x, plot.y + plot.h)
      strokePath(ctx, pal.grid, 1)
    }
  }
  ctx.beginPath()
  ctx.moveTo(plot.x, plot.y)
  ctx.lineTo(plot.x, plot.y + plot.h)
  ctx.lineTo(plot.x + plot.w, plot.y + plot.h)
  strokePath(ctx, pal.axis, 1)

  const rotate = opts.labelRotate != null ? Number(opts.labelRotate) : 0
  const vis = visibleRange(zoom)
  const groupW = plot.w / zoom.windowSize
  const fontSize = zoom.windowSize > 8 ? 9 : 10
  ctx.fillStyle = pal.axis
  ctx.font = fontSize + 'px sans-serif'
  const step = groupW < 14 ? Math.ceil(14 / Math.max(groupW, 1)) : 1
  for (let i = vis.from; i <= vis.to; i++) {
    if ((i - vis.from) % step !== 0) continue
    const x = pointX(plot, i, zoom)
    if (x < plot.x - 2 || x > plot.x + plot.w + 2) continue
    const raw = categories[i] != null ? categories[i] : String(i + 1)
    if (rotate && typeof ctx.rotate === 'function' && typeof ctx.save === 'function') {
      ctx.save()
      ctx.translate(x, plot.y + plot.h + 8)
      ctx.rotate(rotate * Math.PI / 180)
      ctx.textAlign = 'right'
      ctx.textBaseline = 'middle'
      if (typeof ctx.fillText === 'function') ctx.fillText(raw, 0, 0)
      ctx.restore()
    } else {
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      let text = raw
      if (groupW > 0 && textWidth(ctx, text, 40) > groupW - 2 && text.length > 2) {
        while (text.length > 1 && textWidth(ctx, text + '…', 20) > groupW - 2) text = text.slice(0, text.length - 1)
        text = text + '…'
      }
      if (typeof ctx.fillText === 'function') ctx.fillText(text, x, plot.y + plot.h + 6)
    }
  }
  drawYName(ctx, axisName(opts.yAxis), plot, pal)
  drawXName(ctx, axisName(opts.xAxis), plot, pal, opts.width, opts.height, zoom.enabled ? 18 : 0)
}

function seriesCats(opts: DrawChartOptions): { cats: string[], count: number } {
  const count = Math.max(opts.categories.length, opts.series.reduce((m, s) => Math.max(m, s.data.length), 0), 1)
  const cats: string[] = []
  if (opts.categories.length > 0) {
    for (let i = 0; i < opts.categories.length; i++) cats.push(opts.categories[i])
  } else {
    for (let i = 0; i < count; i++) cats.push(String(i + 1))
  }
  return { cats, count }
}

function finishHit(opts: DrawChartOptions, plot: { x: number, y: number, w: number, h: number }, zoom: ChartZoomState, horizontal: boolean, pal: ChartPalette, ctx: any): ChartHitMap {
  const vis = visibleRange(zoom)
  const bands: ChartHitBand[] = []
  for (let i = vis.from; i <= vis.to; i++) bands.push(bandOf(plot, i, zoom, horizontal))
  const zoomBar = layoutZoomBar(opts, plot, zoom)
  if (zoomBar != null) drawZoomBar(ctx, zoomBar, pal)
  return {
    plot,
    zoomBar,
    bands,
    horizontal,
    canZoom: zoom.enabled,
    fullCount: zoom.fullCount,
    start: zoom.start,
    windowSize: zoom.windowSize
  }
}

function drawTooltipAt(ctx: any, opts: DrawChartOptions, pal: ChartPalette, map: ChartHitMap, index: number) {
  if (index < 0) return
  const { cats } = seriesCats(opts)
  if (index >= cats.length && opts.series.length === 0) return
  const title = cats[index] != null ? cats[index] : String(index + 1)
  const items: ChartTooltipItem[] = []
  for (let s = 0; s < opts.series.length; s++) {
    const v = opts.series[s].data[index] != null ? opts.series[s].data[index] : 0
    items.push({ name: opts.series[s].name, value: String(v), color: opts.series[s].color })
  }
  if (items.length === 0) return
  ctx.font = '11px sans-serif'
  let boxW = textWidth(ctx, title, 40) + 20
  for (let i = 0; i < items.length; i++) {
    const line = items[i].name + ': ' + items[i].value
    const tw = 16 + textWidth(ctx, line, 50) + 16
    if (tw > boxW) boxW = tw
  }
  const lineH = 16
  const boxH = 12 + 16 + items.length * lineH + 8
  let band = map.bands[0]
  for (let i = 0; i < map.bands.length; i++) {
    if (map.bands[i].index === index) band = map.bands[i]
  }
  let x = map.plot.x + 8
  let y = map.plot.y + 8
  if (band != null) {
    if (map.horizontal) {
      x = Math.min(opts.width - boxW - 8, band.x + Math.min(band.w, 80) + 8)
      y = band.y + band.h / 2 - boxH / 2
    } else {
      x = band.x + band.w / 2 - boxW / 2
      y = band.y + 8
    }
  }
  if (x < 6) x = 6
  if (x + boxW > opts.width - 6) x = opts.width - 6 - boxW
  if (y < 6) y = 6
  if (y + boxH > opts.height - 6) y = opts.height - 6 - boxH
  const bg = opts.theme === 'dark' ? 'rgba(28,28,28,0.96)' : 'rgba(255,255,255,0.96)'
  const border = opts.theme === 'dark' ? '#3a3a3a' : '#e4e4e4'
  roundRect(ctx, x, y, boxW, boxH, 8)
  fillPath(ctx, bg)
  ctx.beginPath()
  roundRect(ctx, x, y, boxW, boxH, 8)
  strokePath(ctx, border, 1)
  ctx.fillStyle = pal.title
  ctx.font = 'bold 11px sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  if (typeof ctx.fillText === 'function') ctx.fillText(title, x + 10, y + 8)
  ctx.font = '11px sans-serif'
  for (let i = 0; i < items.length; i++) {
    const iy = y + 26 + i * lineH
    ctx.beginPath()
    ctx.arc(x + 14, iy + 6, 3.5, 0, Math.PI * 2, false)
    fillPath(ctx, items[i].color)
    ctx.fillStyle = pal.subText
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    if (typeof ctx.fillText === 'function') ctx.fillText(items[i].name + ': ' + items[i].value, x + 22, iy + 6)
  }
}

type ValueLabelBox = { x: number, y: number, w: number, h: number }
type ValueLabelCand = { dx: number, dy: number, align: string, baseline: string }
type ValueLabelHint = {
  text: string
  px: number
  py: number
  group: number
  series: number
  prefer: string
  priority: number
  visible: boolean
  font: string
  color: string
  kind: string
}
type ValueLabelPlaced = {
  text: string
  ax: number
  ay: number
  align: string
  baseline: string
  font: string
  color: string
  visible: boolean
  box: ValueLabelBox
}

function makeValueCand(dx: number, dy: number, align: string, baseline: string): ValueLabelCand {
  return { dx, dy, align, baseline }
}

function valueLabelBox(ax: number, ay: number, tw: number, th: number, align: string, baseline: string, pad: number): ValueLabelBox {
  let x = ax
  if (align === 'center') x = ax - tw / 2
  else if (align === 'right') x = ax - tw
  let y = ay
  if (baseline === 'middle') y = ay - th / 2
  else if (baseline === 'bottom') y = ay - th
  return { x: x - pad, y: y - pad, w: tw + pad * 2, h: th + pad * 2 }
}

function valueLabelHits(a: ValueLabelBox, b: ValueLabelBox): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

function valueLabelInside(box: ValueLabelBox, bounds: ValueLabelBox): boolean {
  return box.x >= bounds.x && box.y >= bounds.y && box.x + box.w <= bounds.x + bounds.w && box.y + box.h <= bounds.y + bounds.h
}

function plotValueBounds(plot: any, canvasW: number, canvasH: number, extraTop: number, extraRight: number): ValueLabelBox {
  const x = 2
  const y = Math.max(0, plot.y - extraTop)
  const r = Math.min(canvasW - 2, plot.x + plot.w + Math.max(extraRight, 16))
  const b = Math.min(canvasH - 2, plot.y + plot.h + 2)
  return { x, y, w: Math.max(8, r - x), h: Math.max(8, b - y) }
}

function pointValueObstacle(px: number, py: number): ValueLabelBox {
  return { x: px - 4, y: py - 4, w: 8, h: 8 }
}

function makeValueHint(text: string, px: number, py: number, group: number, series: number, color: string, visible: boolean, kind: string, font: string, priority: number): ValueLabelHint {
  return {
    text,
    px,
    py,
    group,
    series,
    prefer: 'up',
    priority,
    visible,
    font,
    color,
    kind
  }
}

function estimateValueLabelWidth(ctx: any, text: string, fontSize: number): number {
  const fallback = Math.max(6, text.length * fontSize * 0.62)
  return Math.max(6, textWidth(ctx, text, fallback))
}

function fontSizeOf(font: string): number {
  const n = parseFloat(font)
  return n > 0 ? n : 9
}

function mergeCloseValueHints(hints: ValueLabelHint[]): ValueLabelHint[] {
  const out: ValueLabelHint[] = []
  const used: boolean[] = []
  for (let i = 0; i < hints.length; i++) used.push(false)
  for (let i = 0; i < hints.length; i++) {
    if (used[i]) continue
    used[i] = true
    const acc = hints[i]
    let n = 1
    let px = acc.px
    let py = acc.py
    let pr = acc.priority
    for (let j = i + 1; j < hints.length; j++) {
      if (used[j]) continue
      const other = hints[j]
      if (other.kind !== acc.kind) continue
      if (other.text !== acc.text) continue
      if (other.group !== acc.group) continue
      const dx = other.px - acc.px
      const dy = other.py - acc.py
      if (dx < 0 ? -dx > 2 : dx > 2) continue
      if (dy < 0 ? -dy > 12 : dy > 12) continue
      used[j] = true
      n++
      px += other.px
      py += other.py
      if (other.priority > pr) pr = other.priority
    }
    if (n > 1) {
      out.push({
        text: acc.text,
        px: px / n,
        py: py / n,
        group: acc.group,
        series: acc.series,
        prefer: acc.prefer,
        priority: pr + 8,
        visible: acc.visible,
        font: acc.font,
        color: acc.color,
        kind: acc.kind
      })
    } else {
      out.push(acc)
    }
  }
  return out
}

function assignValueLabelPrefers(hints: ValueLabelHint[]) {
  const groups: number[] = []
  for (let i = 0; i < hints.length; i++) {
    if (hints[i].kind !== 'point') continue
    let found = false
    for (let g = 0; g < groups.length; g++) {
      if (groups[g] === hints[i].group) {
        found = true
        break
      }
    }
    if (!found) groups.push(hints[i].group)
  }
  for (let g = 0; g < groups.length; g++) {
    const idxs: number[] = []
    for (let i = 0; i < hints.length; i++) {
      if (hints[i].kind === 'point' && hints[i].group === groups[g]) idxs.push(i)
    }
    for (let a = 0; a < idxs.length; a++) {
      for (let b = a + 1; b < idxs.length; b++) {
        if (hints[idxs[b]].py < hints[idxs[a]].py) {
          const t = idxs[a]
          idxs[a] = idxs[b]
          idxs[b] = t
        }
      }
    }
    for (let k = 0; k < idxs.length; k++) {
      const h = hints[idxs[k]]
      if (k === 0) h.prefer = 'up'
      else if (k === idxs.length - 1) h.prefer = 'down'
      else {
        const gapUp = h.py - hints[idxs[k - 1]].py
        const gapDown = hints[idxs[k + 1]].py - h.py
        if (gapUp < 16 && gapDown < 16) h.prefer = (k % 2 === 0) ? 'left' : 'right'
        else if (gapUp < gapDown) h.prefer = 'down'
        else h.prefer = 'up'
      }
      if (k === 0 || k === idxs.length - 1) h.priority = h.priority + 40
    }
  }
}

function pushValueCand(list: ValueLabelCand[], dx: number, dy: number, align: string, baseline: string) {
  list.push(makeValueCand(dx, dy, align, baseline))
}

function valueLabelCandidates(prefer: string, kind: string): ValueLabelCand[] {
  const list: ValueLabelCand[] = []
  if (kind === 'bar-in') {
    pushValueCand(list, 0, 0, 'center', 'middle')
    pushValueCand(list, 0, -3, 'center', 'middle')
    pushValueCand(list, 0, 3, 'center', 'middle')
    return list
  }
  if (kind === 'hbar') {
    pushValueCand(list, 4, 0, 'left', 'middle')
    pushValueCand(list, 4, -6, 'left', 'middle')
    pushValueCand(list, 4, 6, 'left', 'middle')
    pushValueCand(list, 10, 0, 'left', 'middle')
    pushValueCand(list, 4, -11, 'left', 'middle')
    pushValueCand(list, 4, 11, 'left', 'middle')
    return list
  }
  if (kind === 'bar') {
    pushValueCand(list, 0, -4, 'center', 'bottom')
    pushValueCand(list, 0, -13, 'center', 'bottom')
    pushValueCand(list, 0, -22, 'center', 'bottom')
    pushValueCand(list, -8, -4, 'right', 'bottom')
    pushValueCand(list, 8, -4, 'left', 'bottom')
    pushValueCand(list, 0, 8, 'center', 'top')
    return list
  }
  const up = makeValueCand(0, -8, 'center', 'bottom')
  const down = makeValueCand(0, 8, 'center', 'top')
  const left = makeValueCand(-8, 0, 'right', 'middle')
  const right = makeValueCand(8, 0, 'left', 'middle')
  if (prefer === 'down') {
    list.push(down)
    list.push(up)
    list.push(left)
    list.push(right)
  } else if (prefer === 'left') {
    list.push(left)
    list.push(right)
    list.push(up)
    list.push(down)
  } else if (prefer === 'right') {
    list.push(right)
    list.push(left)
    list.push(up)
    list.push(down)
  } else {
    list.push(up)
    list.push(down)
    list.push(left)
    list.push(right)
  }
  pushValueCand(list, -7, -7, 'right', 'bottom')
  pushValueCand(list, 7, -7, 'left', 'bottom')
  pushValueCand(list, -7, 7, 'right', 'top')
  pushValueCand(list, 7, 7, 'left', 'top')
  pushValueCand(list, 0, -16, 'center', 'bottom')
  pushValueCand(list, 0, 16, 'center', 'top')
  pushValueCand(list, -14, 0, 'right', 'middle')
  pushValueCand(list, 14, 0, 'left', 'middle')
  const steps = [4, 6, 10, 12, 18]
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    if (prefer === 'down') pushValueCand(list, 0, 8 + s, 'center', 'top')
    else if (prefer === 'left') pushValueCand(list, -8 - s, 0, 'right', 'middle')
    else if (prefer === 'right') pushValueCand(list, 8 + s, 0, 'left', 'middle')
    else pushValueCand(list, 0, -8 - s, 'center', 'bottom')
  }
  return list
}

function layoutValueLabels(ctx: any, hints: ValueLabelHint[], bounds: ValueLabelBox, obstacles: ValueLabelBox[]): ValueLabelPlaced[] {
  if (hints.length === 0) return []
  const merged = mergeCloseValueHints(hints)
  assignValueLabelPrefers(merged)
  for (let a = 0; a < merged.length; a++) {
    for (let b = a + 1; b < merged.length; b++) {
      if (merged[b].priority > merged[a].priority) {
        const t = merged[a]
        merged[a] = merged[b]
        merged[b] = t
      }
    }
  }
  const placed: ValueLabelPlaced[] = []
  const boxes: ValueLabelBox[] = []
  for (let i = 0; i < obstacles.length; i++) boxes.push(obstacles[i])
  for (let i = 0; i < merged.length; i++) {
    const h = merged[i]
    ctx.font = h.font
    const size = fontSizeOf(h.font)
    const tw = estimateValueLabelWidth(ctx, h.text, size)
    const th = size + 2
    const cands = valueLabelCandidates(h.prefer, h.kind)
    let found: ValueLabelPlaced | null = null
    const self = pointValueObstacle(h.px, h.py)
    for (let c = 0; c < cands.length; c++) {
      const ax = h.px + cands[c].dx
      const ay = h.py + cands[c].dy
      const box = valueLabelBox(ax, ay, tw, th, cands[c].align, cands[c].baseline, 1)
      if (!valueLabelInside(box, bounds)) continue
      if (valueLabelHits(box, self)) continue
      let hit = false
      for (let b = 0; b < boxes.length; b++) {
        const obs = boxes[b]
        const ocx = obs.x + obs.w / 2
        const dx = ocx - h.px
        const farPoint = b < obstacles.length && (dx < 0 ? -dx > 12 : dx > 12)
        if (farPoint) continue
        if (valueLabelHits(box, obs)) {
          hit = true
          break
        }
      }
      if (hit) continue
      found = {
        text: h.text,
        ax,
        ay,
        align: cands[c].align,
        baseline: cands[c].baseline,
        font: h.font,
        color: h.color,
        visible: h.visible,
        box
      }
      break
    }
    if (found != null) {
      placed.push(found)
      boxes.push(found.box)
    }
  }
  return placed
}

function drawValueLabels(ctx: any, labels: ValueLabelPlaced[]) {
  for (let i = 0; i < labels.length; i++) {
    const lab = labels[i]
    if (!lab.visible) continue
    ctx.fillStyle = lab.color
    ctx.font = lab.font
    ctx.textAlign = lab.align
    ctx.textBaseline = lab.baseline
    if (typeof ctx.fillText === 'function') ctx.fillText(lab.text, lab.ax, lab.ay)
  }
}

function paintValueLabels(ctx: any, hints: ValueLabelHint[], plot: any, canvasW: number, canvasH: number, extraTop: number, extraRight: number, obstacles: ValueLabelBox[]) {
  if (hints.length === 0) return
  const placed = layoutValueLabels(ctx, hints, plotValueBounds(plot, canvasW, canvasH, extraTop, extraRight), obstacles)
  drawValueLabels(ctx, placed)
}

function drawLine(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number, area: boolean): ChartHitMap {
  const series = opts.series
  const { cats, count } = seriesCats(opts)
  const zoom = resolveZoom(opts, count)
  const box = legendAndPlot(ctx, opts, pal, titleH, series, false, zoom, false)
  const max = axisMax(opts.yAxis, maxValue(series))
  drawCartesianAxis(ctx, box.plot, cats, max, pal, opts, zoom, true, false)
  const plot = box.plot
  const vis = visibleRange(zoom)
  const valueHints: ValueLabelHint[] = []
  const valueObstacles: ValueLabelBox[] = []
  const point = (i: number, v: number) => {
    const x = pointX(plot, i, zoom)
    const y = plot.y + plot.h - (v / max) * plot.h
    return { x, y }
  }
  const progress = chartProgress(opts)
  const clipped = clipRect(ctx, plot.x, plot.y, plot.w, plot.h)
  for (let s = 0; s < series.length; s++) {
    const data = series[s].data
    const pts: AnimPoint[] = []
    for (let i = vis.from; i <= vis.to; i++) {
      pts.push(point(i, data[i] != null ? data[i] : 0))
    }
    const part = walkPath(pts, progress)
    if (area && part.length > 0) {
      ctx.beginPath()
      ctx.moveTo(part[0].x, part[0].y)
      for (let i = 1; i < part.length; i++) ctx.lineTo(part[i].x, part[i].y)
      ctx.lineTo(part[part.length - 1].x, plot.y + plot.h)
      ctx.lineTo(part[0].x, plot.y + plot.h)
      ctx.closePath()
      const g = gradient(ctx, 0, plot.y, 0, plot.y + plot.h, withAlpha(series[s].color, 0.32), withAlpha(series[s].color, 0.04))
      fillPath(ctx, g)
    }
    if (part.length > 0) {
      ctx.beginPath()
      ctx.moveTo(part[0].x, part[0].y)
      for (let i = 1; i < part.length; i++) ctx.lineTo(part[i].x, part[i].y)
      strokePath(ctx, series[s].color, 2)
    }
    const showPt = zoom.windowSize <= 24
    const reached = pathReachedIndex(pts, part)
    for (let k = 0; k < pts.length; k++) {
      if (k > reached) break
      const i = vis.from + k
      const v = data[i] != null ? data[i] : 0
      const p = pts[k]
      if (showPt) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2, false)
        fillPath(ctx, pal.pointFill)
        strokePath(ctx, series[s].color, 1.6)
      }
      if (opts.showValue && zoom.windowSize <= 20) {
        valueHints.push(makeValueHint(String(v), p.x, p.y, i, s, pal.value, k <= reached, 'point', '9px sans-serif', 10))
        valueObstacles.push(pointValueObstacle(p.x, p.y))
      }
    }
  }
  if (clipped && typeof ctx.restore === 'function') ctx.restore()
  paintValueLabels(ctx, valueHints, plot, opts.width, opts.height, 6, 4, valueObstacles)
  return finishHit(opts, plot, zoom, false, pal, ctx)
}

function drawGroupedBars(ctx: any, series: NormSeries[], plot: any, zoom: ChartZoomState, max: number, pal: ChartPalette, showValue: boolean, progress: number): ValueLabelHint[] {
  const vis = visibleRange(zoom)
  const use = series
  const labels: ValueLabelHint[] = []
  if (use.length === 0) return labels
  const visCount = vis.to - vis.from + 1
  const p = progress != null ? progress : 1
  const groupW = plot.w / zoom.windowSize
  const barW = use.length === 1 ? Math.max(4, groupW * 0.5) : Math.max(3, groupW / (use.length + 1.5))
  const gap = (groupW - barW * use.length) / 2
  const clipped = clipRect(ctx, plot.x, plot.y, plot.w, plot.h)
  for (let i = vis.from; i <= vis.to; i++) {
    const grow = staggerAt(p, i - vis.from, visCount, 0.6)
    if (grow <= 0) continue
    const baseX = plot.x + (i - zoom.start) * groupW
    for (let s = 0; s < use.length; s++) {
      const v = use[s].data[i] != null ? use[s].data[i] : 0
      const h = Math.max(0, (v / max) * plot.h * grow)
      const x = baseX + gap + barW * s
      const y = plot.y + plot.h - h
      const radius = Math.min(6, barW / 2, h / 2)
      const base = use[s].color
      const g = gradient(ctx, x, y, x, y + Math.max(h, 1), mixRgb(base, 255, 0.5), mixRgb(base, 0, 0.18))
      roundRect(ctx, x, y, barW, Math.max(h, 0.5), radius, true)
      fillPath(ctx, g)
      if (showValue && grow >= 0.92) {
        labels.push(makeValueHint(String(v), x + barW / 2, y, i, s, pal.value, true, 'bar', '10px sans-serif', 12 + v))
      }
    }
  }
  if (clipped && typeof ctx.restore === 'function') ctx.restore()
  return labels
}

function drawStackedBars(ctx: any, series: NormSeries[], plot: any, zoom: ChartZoomState, max: number, pal: ChartPalette, showValue: boolean, percent: boolean, progress: number): ValueLabelHint[] {
  const vis = visibleRange(zoom)
  const visCount = vis.to - vis.from + 1
  const p = progress != null ? progress : 1
  const groupW = plot.w / zoom.windowSize
  const barW = Math.max(4, groupW * 0.56)
  const labels: ValueLabelHint[] = []
  const clipped = clipRect(ctx, plot.x, plot.y, plot.w, plot.h)
  for (let i = vis.from; i <= vis.to; i++) {
    const grow = staggerAt(p, i - vis.from, visCount, 0.6)
    if (grow <= 0) continue
    const sum = stackTotalAt(series, i)
    const baseX = plot.x + (i - zoom.start) * groupW + (groupW - barW) / 2
    let acc = 0
    for (let s = 0; s < series.length; s++) {
      const raw = series[s].data[i] != null ? series[s].data[i] : 0
      const v = percent ? (sum > 0 ? raw / sum * 100 : 0) : raw
      const h = Math.max(0, (v / max) * plot.h * grow)
      const y = plot.y + plot.h - acc - h
      const base = series[s].color
      const g = gradient(ctx, baseX, y + h, baseX, y, mixRgb(base, 0, 0.18), mixRgb(base, 255, 0.22))
      roundRect(ctx, baseX, y, barW, Math.max(h, 0.5), 0)
      fillPath(ctx, g)
      if (showValue && grow >= 0.92 && h > 14) {
        const label = percent ? Math.round(v) + '%' : String(raw)
        labels.push(makeValueHint(label, baseX + barW / 2, y + h / 2, i, s, pal.value, true, 'bar-in', '9px sans-serif', 8 + h))
      }
      acc += h
    }
    if (showValue && !percent && grow >= 0.92) {
      labels.push(makeValueHint(String(sum), baseX + barW / 2, plot.y + plot.h - acc - 2, i, 100, pal.value, true, 'bar', '9px sans-serif', 30 + sum))
    }
  }
  if (clipped && typeof ctx.restore === 'function') ctx.restore()
  return labels
}

function drawVBarFamily(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number, mode: string): ChartHitMap {
  const series = opts.series
  const { cats, count } = seriesCats(opts)
  const zoom = resolveZoom(opts, count)
  const percent = mode === 'percent'
  const box = legendAndPlot(ctx, opts, pal, titleH, series, false, zoom, percent)
  const autoMax = percent ? 100 : (mode === 'stack' ? stackMax(series, count) : maxValue(series))
  const max = percent ? 100 : axisMax(opts.yAxis, autoMax)
  drawCartesianAxis(ctx, box.plot, cats, max, pal, opts, zoom, false, percent)
  if (series.length === 0) return finishHit(opts, box.plot, zoom, false, pal, ctx)
  const progress = chartProgress(opts)
  let barLabels: ValueLabelHint[] = []
  if (mode === 'stack' || mode === 'percent') barLabels = drawStackedBars(ctx, series, box.plot, zoom, max, pal, opts.showValue, percent, progress)
  else barLabels = drawGroupedBars(ctx, series, box.plot, zoom, max, pal, opts.showValue, progress)
  paintValueLabels(ctx, barLabels, box.plot, opts.width, opts.height, 8, 4, [])
  return finishHit(opts, box.plot, zoom, false, pal, ctx)
}

function drawMix(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number): ChartHitMap {
  const series = opts.series
  const { cats, count } = seriesCats(opts)
  const zoom = resolveZoom(opts, count)
  const box = legendAndPlot(ctx, opts, pal, titleH, series, false, zoom, false)
  const max = axisMax(opts.yAxis, maxValue(series))
  drawCartesianAxis(ctx, box.plot, cats, max, pal, opts, zoom, false, false)
  const bars: NormSeries[] = []
  const lines: NormSeries[] = []
  for (let i = 0; i < series.length; i++) {
    if (series[i].kind === 'line' || series[i].kind === 'area') lines.push(series[i])
    else bars.push(series[i])
  }
  const plot = box.plot
  const progress = chartProgress(opts)
  const valueHints: ValueLabelHint[] = []
  const valueObstacles: ValueLabelBox[] = []
  if (bars.length > 0) {
    const barLabels = drawGroupedBars(ctx, bars, plot, zoom, max, pal, opts.showValue, progress)
    for (let i = 0; i < barLabels.length; i++) valueHints.push(barLabels[i])
  }
  const vis = visibleRange(zoom)
  const clipped = clipRect(ctx, plot.x, plot.y, plot.w, plot.h)
  for (let s = 0; s < lines.length; s++) {
    const data = lines[s].data
    const pts: AnimPoint[] = []
    for (let i = vis.from; i <= vis.to; i++) {
      const x = pointX(plot, i, zoom)
      const y = plot.y + plot.h - ((data[i] != null ? data[i] : 0) / max) * plot.h
      pts.push({ x, y })
    }
    const part = walkPath(pts, progress)
    if (lines[s].kind === 'area' && part.length > 0) {
      ctx.beginPath()
      ctx.moveTo(part[0].x, part[0].y)
      for (let i = 1; i < part.length; i++) ctx.lineTo(part[i].x, part[i].y)
      ctx.lineTo(part[part.length - 1].x, plot.y + plot.h)
      ctx.lineTo(part[0].x, plot.y + plot.h)
      ctx.closePath()
      fillPath(ctx, withAlpha(lines[s].color, 0.22))
    }
    if (part.length > 0) {
      ctx.beginPath()
      ctx.moveTo(part[0].x, part[0].y)
      for (let i = 1; i < part.length; i++) ctx.lineTo(part[i].x, part[i].y)
      strokePath(ctx, lines[s].color, 2)
    }
    const reached = pathReachedIndex(pts, part)
    for (let k = 0; k < pts.length; k++) {
      if (k > reached) break
      const i = vis.from + k
      const v = data[i] != null ? data[i] : 0
      const x = pts[k].x
      const y = pts[k].y
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2, false)
      fillPath(ctx, pal.pointFill)
      strokePath(ctx, lines[s].color, 1.6)
      if (opts.showValue && zoom.windowSize <= 20) {
        valueHints.push(makeValueHint(String(v), x, y, i, s, pal.value, k <= reached, 'point', '9px sans-serif', 16))
        valueObstacles.push(pointValueObstacle(x, y))
      }
    }
  }
  if (clipped && typeof ctx.restore === 'function') ctx.restore()
  paintValueLabels(ctx, valueHints, plot, opts.width, opts.height, 6, 4, valueObstacles)
  return finishHit(opts, plot, zoom, false, pal, ctx)
}

function drawHBarFamily(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number, mode: string): ChartHitMap {
  const series = opts.series
  const { cats, count } = seriesCats(opts)
  const zoom = resolveZoom(opts, count)
  const percent = mode === 'percent'
  const box = legendAndPlot(ctx, opts, pal, titleH, series, true, zoom, percent)
  const autoMax = percent ? 100 : (mode === 'stack' ? stackMax(series, count) : maxValue(series))
  const max = percent ? 100 : axisMax(opts.xAxis, axisMax(opts.yAxis, autoMax))
  const plot = box.plot
  const steps = 4
  ctx.font = '10px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let i = 0; i <= steps; i++) {
    const x = plot.x + plot.w * i / steps
    const val = max * i / steps
    ctx.beginPath()
    ctx.moveTo(x, plot.y)
    ctx.lineTo(x, plot.y + plot.h)
    strokePath(ctx, pal.grid, 1)
    ctx.fillStyle = pal.axis
    if (typeof ctx.fillText === 'function') ctx.fillText(formatTick(val, max, opts.yAxis, percent), x, plot.y + plot.h + 4)
  }
  ctx.beginPath()
  ctx.moveTo(plot.x, plot.y)
  ctx.lineTo(plot.x, plot.y + plot.h)
  ctx.lineTo(plot.x + plot.w, plot.y + plot.h)
  strokePath(ctx, pal.axis, 1)
  drawXName(ctx, axisName(opts.yAxis) || axisName(opts.xAxis), plot, pal, opts.width, opts.height, zoom.enabled ? 18 : 0)

  const vis = visibleRange(zoom)
  const visCount = vis.to - vis.from + 1
  const progress = chartProgress(opts)
  const groupH = plot.h / zoom.windowSize
  const use = series
  const valueHints: ValueLabelHint[] = []
  const clipped = clipRect(ctx, plot.x, plot.y, plot.w, plot.h)
  ctx.font = '10px sans-serif'
  ctx.textBaseline = 'middle'
  for (let i = vis.from; i <= vis.to; i++) {
    const grow = staggerAt(progress, i - vis.from, visCount, 0.6)
    const midY = plot.y + (i - zoom.start) * groupH + groupH / 2
    if (midY >= plot.y - 2 && midY <= plot.y + plot.h + 2) {
      ctx.fillStyle = pal.axis
      ctx.textAlign = 'right'
      if (typeof ctx.fillText === 'function') ctx.fillText(cats[i], plot.x - 6, midY)
    }
    if (grow <= 0) continue
    if (mode === 'stack' || mode === 'percent') {
      const sum = stackTotalAt(use, i)
      const barH = Math.max(4, groupH * 0.56)
      const y = plot.y + (i - zoom.start) * groupH + (groupH - barH) / 2
      let acc = 0
      for (let s = 0; s < use.length; s++) {
        const raw = use[s].data[i] != null ? use[s].data[i] : 0
        const v = percent ? (sum > 0 ? raw / sum * 100 : 0) : raw
        const w = Math.max(0, (v / max) * plot.w * grow)
        const x = plot.x + acc
        const g = gradient(ctx, x, y, x + w, y, mixRgb(use[s].color, 0, 0.18), mixRgb(use[s].color, 255, 0.28))
        roundRect(ctx, x, y, Math.max(w, 0.5), barH, 0)
        fillPath(ctx, g)
        acc += w
      }
      if (opts.showValue && grow >= 0.92) {
        const label = percent ? '100%' : String(sum)
        valueHints.push(makeValueHint(label, plot.x + acc, y + barH / 2, i, 100, pal.value, true, 'hbar', '9px sans-serif', 30 + sum))
      }
    } else {
      const barH = Math.max(4, groupH / (use.length + 1.4))
      const gap = (groupH - barH * use.length) / 2
      for (let s = 0; s < use.length; s++) {
        const v = use[s].data[i] != null ? use[s].data[i] : 0
        const w = Math.max(0, (v / max) * plot.w * grow)
        const x = plot.x
        const y = plot.y + (i - zoom.start) * groupH + gap + barH * s
        const radius = Math.min(5, barH / 2, w / 2)
        const g = gradient(ctx, x, y, x + w, y, mixRgb(use[s].color, 0, 0.18), mixRgb(use[s].color, 255, 0.28))
        roundRect(ctx, x, y, Math.max(w, 0.5), barH, radius)
        fillPath(ctx, g)
        if (opts.showValue && grow >= 0.92) {
          valueHints.push(makeValueHint(String(v), x + w, y + barH / 2, i, s, pal.value, true, 'hbar', '9px sans-serif', 12 + v))
        }
      }
    }
  }
  if (clipped && typeof ctx.restore === 'function') ctx.restore()
  paintValueLabels(ctx, valueHints, plot, opts.width, opts.height, 4, 36, [])
  return finishHit(opts, plot, zoom, true, pal, ctx)
}

function mixColorStops(colors: string[], t: number): string {
  if (colors.length === 0) return '#2A63D4'
  if (colors.length === 1) return colors[0]
  const p = Math.max(0, Math.min(1, t)) * (colors.length - 1)
  const i = Math.min(colors.length - 2, Math.floor(p))
  const f = p - i
  const a = parseHex(colors[i])
  const b = parseHex(colors[i + 1])
  if (a == null) return colors[i + 1]
  if (b == null) return colors[i]
  const r = Math.round(a.r + (b.r - a.r) * f)
  const g = Math.round(a.g + (b.g - a.g) * f)
  const bl = Math.round(a.b + (b.b - a.b) * f)
  return 'rgb(' + r + ', ' + g + ', ' + bl + ')'
}

function gaugeIsHalf(type: string, g: ChartGaugeOption): boolean {
  if (normalizeType(type) === 'gauge-half') return true
  const s = g.shape != null ? String(g.shape) : ''
  return s === 'half' || s === 'semi' || s === 'semicircle'
}

function parseGauge(opts: DrawChartOptions): ChartGaugeOption {
  const g: ChartGaugeOption = {}
  let styleColor = false
  let styleStart = false
  if (opts.gauge != null && typeof opts.gauge === 'object') {
    const src = opts.gauge
    if (src.value != null) g.value = Number(src.value)
    if (src.max != null) g.max = Number(src.max)
    if (src.label != null) g.label = String(src.label)
    if (src.shape != null) g.shape = String(src.shape)
    if (src.color != null) {
      g.color = String(src.color)
      styleColor = true
    }
    if (src.startColor != null) {
      g.startColor = src.startColor
      styleStart = true
    }
    if (src.endColor != null) g.endColor = src.endColor
    if (src.midColor != null) g.midColor = src.midColor
    if (src.pointer != null) g.pointer = src.pointer
    if (src.tick != null) g.tick = src.tick
    if (src.round != null) g.round = src.round
    if (src.colors != null) g.colors = src.colors
    if (src.trackColor != null) g.trackColor = String(src.trackColor)
    if (src.lineWidth != null) g.lineWidth = Number(src.lineWidth)
    if (src.labelColor != null) g.labelColor = String(src.labelColor)
    if (src.valueColor != null) g.valueColor = String(src.valueColor)
  }
  if (opts.pie.length > 0) {
    if (g.value == null && opts.pie[0].value != null) g.value = opts.pie[0].value
    if (g.max == null && opts.pie[0].max != null) g.max = opts.pie[0].max
    if (g.label == null && opts.pie[0].name) g.label = opts.pie[0].name
    if (g.startColor == null && opts.pie[0].color) g.startColor = opts.pie[0].color
  }
  const hasStops = (g.colors != null && g.colors.length > 0) || g.midColor != null || g.endColor != null
  if (styleColor && !styleStart && !hasStops && g.color) g.startColor = g.color
  if (g.value == null) g.value = 0
  if (g.max == null || g.max <= 0) g.max = 100
  if (g.label == null) g.label = 'SCORE'
  if (g.pointer == null) g.pointer = true
  return g
}

function drawScoreGauge(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number): ChartHitMap {
  const g = parseGauge(opts)
  const half = gaugeIsHalf(opts.type, g)
  const top = 8 + titleH
  const width = opts.width
  const height = opts.height
  const cx = width / 2
  // 马蹄 270°：0 在左下，50 在 12 点，100 在右下。半环 180°：0 在左侧，50 在 12 点，100 在右侧。
  const a0 = half ? Math.PI : Math.PI * 0.75
  const a1 = half ? Math.PI * 2 : Math.PI * 2.25
  const span = a1 - a0
  const rawRatio = Math.max(0, Math.min(1, (g.value || 0) / (g.max || 100)))
  const progress = chartProgress(opts)
  const ratio = rawRatio * progress
  const colors: string[] = []
  if (g.colors != null && g.colors.length > 0) {
    for (let i = 0; i < g.colors.length; i++) colors.push(g.colors[i])
  } else if (g.startColor) {
    colors.push(g.startColor)
    if (g.midColor) colors.push(g.midColor)
    colors.push(g.endColor != null ? g.endColor : g.startColor)
  } else {
    colors.push('#7E90FB')
  }
  let solid = colors.length <= 1
  if (!solid) {
    solid = true
    for (let i = 1; i < colors.length; i++) {
      if (colors[i] !== colors[0]) solid = false
    }
  }
  const avail = height - top
  const showTick = g.tick !== false
  const tickLen = showTick ? 8 : 0
  const labelPad = showTick ? 16 : 0
  const autoLw = Math.max(10, Math.min(18, Math.min(width, avail) * 0.07))
  const lw = g.lineWidth != null && g.lineWidth > 0 ? Math.max(4, Math.min(40, g.lineWidth)) : autoLw
  let r = 48
  let cy = top + 48
  if (half) {
    const side = lw / 2 + tickLen + labelPad + 18
    const textH = 56
    r = Math.min(width / 2 - side, avail - lw / 2 - tickLen - labelPad - textH - 8)
    if (r < 40) r = 40
    cy = top + r + lw / 2 + tickLen + labelPad + 4
  } else {
    const bottomReserve = 56
    r = Math.min(width * 0.36, (avail - bottomReserve) * 0.58, width / 2 - lw / 2 - tickLen - labelPad - 16)
    if (r < 48) r = 48
    cy = top + r + lw / 2 + tickLen + labelPad + 6
  }
  const track = g.trackColor != null && g.trackColor !== '' ? g.trackColor : '#404040'
  const rounded = g.round !== false
  let prevCap: any = null
  try {
    prevCap = ctx.lineCap
  } catch (e) {}
  try {
    ctx.lineCap = rounded ? 'round' : 'butt'
  } catch (e) {}

  ctx.beginPath()
  ctx.arc(cx, cy, r, a0, a1, false)
  strokePath(ctx, track, lw)

  const valueEnd = a0 + span * ratio
  const roundCap = (ang: number, color: string) => {
    ctx.beginPath()
    ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, lw / 2, 0, Math.PI * 2, false)
    fillPath(ctx, color)
  }
  if (ratio > 0) {
    if (solid) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, a0, valueEnd, false)
      strokePath(ctx, colors[0] || '#4c8dff', lw)
    } else {
      // 分段用平头并互相重叠，避免圆头在每一小段上鼓包；整段两端再补圆角
      try { ctx.lineCap = 'butt' } catch (e) {}
      const steps = 80
      const seg = span / steps
      const overlap = seg * 0.45
      for (let i = 0; i < steps; i++) {
        const t0 = i / steps
        const s = a0 + span * t0
        if (s >= valueEnd) break
        let e = s + seg + overlap
        if (e > valueEnd) e = valueEnd
        if (e <= s) break
        ctx.beginPath()
        ctx.arc(cx, cy, r, s, e, false)
        const midT = ((s + e) / 2 - a0) / span
        strokePath(ctx, mixColorStops(colors, midT), lw)
      }
      if (rounded) {
        roundCap(a0, mixColorStops(colors, 0))
        roundCap(valueEnd, mixColorStops(colors, ratio))
      }
      try { ctx.lineCap = rounded ? 'round' : 'butt' } catch (e) {}
    }
  }

  try { ctx.lineCap = 'butt' } catch (e) {}
  const tickInner = r + lw / 2 + 2
  const tickOuter = r + lw / 2 + 2 + (tickLen > 0 ? tickLen : 8)
  const labelR = tickOuter + 12
  if (showTick) {
    const tickN = half ? 5 : 10
    ctx.font = '10px sans-serif'
    ctx.fillStyle = pal.axis
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 0; i <= tickN; i++) {
      const t = i / tickN
      const ang = a0 + span * t
      const x0 = cx + Math.cos(ang) * tickInner
      const y0 = cy + Math.sin(ang) * tickInner
      const x1 = cx + Math.cos(ang) * (r + lw / 2 + 2 + tickLen)
      const y1 = cy + Math.sin(ang) * (r + lw / 2 + 2 + tickLen)
      ctx.beginPath()
      ctx.moveTo(x0, y0)
      ctx.lineTo(x1, y1)
      strokePath(ctx, pal.axis, 1)
      const lx = cx + Math.cos(ang) * labelR
      const ly = cy + Math.sin(ang) * labelR
      if (typeof ctx.fillText === 'function') ctx.fillText(String(Math.round((g.max || 100) * t)), lx, ly)
    }
  }

  try {
    ctx.lineCap = (prevCap != null && prevCap !== '') ? prevCap : 'butt'
  } catch (e) {}

  if (g.pointer !== false) {
    const pang = a0 + span * ratio
    let tip = r - lw / 2 - 6
    if (tip < 16) tip = 16
    const xTip = cx + Math.cos(pang) * tip
    const yTip = cy + Math.sin(pang) * tip
    const back = 14
    const xBack = cx - Math.cos(pang) * back
    const yBack = cy - Math.sin(pang) * back
    const nx = Math.cos(pang + Math.PI / 2)
    const ny = Math.sin(pang + Math.PI / 2)
    ctx.beginPath()
    ctx.moveTo(xTip, yTip)
    ctx.lineTo(xBack + nx * 5, yBack + ny * 5)
    ctx.lineTo(xBack - nx * 5, yBack - ny * 5)
    ctx.closePath()
    fillPath(ctx, pal.value)
    ctx.beginPath()
    ctx.arc(cx, cy, 6, 0, Math.PI * 2, false)
    fillPath(ctx, pal.value)
    ctx.beginPath()
    ctx.arc(cx, cy, 3, 0, Math.PI * 2, false)
    fillPath(ctx, pal.bg)
  }

  const endLy = half ? cy + lw / 2 : cy + Math.sin(a0) * labelR
  let labelY = endLy + (half ? 8 : 10)
  if (labelY + 44 > height - 4) labelY = height - 48
  ctx.fillStyle = g.labelColor != null && g.labelColor !== '' ? g.labelColor : pal.subText
  ctx.font = '12px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  if (typeof ctx.fillText === 'function') ctx.fillText(String(g.label || 'SCORE'), cx, labelY)
  ctx.fillStyle = g.valueColor != null && g.valueColor !== '' ? g.valueColor : pal.title
  ctx.font = 'bold 28px sans-serif'
  if (typeof ctx.fillText === 'function') ctx.fillText(String(Math.round((g.value || 0) * progress)), cx, labelY + 16)
  return emptyHitMap(width, height)
}

function drawRadar(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number, fillArea: boolean): ChartHitMap {
  const { cats, count } = seriesCats(opts)
  const n = count
  let y = 8 + titleH
  if (opts.showLegend) y = drawLegend(ctx, opts.series, opts.width, y, pal)
  const cx = opts.width / 2
  const bottom = opts.height - 8
  const cy = y + (bottom - y) / 2
  const radius = Math.max(28, Math.min(opts.width * 0.36, (bottom - y) * 0.36))
  const max = axisMax(opts.yAxis, 100)
  const levels = 4
  const ringColor = opts.theme === 'dark' ? 'rgba(255,255,255,0.42)' : '#8f98a8'
  for (let lv = 1; lv <= levels; lv++) {
    const rr = radius * lv / levels
    ctx.beginPath()
    ctx.arc(cx, cy, rr, 0, Math.PI * 2, false)
    strokePath(ctx, ringColor, 1.5)
    ctx.fillStyle = pal.axis
    ctx.font = '9px sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    if (typeof ctx.fillText === 'function') ctx.fillText(String(Math.round(max * lv / levels)), cx + 4, cy - rr)
  }
  ctx.beginPath()
  ctx.arc(cx, cy, 1, 0, Math.PI * 2, false)
  fillPath(ctx, pal.axis)
  ctx.font = '10px sans-serif'
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + Math.PI * 2 * i / n
    const x1 = cx + Math.cos(ang) * radius
    const y1 = cy + Math.sin(ang) * radius
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(x1, y1)
    strokePath(ctx, ringColor, 1)
    const lx = cx + Math.cos(ang) * (radius + 16)
    const ly = cy + Math.sin(ang) * (radius + 16)
    ctx.fillStyle = pal.subText
    const cos = Math.cos(ang)
    if (cos > 0.2) ctx.textAlign = 'left'
    else if (cos < -0.2) ctx.textAlign = 'right'
    else ctx.textAlign = 'center'
    if (Math.sin(ang) > 0.4) ctx.textBaseline = 'top'
    else if (Math.sin(ang) < -0.4) ctx.textBaseline = 'bottom'
    else ctx.textBaseline = 'middle'
    if (typeof ctx.fillText === 'function') ctx.fillText(cats[i], lx, ly)
  }
  const progress = chartProgress(opts)
  const swept = clipSweep(ctx, cx, cy, radius * 1.35, -Math.PI / 2, progress)
  const scale = (swept || progress >= 1) ? 1 : progress
  for (let s = 0; s < opts.series.length; s++) {
    const data = opts.series[s].data
    ctx.beginPath()
    for (let i = 0; i < n; i++) {
      const v = data[i] != null ? data[i] : 0
      const rr = radius * Math.max(0, Math.min(1, v / max)) * scale
      const ang = -Math.PI / 2 + Math.PI * 2 * i / n
      const x = cx + Math.cos(ang) * rr
      const y2 = cy + Math.sin(ang) * rr
      if (i === 0) ctx.moveTo(x, y2)
      else ctx.lineTo(x, y2)
    }
    ctx.closePath()
    if (fillArea) fillPath(ctx, withAlpha(opts.series[s].color, 0.22))
    strokePath(ctx, opts.series[s].color, 2)
    for (let i = 0; i < n; i++) {
      const v = data[i] != null ? data[i] : 0
      const rr = radius * Math.max(0, Math.min(1, v / max)) * scale
      const ang = -Math.PI / 2 + Math.PI * 2 * i / n
      const x = cx + Math.cos(ang) * rr
      const y2 = cy + Math.sin(ang) * rr
      ctx.beginPath()
      ctx.arc(x, y2, 3.5, 0, Math.PI * 2, false)
      fillPath(ctx, pal.pointFill)
      strokePath(ctx, opts.series[s].color, 1.5)
    }
  }
  if (swept && typeof ctx.restore === 'function') ctx.restore()
  return emptyHitMap(opts.width, opts.height)
}

function drawPolar(ctx: any, opts: DrawChartOptions, pal: ChartPalette, type: string, titleH: number) {
  const items = opts.pie
  const total = items.reduce((s, it) => s + (it.value! > 0 ? it.value! : 0), 0)
  let y = 8 + titleH
  if (opts.showLegend) {
    y = drawLegend(ctx, items.map((it) => {
      const value = it.value != null ? it.value : 0
      const name = (it.name || '') + '  ' + value + '  ' + percentText(value, total)
      return { name, color: it.color || '#999' }
    }), opts.width, y, pal)
  }
  const cx = opts.width / 2
  const bottom = opts.height
  const cy = y + (bottom - y) / 2
  const box = Math.min(opts.width, bottom - y)
  const maxR = opts.showValue ? box * 0.3 : box * 0.42
  const radius = Math.max(28, maxR)
  if (total <= 0 || items.length === 0) {
    ctx.fillStyle = pal.subText
    ctx.font = '13px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    if (typeof ctx.fillText === 'function') ctx.fillText('暂无数据', cx, cy)
    return
  }

  const rIn = type === 'ring' ? radius * 0.58 : 0
  const maxVal = items.reduce((m, it) => Math.max(m, it.value! > 0 ? it.value! : 0), 0)
  const equalAngle = type === 'rose'
  const unit = equalAngle ? (Math.PI * 2 / items.length) : 0
  let start = -Math.PI / 2
  const slices: { start: number, end: number, mid: number, r: number, item: ChartPieItem, value: number }[] = []

  for (let i = 0; i < items.length; i++) {
    const value = items[i].value! > 0 ? items[i].value! : 0
    const angle = equalAngle ? unit : (value / total * Math.PI * 2)
    const end = start + angle
    const mid = start + angle / 2
    const r = type === 'rose' ? (radius * 0.35 + radius * 0.65 * (maxVal > 0 ? value / maxVal : 0)) : radius
    slices.push({ start, end, mid, r, item: items[i], value })
    start = end
  }

  const progress = chartProgress(opts)
  const origin = -Math.PI / 2
  const sweepEnd = origin + Math.PI * 2 * progress
  for (let i = 0; i < slices.length; i++) {
    const sl = slices[i]
    if (progress <= 0 || sl.start >= sweepEnd) continue
    const end = sl.end < sweepEnd ? sl.end : sweepEnd
    if (end <= sl.start) continue
    ctx.beginPath()
    if (rIn > 0 && type === 'ring') {
      ctx.arc(cx, cy, sl.r, sl.start, end, false)
      ctx.arc(cx, cy, rIn, end, sl.start, true)
      ctx.closePath()
    } else {
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, sl.r, sl.start, end, false)
      ctx.closePath()
    }
    fillPath(ctx, sl.item.color || '#999')
  }

  if (type === 'ring') {
    ctx.beginPath()
    ctx.arc(cx, cy, rIn - 0.5, 0, Math.PI * 2, false)
    fillPath(ctx, pal.bg)
  }

  if (!opts.showValue) return
  const labeled: { start: number, end: number, mid: number, r: number, item: ChartPieItem, value: number }[] = []
  for (let i = 0; i < slices.length; i++) {
    if (progress >= 1 || slices[i].end <= sweepEnd + 0.0001) labeled.push(slices[i])
  }
  if (labeled.length > 0) drawPieLabels(ctx, labeled, total, cx, cy, pal, opts.height)
}

function drawPieLabels(ctx: any, slices: { start: number, end: number, mid: number, r: number, item: ChartPieItem, value: number }[], total: number, cx: number, cy: number, pal: ChartPalette, height: number) {
  const left: PieLabelLayout[] = []
  const right: PieLabelLayout[] = []
  for (let i = 0; i < slices.length; i++) {
    const sl = slices[i]
    const label = (sl.item.name || '') + ' ' + percentText(sl.value, total)
    const cos = Math.cos(sl.mid)
    const sin = Math.sin(sl.mid)
    const x0 = cx + cos * sl.r
    const y0 = cy + sin * sl.r
    const x1 = cx + cos * (sl.r + 10)
    const y1 = cy + sin * (sl.r + 10)
    const side = cos >= 0 ? 1 : -1
    const lab: PieLabelLayout = { side, mid: sl.mid, x0, y0, x1, y1, x2: x1 + side * 18, y2: y1, text: label, color: sl.item.color || pal.subText }
    if (side > 0) right.push(lab)
    else left.push(lab)
  }
  const spread = (list: PieLabelLayout[]) => {
    list.sort((a, b) => a.y2 - b.y2)
    const minGap = 15
    for (let i = 1; i < list.length; i++) {
      if (list[i].y2 - list[i - 1].y2 < minGap) list[i].y2 = list[i - 1].y2 + minGap
    }
    const maxY = height - 8
    if (list.length > 0 && list[list.length - 1].y2 > maxY) {
      list[list.length - 1].y2 = maxY
      for (let i = list.length - 2; i >= 0; i--) {
        if (list[i + 1].y2 - list[i].y2 < minGap) list[i].y2 = list[i + 1].y2 - minGap
      }
    }
    if (list.length > 0 && list[0].y2 < 8) {
      list[0].y2 = 8
      for (let i = 1; i < list.length; i++) {
        if (list[i].y2 - list[i - 1].y2 < minGap) list[i].y2 = list[i - 1].y2 + minGap
      }
    }
  }
  spread(left)
  spread(right)
  const all = left.concat(right)
  ctx.font = '10px sans-serif'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < all.length; i++) {
    const lab = all[i]
    ctx.beginPath()
    ctx.moveTo(lab.x0, lab.y0)
    ctx.lineTo(lab.x1, lab.y1)
    ctx.lineTo(lab.x2, lab.y2)
    strokePath(ctx, lab.color, 1)
    ctx.fillStyle = pal.subText
    ctx.textAlign = lab.side > 0 ? 'left' : 'right'
    if (typeof ctx.fillText === 'function') ctx.fillText(lab.text, lab.x2 + lab.side * 4, lab.y2)
  }
}

function drawNest(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number) {
  const rings = opts.rings.length > 0 ? opts.rings : [{ name: '数据', items: opts.pie }]
  const legendItems: { name: string, color: string }[] = []
  const seen: { [key: string]: boolean } = {}
  for (let r = 0; r < rings.length; r++) {
    for (let i = 0; i < rings[r].items.length; i++) {
      const it = rings[r].items[i]
      const key = it.name || ''
      if (!seen[key]) {
        seen[key] = true
        legendItems.push({ name: key, color: it.color || '#999' })
      }
    }
  }
  let y = 8 + titleH
  if (opts.showLegend) y = drawLegend(ctx, legendItems, opts.width, y, pal)
  const cx = opts.width / 2
  const cy = y + (opts.height - y) / 2
  const maxR = Math.max(30, Math.min(opts.width, opts.height - y) * 0.36)
  const n = Math.max(1, rings.length)
  const ringW = maxR / (n + 0.6)
  for (let r = 0; r < n; r++) {
    const items = rings[r].items
    const total = items.reduce((s, it) => s + (it.value! > 0 ? it.value! : 0), 0)
    const rOut = maxR - r * (ringW + 3)
    const rIn = Math.max(6, rOut - ringW)
    if (total <= 0) continue
    const progress = chartProgress(opts)
    const origin = -Math.PI / 2
    const sweepEnd = origin + Math.PI * 2 * progress
    let start = origin
    for (let i = 0; i < items.length; i++) {
      const value = items[i].value! > 0 ? items[i].value! : 0
      const endFull = start + value / total * Math.PI * 2
      if (progress > 0 && start < sweepEnd) {
        const end = endFull < sweepEnd ? endFull : sweepEnd
        if (end > start) {
          ctx.beginPath()
          ctx.arc(cx, cy, rOut, start, end, false)
          ctx.arc(cx, cy, rIn, end, start, true)
          ctx.closePath()
          fillPath(ctx, items[i].color || '#999')
        }
      }
      start = endFull
    }
  }
  ctx.beginPath()
  ctx.arc(cx, cy, Math.max(4, maxR - n * (ringW + 3) - 2), 0, Math.PI * 2, false)
  fillPath(ctx, pal.bg)
}

function drawProgress(ctx: any, opts: DrawChartOptions, pal: ChartPalette, titleH: number) {
  const items = opts.pie
  const top = 8 + titleH
  const cx = opts.width / 2
  const cy = top + (opts.height - top) / 2
  if (items.length === 0) {
    ctx.fillStyle = pal.subText
    ctx.font = '13px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    if (typeof ctx.fillText === 'function') ctx.fillText('暂无数据', cx, cy)
    return
  }
  // 始终按第一项画 360° 环形进度（arcbar），从 12 点顺时针；不是马蹄仪表盘，也不是横向条
  const item = items[0]
  const max = item.max != null && item.max! > 0 ? item.max! : 100
  const progress = chartProgress(opts)
  const ratio = Math.max(0, Math.min(1, (item.value || 0) / max)) * progress
  const box = Math.min(opts.width, Math.max(80, opts.height - top))
  const lw = Math.max(18, Math.min(28, box * 0.13))
  let radius = box * 0.36
  const maxR = box / 2 - lw / 2 - 8
  if (radius > maxR) radius = maxR
  if (radius < 40) radius = 40
  const color = item.color || '#4c8dff'
  const track = '#d8d8d8'
  const startAng = -Math.PI / 2
  let prevCap: any = null
  try {
    prevCap = ctx.lineCap
  } catch (e) {}
  try {
    ctx.lineCap = 'round'
  } catch (e) {}
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2, false)
  strokePath(ctx, track, lw)
  if (ratio > 0) {
    ctx.beginPath()
    if (ratio >= 1) {
      ctx.arc(cx, cy, radius, 0, Math.PI * 2, false)
    } else {
      ctx.arc(cx, cy, radius, startAng, startAng + Math.PI * 2 * ratio, false)
    }
    strokePath(ctx, color, lw)
  }
  try {
    ctx.lineCap = (prevCap != null && prevCap !== '') ? prevCap : 'butt'
  } catch (e) {}
  ctx.fillStyle = pal.value
  ctx.font = 'bold 32px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (typeof ctx.fillText === 'function') ctx.fillText(String(Math.round(ratio * 100)) + '%', cx, cy)
}

function drawGauge(ctx: any, item: ChartPieItem, pal: ChartPalette, width: number, top: number, height: number) {
  const cx = width / 2
  const cy = top + height * 0.58
  const r = Math.max(36, Math.min(width, height) * 0.32)
  const max = item.max != null && item.max! > 0 ? item.max! : 100
  const ratio = Math.max(0, Math.min(1, (item.value || 0) / max))
  const start = -Math.PI * 0.75
  const span = Math.PI * 1.5
  ctx.beginPath()
  ctx.arc(cx, cy, r, start, start + span, false)
  strokePath(ctx, pal.track, 12)
  ctx.beginPath()
  ctx.arc(cx, cy, r, start, start + span * ratio, false)
  strokePath(ctx, item.color || '#2A63D4', 12)
  ctx.fillStyle = pal.title
  ctx.font = 'bold 22px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (typeof ctx.fillText === 'function') ctx.fillText(percentText(item.value || 0, max), cx, cy - 4)
  ctx.fillStyle = pal.subText
  ctx.font = '12px sans-serif'
  if (typeof ctx.fillText === 'function') ctx.fillText(String(item.name || ''), cx, cy + 20)
}
