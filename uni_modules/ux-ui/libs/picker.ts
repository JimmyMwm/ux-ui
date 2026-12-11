export type PickerItem = {
  text: string
  value: any
  children?: PickerItem[]
}

export type PickerConfirmEvent = {
  indexs: number[]
  value: any[]
  values: any[]
  texts: string[]
}

export function toPickerItem(raw: any, keyName: string, valueName: string): PickerItem {
  if (raw == null) return { text: '', value: '' }
  if (typeof raw === 'string' || typeof raw === 'number' || typeof raw === 'boolean') {
    return { text: String(raw), value: raw }
  }
  const textRaw = raw[keyName] != null ? raw[keyName] : (raw.text != null ? raw.text : (raw.label != null ? raw.label : raw.name))
  const valueRaw = raw[valueName] != null ? raw[valueName] : (raw.value != null ? raw.value : (raw.code != null ? raw.code : textRaw))
  const item: PickerItem = {
    text: textRaw != null ? String(textRaw) : '',
    value: valueRaw
  }
  const kids = raw.children
  if (Array.isArray(kids) && kids.length > 0) {
    const list: PickerItem[] = []
    for (let i = 0; i < kids.length; i++) list.push(toPickerItem(kids[i], keyName, valueName))
    item.children = list
  }
  return item
}

export function detectCascade(columns: any[], keyName: string, valueName: string): boolean {
  if (!Array.isArray(columns) || columns.length === 0) return false
  const first = columns[0]
  if (Array.isArray(first)) {
    if (first.length === 0) return false
    const item = first[0]
    return item != null && typeof item === 'object' && Array.isArray(item.children)
  }
  return first != null && typeof first === 'object' && (Array.isArray(first.children) || first[keyName] != null || first[valueName] != null || first.name != null || first.text != null)
}

export function toTree(columns: any[], keyName: string, valueName: string): PickerItem[] {
  if (!Array.isArray(columns) || columns.length === 0) return []
  const source = Array.isArray(columns[0]) ? columns[0] : columns
  const tree: PickerItem[] = []
  for (let i = 0; i < source.length; i++) tree.push(toPickerItem(source[i], keyName, valueName))
  return tree
}

export function toIndependentColumns(columns: any[], keyName: string, valueName: string): PickerItem[][] {
  const result: PickerItem[][] = []
  if (!Array.isArray(columns)) return result
  const is2D = columns.length > 0 && Array.isArray(columns[0])
  const source = is2D ? columns : [columns]
  for (let c = 0; c < source.length; c++) {
    const col = source[c] || []
    const items: PickerItem[] = []
    for (let i = 0; i < col.length; i++) items.push(toPickerItem(col[i], keyName, valueName))
    result.push(items)
  }
  return result
}

export function buildCascadeColumns(tree: PickerItem[], indexes: number[]): PickerItem[][] {
  const cols: PickerItem[][] = []
  let current: PickerItem[] | undefined = tree
  let depth = 0
  while (current != null && current.length > 0) {
    cols.push(current)
    const idx = indexes[depth] != null ? indexes[depth] : 0
    const safe = idx >= 0 && idx < current.length ? idx : 0
    const next = current[safe]
    current = next != null && next.children != null && next.children.length > 0 ? next.children : undefined
    depth++
    if (depth > 8) break
  }
  return cols
}

export function clampIndexes(columns: PickerItem[][], indexes: number[]): number[] {
  const next: number[] = []
  for (let i = 0; i < columns.length; i++) {
    const max = columns[i].length
    let idx = indexes[i] != null ? indexes[i] : 0
    if (max <= 0) idx = 0
    else if (idx < 0) idx = 0
    else if (idx >= max) idx = max - 1
    next.push(idx)
  }
  return next
}

export function indexesFromValues(columns: PickerItem[][], values: any[]): number[] {
  const indexes: number[] = []
  for (let i = 0; i < columns.length; i++) {
    const col = columns[i]
    const target = values[i]
    let found = 0
    if (target != null) {
      for (let j = 0; j < col.length; j++) {
        if (col[j].value === target || String(col[j].value) === String(target) || col[j].text === String(target)) {
          found = j
          break
        }
      }
    }
    indexes.push(found)
  }
  return indexes
}

export function cascadeIndexesFromValues(tree: PickerItem[], values: any[]): number[] {
  const indexes: number[] = []
  let current: PickerItem[] | undefined = tree
  let depth = 0
  while (current != null && current.length > 0) {
    const target = values[depth]
    let found = 0
    if (target != null) {
      for (let j = 0; j < current.length; j++) {
        if (current[j].value === target || String(current[j].value) === String(target) || current[j].text === String(target)) {
          found = j
          break
        }
      }
    }
    indexes.push(found)
    const next = current[found]
    current = next != null && next.children != null && next.children.length > 0 ? next.children : undefined
    depth++
    if (depth > 8) break
  }
  return indexes
}

export function resultFromColumns(columns: PickerItem[][], indexes: number[]): PickerConfirmEvent {
  const safe = clampIndexes(columns, indexes)
  const value: any[] = []
  const texts: string[] = []
  for (let i = 0; i < columns.length; i++) {
    const item = columns[i][safe[i]]
    value.push(item != null ? item.value : '')
    texts.push(item != null ? item.text : '')
  }
  return {
    indexs: safe,
    value,
    values: value,
    texts
  }
}
