const endAt: Record<string, number> = {}

export function startCodeTimer(key: string, seconds: number): number {
  if (key === '') return seconds
  const end = Date.now() + Math.max(0, seconds) * 1000
  endAt[key] = end
  return seconds
}

export function remainingCodeTime(key: string): number {
  if (key === '' || endAt[key] == null) return 0
  const left = Math.ceil((endAt[key] - Date.now()) / 1000)
  if (left <= 0) {
    delete endAt[key]
    return 0
  }
  return left
}

export function clearCodeTimer(key: string): void {
  if (key !== '' && endAt[key] != null) delete endAt[key]
}
