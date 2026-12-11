/**
 * 公历转农历，覆盖 1900-01-31 至 2100-12-31。
 * 数据与换算是公开农历历法，不是第三方组件源码。
 */

const LUNAR_INFO: number[] = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x16a95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06aa0, 0x1a6c4, 0x0aae0,
  0x092e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520
]

const MONTHS = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']
const DAYS = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十', '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十']

function info(year: number): number {
  const i = year - 1900
  if (i < 0 || i >= LUNAR_INFO.length) return 0
  return LUNAR_INFO[i]
}

function leapMonth(year: number): number {
  return info(year) & 0xf
}

function leapDays(year: number): number {
  if (leapMonth(year) === 0) return 0
  return (info(year) & 0x10000) !== 0 ? 30 : 29
}

function monthDays(year: number, month: number): number {
  return (info(year) & (0x10000 >> month)) !== 0 ? 30 : 29
}

function yearDays(year: number): number {
  let sum = 348
  for (let i = 0x8000; i > 0x8; i >>= 1) {
    if ((info(year) & i) !== 0) sum += 1
  }
  return sum + leapDays(year)
}

export type LunarInfo = {
  year: number
  month: number
  day: number
  leap: boolean
  monthText: string
  dayText: string
  text: string
}

export function solarToLunar(year: number, month: number, day: number): LunarInfo | null {
  if (year < 1900 || year > 2100) return null
  if (year === 1900 && (month < 1 || (month === 1 && day < 31))) return null
  const base = Date.UTC(1900, 0, 31)
  const cur = Date.UTC(year, month - 1, day)
  let offset = Math.floor((cur - base) / 86400000)
  if (offset < 0) return null
  let lunarYear = 1900
  while (lunarYear < 2101) {
    const yd = yearDays(lunarYear)
    if (offset < yd) break
    offset -= yd
    lunarYear += 1
  }
  const leap = leapMonth(lunarYear)
  let i = 1
  let isLeap = false
  let temp = 0
  while (i < 13 && offset >= 0) {
    if (leap > 0 && i === leap + 1 && !isLeap) {
      i -= 1
      isLeap = true
      temp = leapDays(lunarYear)
    } else {
      temp = monthDays(lunarYear, i)
    }
    if (isLeap && i === leap + 1) isLeap = false
    offset -= temp
    i += 1
  }
  if (offset === 0 && leap > 0 && i === leap + 1) {
    if (isLeap) isLeap = false
    else {
      isLeap = true
      i -= 1
    }
  }
  if (offset < 0) {
    offset += temp
    i -= 1
  }
  const lunarMonth = i
  const lunarDay = offset + 1
  const monthIndex = Math.max(0, Math.min(11, lunarMonth - 1))
  const monthText = (isLeap ? '闰' : '') + MONTHS[monthIndex] + '月'
  const dayText = DAYS[Math.max(0, Math.min(29, lunarDay - 1))]
  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    leap: isLeap,
    monthText,
    dayText,
    text: lunarDay === 1 ? monthText : dayText
  }
}

export function lunarText(year: number, month: number, day: number): string {
  const item = solarToLunar(year, month, day)
  if (item == null) return ''
  return item.text
}
