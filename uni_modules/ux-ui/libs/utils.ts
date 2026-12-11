/**
 * 移动端常用 JS 工具：防抖/节流、存储（带过期）、金额与手机号格式化、复制、ID 等。
 * 全部基于 uni API 与标准 JS，不引第三方依赖，App / H5 / 微信小程序通用。
 */

export type CancelableFunction = ((...args: any[]) => void) & { cancel: () => void }

/** 防抖：停止触发 wait 毫秒后执行；immediate 为 true 时先执行一次。 */
export function debounce(fn: (...args: any[]) => void, wait: number = 300, immediate: boolean = false): CancelableFunction {
  let timer: number = -1
  let lastArgs: any[] = []
  let callNow = false

  const invoke = () => {
    fn(...lastArgs)
  }

  const wrapped = ((...args: any[]) => {
    lastArgs = args
    callNow = immediate && timer === -1
    if (timer !== -1) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = -1
      if (!immediate) invoke()
    }, wait) as any
    if (callNow) invoke()
  }) as CancelableFunction

  wrapped.cancel = () => {
    if (timer !== -1) {
      clearTimeout(timer)
      timer = -1
    }
    lastArgs = []
  }

  return wrapped
}

/** 节流：wait 毫秒内最多执行一次，trailing 为 true 时补一次尾部调用。 */
export function throttle(fn: (...args: any[]) => void, wait: number = 300, trailing: boolean = true): CancelableFunction {
  let last = 0
  let timer: number = -1
  let lastArgs: any[] = []

  const wrapped = ((...args: any[]) => {
    const now = Date.now()
    lastArgs = args
    if (last === 0 || now - last >= wait) {
      last = now
      fn(...args)
    } else if (trailing && timer === -1) {
      const delay = wait - (now - last)
      timer = setTimeout(() => {
        timer = -1
        last = Date.now()
        fn(...lastArgs)
      }, delay) as any
    }
  }) as CancelableFunction

  wrapped.cancel = () => {
    if (timer !== -1) {
      clearTimeout(timer)
      timer = -1
    }
    last = 0
    lastArgs = []
  }

  return wrapped
}

/** 等待 ms 毫秒，常用于串行动画或轮询间隔。 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), ms)
  })
}

/** 深拷贝：以 JSON 为边界，Date / Map 等特殊对象不适用。 */
export function deepClone<T>(value: T): T {
  if (value == null) return value
  return JSON.parse(JSON.stringify(value)) as T
}

const STORAGE_PREFIX = 'ux.'

interface StoragePayload {
  v: any
  e: number
}

/** 写入缓存，expireSeconds > 0 时到期自动失效。 */
export function setStorage(key: string, value: any, expireSeconds: number = 0): void {
  if (value === undefined) {
    removeStorage(key)
    return
  }
  const payload: StoragePayload = {
    v: value,
    e: expireSeconds > 0 ? Date.now() + expireSeconds * 1000 : 0
  }
  uni.setStorageSync(STORAGE_PREFIX + key, JSON.stringify(payload))
}

/** 读取缓存，过期或解析失败返回 defaultValue。 */
export function getStorage<T = any>(key: string, defaultValue: T | null = null): T | null {
  const raw = uni.getStorageSync(STORAGE_PREFIX + key)
  if (raw == null || raw === '') return defaultValue
  try {
    const payload = JSON.parse(String(raw)) as StoragePayload
    if (payload.e > 0 && Date.now() > payload.e) {
      removeStorage(key)
      return defaultValue
    }
    return payload.v as T
  } catch (e) {
    return defaultValue
  }
}

/** 删除缓存。 */
export function removeStorage(key: string): void {
  uni.removeStorageSync(STORAGE_PREFIX + key)
}

/** 金额格式化（元），默认两位小数。 */
export function formatMoney(amount: number, digits: number = 2): string {
  const n = Number(amount)
  return (isNaN(n) ? 0 : n).toFixed(digits)
}

/** 分转元，常用于接口返回整数金额。 */
export function fenToYuan(fen: number): string {
  return formatMoney(Number(fen) / 100, 2)
}

/** 千分位，例如 12345 -> 12,345。 */
export function formatNumber(value: number): string {
  const n = Number(value)
  if (isNaN(n)) return '0'
  const parts = String(n).split('.')
  const intPart = parts[0]
  let out = ''
  let count = 0
  for (let i = intPart.length - 1; i >= 0; i--) {
    out = intPart.charAt(i) + out
    count++
    if (count % 3 === 0 && i > 0 && intPart.charAt(i - 1) !== '-') out = ',' + out
  }
  return parts.length > 1 ? out + '.' + parts[1] : out
}

/** 手机号脱敏：138****8000。 */
export function maskPhone(phone: string): string {
  const value = String(phone)
  if (value.length !== 11) return value
  return value.slice(0, 3) + '****' + value.slice(7)
}

/** 中国大陆手机号校验。 */
export function isPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(String(phone))
}

/** 生成随机 ID，可用作列表 key、临时文件名。 */
export function randomId(length: number = 12): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let out = ''
  for (let i = 0; i < length; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return out
}

/** 复制文本到剪贴板。 */
export function copyText(text: string): Promise<void> {
  return new Promise((resolve, reject) => {
    uni.setClipboardData({
      data: String(text),
      success: () => resolve(),
      fail: (err: any) => reject(err)
    })
  })
}
