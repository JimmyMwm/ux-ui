import type { ToastInstance, ToastOptions, ToastType } from './types'

const instances: ToastInstance[] = []

export function registerToast(instance: ToastInstance): void {
  const index = instances.indexOf(instance)
  if (index < 0) instances.push(instance)
}

export function unregisterToast(instance: ToastInstance): void {
  const index = instances.indexOf(instance)
  if (index >= 0) instances.splice(index, 1)
}

export function normalizeToastOptions(options: ToastOptions | string): ToastOptions {
  if (typeof options === 'string') {
    return { title: options, type: 'default', duration: 2000, overlay: false, position: 'center' }
  }
  const title = options.title != null && options.title !== ''
    ? options.title
    : (options.message != null ? String(options.message) : '')
  let type: ToastType = (options.type != null ? options.type : 'default') as ToastType
  if (options.loading === true) type = 'loading'
  const position = options.position === 'top' || options.position === 'bottom' ? options.position : 'center'
  return {
    title,
    type,
    duration: options.duration != null ? options.duration : 2000,
    overlay: options.overlay === true,
    position
  }
}

function fallbackShow(options: ToastOptions): void {
  let icon: 'success' | 'error' | 'loading' | 'none' | 'fail' = 'none'
  if (options.type === 'success') icon = 'success'
  else if (options.type === 'error') icon = 'error'
  else if (options.type === 'loading') icon = 'loading'
  uni.showToast({
    title: options.title != null ? options.title : '',
    icon: icon as any,
    duration: options.duration != null ? options.duration : 2000
  })
}

export function showToast(options: ToastOptions | string): void {
  const normalized = normalizeToastOptions(options)
  if (instances.length > 0) {
    instances[instances.length - 1].show(normalized)
    return
  }
  fallbackShow(normalized)
}

export function hideToast(): void {
  if (instances.length > 0) {
    instances[instances.length - 1].hide()
    return
  }
  uni.hideToast()
}
