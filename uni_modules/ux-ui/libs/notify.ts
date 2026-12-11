export type NotifyOptions = {
  message?: string
  title?: string
  type?: string
  duration?: number
  color?: string
  bgColor?: string
  safeAreaInsetTop?: boolean
}

export type NotifyInstance = {
  show: (options: NotifyOptions) => void
  hide: () => void
}

const instances: NotifyInstance[] = []

export function registerNotify(instance: NotifyInstance): void {
  if (instances.indexOf(instance) < 0) instances.push(instance)
}

export function unregisterNotify(instance: NotifyInstance): void {
  const index = instances.indexOf(instance)
  if (index >= 0) instances.splice(index, 1)
}

function normalize(options: NotifyOptions | string): NotifyOptions {
  if (typeof options === 'string') {
    return { message: options, type: 'primary', duration: 3000, safeAreaInsetTop: true }
  }
  const message = options.message != null && options.message !== '' ? options.message : (options.title != null ? options.title : '')
  return {
    message,
    title: options.title,
    type: options.type != null ? options.type : 'primary',
    duration: options.duration != null ? options.duration : 3000,
    color: options.color,
    bgColor: options.bgColor,
    safeAreaInsetTop: options.safeAreaInsetTop !== false
  }
}

export function showNotify(options: NotifyOptions | string): void {
  const normalized = normalize(options)
  if (instances.length > 0) {
    instances[instances.length - 1].show(normalized)
    return
  }
  const title = normalized.message != null ? normalized.message : ''
  uni.showToast({ title: title, icon: 'none', duration: normalized.duration != null ? normalized.duration : 3000 })
}

export function hideNotify(): void {
  if (instances.length > 0) {
    instances[instances.length - 1].hide()
  }
}
