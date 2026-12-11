export type TopTipsOptions = {
  title: string
  type?: string
  duration?: number
}

export type TopTipsInstance = {
  show: (options: TopTipsOptions) => void
  hide: () => void
}

const instances: TopTipsInstance[] = []

export function registerTopTips(instance: TopTipsInstance): void {
  if (instances.indexOf(instance) < 0) instances.push(instance)
}

export function unregisterTopTips(instance: TopTipsInstance): void {
  const index = instances.indexOf(instance)
  if (index >= 0) instances.splice(index, 1)
}

export function showTopTips(options: TopTipsOptions | string): void {
  const normalized: TopTipsOptions = typeof options === 'string'
    ? { title: options, type: 'primary', duration: 2000 }
    : {
        title: options.title,
        type: options.type != null ? options.type : 'primary',
        duration: options.duration != null ? options.duration : 2000
      }
  if (instances.length > 0) {
    instances[instances.length - 1].show(normalized)
    return
  }
  uni.showToast({ title: normalized.title, icon: 'none', duration: normalized.duration })
}

export function hideTopTips(): void {
  if (instances.length > 0) {
    instances[instances.length - 1].hide()
  }
}
