export type LoadingPopupInstance = {
  show: (title?: string) => void
  hide: () => void
}

const instances: LoadingPopupInstance[] = []

export function registerLoadingPopup(instance: LoadingPopupInstance): void {
  if (instances.indexOf(instance) < 0) instances.push(instance)
}

export function unregisterLoadingPopup(instance: LoadingPopupInstance): void {
  const index = instances.indexOf(instance)
  if (index >= 0) instances.splice(index, 1)
}

export function showLoadingPopup(title?: string): void {
  if (instances.length > 0) {
    instances[instances.length - 1].show(title)
    return
  }
  uni.showLoading({ title: title != null ? title : '加载中', mask: true })
}

export function hideLoadingPopup(): void {
  if (instances.length > 0) {
    instances[instances.length - 1].hide()
    return
  }
  uni.hideLoading()
}
