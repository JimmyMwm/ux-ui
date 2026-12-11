export type DateTimeMode = 'date' | 'time' | 'datetime' | 'year-month'
export type DateColumnItem = { text: string, value: number }
export type DateColumnFilter = (type: string, values: DateColumnItem[]) => DateColumnItem[]
export type DateColumnFormatter = (type: string, value: number) => string

export function dayCount(start: number, end: number): number {
  const a = Math.min(start, end)
  const b = Math.max(start, end)
  return Math.floor((b - a) / 86400000) + 1
}


function isValidDate(d: Date): boolean {
  return d instanceof Date && !isNaN(d.getTime())
}

export function parseDateValue(value: any, mode: string): Date {
  const now = new Date()
  if (value == null || value === '') return now
  if (typeof value === 'number') {
    const d = new Date(value)
    return isValidDate(d) ? d : now
  }
  if (value instanceof Date) return isValidDate(value) ? value : now
  const raw = String(value).trim()
  if (mode === 'time' || /^\d{1,2}:\d{1,2}(:\d{1,2})?$/.test(raw)) {
    const parts = raw.split(':')
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Number(parts[0] || 0), Number(parts[1] || 0), Number(parts[2] || 0))
    return isValidDate(d) ? d : now
  }
  const normalized = raw.replace(/\//g, '-').replace('T', ' ')
  const segs = normalized.split(/[- :]/)
  const y = Number(segs[0])
  const m = Number(segs[1] || 1) - 1
  const day = Number(segs[2] || 1)
  const h = Number(segs[3] || 0)
  const min = Number(segs[4] || 0)
  const s = Number(segs[5] || 0)
  const d = new Date(y, m, day, h, min, s)
  return isValidDate(d) ? d : now
}

export function pad2(n: number): string {
  return n < 10 ? '0' + n : String(n)
}

export function formatDate(date: Date, mode: string): string {
  const y = date.getFullYear()
  const m = pad2(date.getMonth() + 1)
  const d = pad2(date.getDate())
  const h = pad2(date.getHours())
  const min = pad2(date.getMinutes())
  if (mode === 'time') return h + ':' + min
  if (mode === 'year-month') return y + '-' + m
  if (mode === 'datetime') return y + '-' + m + '-' + d + ' ' + h + ':' + min
  return y + '-' + m + '-' + d
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function clampDate(date: Date, minDate?: Date | null, maxDate?: Date | null): Date {
  let t = date.getTime()
  if (minDate != null && t < minDate.getTime()) t = minDate.getTime()
  if (maxDate != null && t > maxDate.getTime()) t = maxDate.getTime()
  return new Date(t)
}

export function defaultMinDate(): Date {
  const now = new Date()
  return new Date(now.getFullYear() - 10, 0, 1, 0, 0, 0)
}

export function defaultMaxDate(): Date {
  const now = new Date()
  return new Date(now.getFullYear() + 10, 11, 31, 23, 59, 59)
}

export function rangeNumbers(start: number, end: number): number[] {
  const list: number[] = []
  if (end < start) return list
  for (let i = start; i <= end; i++) list.push(i)
  return list
}

export function buildDateColumns(current: Date, mode: string, minDate: Date, maxDate: Date, filter?: DateColumnFilter | null, formatter?: DateColumnFormatter | null): { columns: DateColumnItem[][], indexes: number[] } {
  const y = current.getFullYear()
  const mon = current.getMonth() + 1
  const day = current.getDate()
  const hour = current.getHours()
  const minute = current.getMinutes()
  const minY = minDate.getFullYear()
  const maxY = maxDate.getFullYear()
  const years = rangeNumbers(minY, maxY)

  const sameMinYear = y === minY
  const sameMaxYear = y === maxY
  const minMonth = sameMinYear ? minDate.getMonth() + 1 : 1
  const maxMonth = sameMaxYear ? maxDate.getMonth() + 1 : 12
  const months = rangeNumbers(minMonth, maxMonth)

  const sameMinMonth = sameMinYear && mon === minMonth
  const sameMaxMonth = sameMaxYear && mon === maxMonth
  const dim = daysInMonth(y, mon)
  const minDay = sameMinMonth ? minDate.getDate() : 1
  const maxDay = sameMaxMonth ? Math.min(maxDate.getDate(), dim) : dim
  const days = rangeNumbers(minDay, maxDay)

  const hours = rangeNumbers(0, 23)
  const minutes = rangeNumbers(0, 59)

  const labelOf = (type: string, n: number, suffix: string) => {
    if (formatter != null) {
      const custom = formatter(type, n)
      if (custom != null && custom !== '') return custom
    }
    if (type === 'year') return String(n) + suffix
    return pad2(n) + suffix
  }
  const applyFilter = (type: string, col: DateColumnItem[]) => {
    if (filter == null) return col
    const next = filter(type, col)
    return next != null && next.length > 0 ? next : col
  }
  const yearCol = applyFilter('year', years.map((n) => ({ text: labelOf('year', n, '年'), value: n })))
  const monthCol = applyFilter('month', months.map((n) => ({ text: labelOf('month', n, '月'), value: n })))
  const dayCol = applyFilter('day', days.map((n) => ({ text: labelOf('day', n, '日'), value: n })))
  const hourCol = applyFilter('hour', hours.map((n) => ({ text: labelOf('hour', n, '时'), value: n })))
  const minuteCol = applyFilter('minute', minutes.map((n) => ({ text: labelOf('minute', n, '分'), value: n })))

  const idxOf = (arr: { value: number }[], value: number) => {
    const i = arr.findIndex((it) => it.value === value)
    return i >= 0 ? i : 0
  }

  if (mode === 'time') {
    return { columns: [hourCol, minuteCol], indexes: [idxOf(hourCol, hour), idxOf(minuteCol, minute)] }
  }
  if (mode === 'year-month') {
    return { columns: [yearCol, monthCol], indexes: [idxOf(yearCol, y), idxOf(monthCol, mon)] }
  }
  if (mode === 'datetime') {
    return {
      columns: [yearCol, monthCol, dayCol, hourCol, minuteCol],
      indexes: [idxOf(yearCol, y), idxOf(monthCol, mon), idxOf(dayCol, day), idxOf(hourCol, hour), idxOf(minuteCol, minute)]
    }
  }
  return {
    columns: [yearCol, monthCol, dayCol],
    indexes: [idxOf(yearCol, y), idxOf(monthCol, mon), idxOf(dayCol, day)]
  }
}

export function dateFromValues(values: any[], mode: string, fallback: Date): Date {
  if (mode === 'time') {
    return new Date(fallback.getFullYear(), fallback.getMonth(), fallback.getDate(), Number(values[0] || 0), Number(values[1] || 0), 0)
  }
  const y = Number(values[0])
  const m = Number(values[1])
  if (mode === 'year-month') return new Date(y, m - 1, 1, 0, 0, 0)
  const d = Number(values[2] || 1)
  if (mode === 'datetime') return new Date(y, m - 1, d, Number(values[3] || 0), Number(values[4] || 0), 0)
  return new Date(y, m - 1, d, 0, 0, 0)
}

export function modelOutput(date: Date, mode: string): number | string {
  if (mode === 'time') return formatDate(date, 'time')
  return date.getTime()
}

export type CalendarDay = {
  date: number
  year: number
  month: number
  day: number
  text: string
  current: boolean
  disabled: boolean
  today: boolean
  selected: boolean
  range: boolean
  start: boolean
  end: boolean
}

export function buildMonthCells(year: number, month: number, weekStart: number, minDate: Date | null, maxDate: Date | null, selected: number[], rangeMode: boolean): CalendarDay[] {
  const first = new Date(year, month - 1, 1)
  const firstWeek = first.getDay()
  const offset = (firstWeek - weekStart + 7) % 7
  const dim = daysInMonth(year, month)
  const prevDim = daysInMonth(year, month - 1)
  const today = startOfDay(new Date()).getTime()
  const minT = minDate != null ? startOfDay(minDate).getTime() : null
  const maxT = maxDate != null ? startOfDay(maxDate).getTime() : null
  let startT = selected[0] != null ? startOfDay(new Date(selected[0])).getTime() : 0
  let endT = selected[1] != null ? startOfDay(new Date(selected[1])).getTime() : 0
  if (rangeMode && startT && endT && endT < startT) {
    const tmp = startT
    startT = endT
    endT = tmp
  }
  const cells: CalendarDay[] = []
  const total = 42
  for (let i = 0; i < total; i++) {
    let y = year
    let m = month
    let d = i - offset + 1
    let current = true
    if (d <= 0) {
      current = false
      d = prevDim + d
      m = month - 1
      if (m < 1) { m = 12; y = year - 1 }
    } else if (d > dim) {
      current = false
      d = d - dim
      m = month + 1
      if (m > 12) { m = 1; y = year + 1 }
    }
    const time = new Date(y, m - 1, d).getTime()
    const disabled = !current || (minT != null && time < minT) || (maxT != null && time > maxT)
    let selectedDay = false
    if (current) {
      if (rangeMode) selectedDay = (startT > 0 && time === startT) || (endT > 0 && time === endT)
      else {
        for (let s = 0; s < selected.length; s++) {
          if (startOfDay(new Date(selected[s])).getTime() === time) {
            selectedDay = true
            break
          }
        }
      }
    }
    const inRange = current && rangeMode && startT > 0 && endT > 0 && time >= startT && time <= endT
    cells.push({
      date: time,
      year: y,
      month: m,
      day: d,
      text: String(d),
      current,
      disabled,
      today: time === today,
      selected: !!selectedDay,
      range: !!inRange && !selectedDay,
      start: !!(current && rangeMode && startT > 0 && time === startT),
      end: !!(current && rangeMode && endT > 0 && time === endT)
    })
  }
  return cells
}

export const WEEK_LABELS_SUN = ['日', '一', '二', '三', '四', '五', '六']

export function weekLabels(weekStart: number): string[] {
  const labels: string[] = []
  for (let i = 0; i < 7; i++) labels.push(WEEK_LABELS_SUN[(i + weekStart) % 7])
  return labels
}

/** 统一转成 Date：支持 Date、毫秒时间戳、10 位秒时间戳、日期字符串。 */
export function toDateTime(value?: any): Date {
  if (value == null || value === '') return new Date()
  if (value instanceof Date) return isValidDate(value) ? value : new Date()
  if (typeof value === 'number') {
    return new Date(value < 100000000000 ? value * 1000 : value)
  }
  const raw = String(value).trim()
  if (raw.indexOf('-') < 0 && raw.indexOf(':') < 0 && raw.indexOf('/') < 0) {
    const num = Number(raw)
    if (!isNaN(num)) return new Date(num < 100000000000 ? num * 1000 : num)
  }
  return parseDateValue(raw, 'datetime')
}

/**
 * 按模板格式化时间。
 * 支持 YYYY / MM / DD / HH / mm / ss，以及不补零的 M / D / H / m / s。
 * 默认输出 2024-01-06 09:05:00。
 */
export function formatDateTime(value?: any, pattern: string = 'YYYY-MM-DD HH:mm:ss'): string {
  const d = toDateTime(value)
  const map: Record<string, string> = {
    YYYY: String(d.getFullYear()),
    MM: pad2(d.getMonth() + 1),
    DD: pad2(d.getDate()),
    HH: pad2(d.getHours()),
    mm: pad2(d.getMinutes()),
    ss: pad2(d.getSeconds()),
    M: String(d.getMonth() + 1),
    D: String(d.getDate()),
    H: String(d.getHours()),
    m: String(d.getMinutes()),
    s: String(d.getSeconds())
  }
  const keys = ['YYYY', 'MM', 'DD', 'HH', 'mm', 'ss', 'M', 'D', 'H', 'm', 's']
  let out = pattern
  for (let i = 0; i < keys.length; i++) out = out.split(keys[i]).join(map[keys[i]])
  return out
}

/**
 * 相对时间：刚刚 / 12分钟前 / 3小时前 / 昨天 09:30 / 5天前 / 01-06 09:30。
 * now 可传入固定时间，方便测试。
 */
export function formatTimeAgo(value: any, now: number = Date.now()): string {
  const time = toDateTime(value).getTime()
  const diff = now - time
  if (diff < 0) return formatDateTime(time, 'YYYY-MM-DD HH:mm')
  const minute = 60000
  if (diff < minute) return '刚刚'
  if (diff < 60 * minute) return Math.floor(diff / minute) + '分钟前'
  if (diff < 24 * 60 * minute) return Math.floor(diff / (60 * minute)) + '小时前'
  const days = Math.floor(diff / (24 * 60 * minute))
  if (days === 1) return '昨天 ' + formatDateTime(time, 'HH:mm')
  if (days < 7) return days + '天前'
  if (formatDateTime(time, 'YYYY') === formatDateTime(now, 'YYYY')) return formatDateTime(time, 'MM-DD HH:mm')
  return formatDateTime(time, 'YYYY-MM-DD')
}

/**
 * 时长格式化。
 * clock 风格：3725 -> 01:02:05，65 -> 01:05；
 * text 风格：3725 -> 1小时2分，65 -> 1分5秒。
 */
export function formatDuration(seconds: number, style: 'clock' | 'text' = 'clock'): string {
  let rest = Math.max(0, Math.floor(Number(seconds) || 0))
  const h = Math.floor(rest / 3600)
  rest = rest % 3600
  const m = Math.floor(rest / 60)
  const s = rest % 60
  if (style === 'text') {
    if (h > 0) return h + '小时' + (m > 0 ? m + '分' : '')
    if (m > 0) return m + '分' + (s > 0 ? s + '秒' : '')
    return s + '秒'
  }
  if (h > 0) return pad2(h) + ':' + pad2(m) + ':' + pad2(s)
  return pad2(m) + ':' + pad2(s)
}

/** 星期：周一 / 周日。 */
export function formatWeek(value?: any): string {
  const d = toDateTime(value)
  return '周' + WEEK_LABELS_SUN[d.getDay()]
}

/** 是否同一天。 */
export function isSameDay(a: any, b: any): boolean {
  const da = toDateTime(a)
  const db = toDateTime(b)
  return da.getFullYear() === db.getFullYear() && da.getMonth() === db.getMonth() && da.getDate() === db.getDate()
}
