import { ref } from 'vue'

/** Count of open u-popup layers. Docs phone preview disables CSS transform while > 0
 * because transform breaks position:fixed + picker-view indicator alignment (vapor has no Teleport).
 */
export const uxPopupOpenCount = ref(0)

/** When true (docs phone preview), u-popup uses position:absolute to stay inside phone-inner. */
export const uxPopupContainAbsolute = ref(false)

export function lockUxPopupLayer() {
  uxPopupOpenCount.value = uxPopupOpenCount.value + 1
}

export function unlockUxPopupLayer() {
  const n = uxPopupOpenCount.value - 1
  uxPopupOpenCount.value = n > 0 ? n : 0
}
