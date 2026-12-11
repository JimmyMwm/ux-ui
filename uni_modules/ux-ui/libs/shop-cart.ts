/**
 * 实战「商品列表 / 购物车 / 确认下单」共用业务逻辑。
 *
 * 拷贝 uni_modules/ux-ui 到自己的项目后，页面里这样用：
 *
 *   import {
 *     shopGoods, cartItems,
 *     openSkuForAdd, openSkuForEdit, confirmSku, pickSku,
 *     addToCart, changeCartSpec, setCartQty, removeCartItem,
 *     openCartDelete, confirmCartDelete, cancelCartDelete,
 *     orderGoods, cartTotal, cartCheckoutText
 *   } from '@/uni_modules/ux-ui/libs/shop-cart.ts'
 *
 * 列表加购、购物车改规格、数量为 0 的删除确认，都走这一份状态。
 */
import { ref, computed } from 'vue'

export const shopCateList = ['全部', '数码', '生活', '服饰']

export const shopGoods = [
  { id: 'c1', title: '无线降噪耳机 Pro', sku: '珍珠白 · 充电盒', price: 899, sales: '2.1万', tags: ['热卖', '包邮'], cate: 'digital', src: '/static/ux-ui/album-1.png' },
  { id: 'c2', title: '极简保温杯 500ml', sku: '雾霭蓝', price: 129, sales: '8600', tags: ['新品'], cate: 'life', src: '/static/ux-ui/album-2.png' },
  { id: 'c3', title: '纯棉短袖 T 恤', sku: '米白 / M', price: 79, sales: '1.5万', tags: ['包邮'], cate: 'apparel', src: '/static/ux-ui/album-3.png' },
  { id: 'c4', title: '便携蓝牙音箱', sku: '石墨黑', price: 259, sales: '6400', tags: ['热卖'], cate: 'digital', src: '/static/ux-ui/album-4.png' },
  { id: 'c5', title: '亚麻休闲衬衫', sku: '米白 / M', price: 129, sales: '3200', tags: ['新品', '包邮'], cate: 'apparel', src: '/static/ux-ui/swiper-1.png' },
  { id: 'c6', title: '手冲咖啡套装', sku: '原木色', price: 199, sales: '2100', tags: ['包邮'], cate: 'life', src: '/static/ux-ui/swiper-2.png' },
  { id: 'c7', title: '智能手表 S3', sku: '星空黑 · 运动表带', price: 1299, sales: '9800', tags: ['热卖'], cate: 'digital', src: '/static/ux-ui/album-1.png' },
  { id: 'c8', title: '香薰蜡烛礼盒', sku: '雪松 / 三件套', price: 89, sales: '4300', tags: ['新品'], cate: 'life', src: '/static/ux-ui/album-2.png' },
  { id: 'c9', title: '针织开衫', sku: '燕麦色 / L', price: 159, sales: '2700', tags: ['包邮'], cate: 'apparel', src: '/static/ux-ui/album-3.png' },
  { id: 'c10', title: '磁吸充电宝 10000mAh', sku: '银色', price: 169, sales: '1.1万', tags: ['热卖', '包邮'], cate: 'digital', src: '/static/ux-ui/album-4.png' },
  { id: 'c11', title: '纯棉毛巾三件套', sku: '雾灰', price: 69, sales: '5400', tags: ['包邮'], cate: 'life', src: '/static/ux-ui/swiper-1.png' },
  { id: 'c12', title: '直筒牛仔裤', sku: '浅蓝 / 30', price: 189, sales: '6100', tags: ['热卖'], cate: 'apparel', src: '/static/ux-ui/swiper-2.png' },
  { id: 'c13', title: 'Type-C 快充线', sku: '1.5m · 编织', price: 39, sales: '2.8万', tags: ['包邮'], cate: 'digital', src: '/static/ux-ui/album-1.png' },
  { id: 'c14', title: '桌面收纳盒', sku: '原木色', price: 59, sales: '1900', tags: ['新品'], cate: 'life', src: '/static/ux-ui/album-2.png' },
  { id: 'c15', title: '运动卫衣', sku: '碳灰 / L', price: 199, sales: '4800', tags: ['新品', '包邮'], cate: 'apparel', src: '/static/ux-ui/album-3.png' },
  { id: 'c16', title: '无线鼠标', sku: '静音按键', price: 99, sales: '7300', tags: ['热卖'], cate: 'digital', src: '/static/ux-ui/album-4.png' },
  { id: 'c17', title: '护眼台灯', sku: '暖光 · 触控', price: 229, sales: '3600', tags: ['包邮'], cate: 'life', src: '/static/ux-ui/swiper-1.png' },
  { id: 'c18', title: '休闲短裤', sku: '卡其 / L', price: 99, sales: '2500', tags: ['包邮'], cate: 'apparel', src: '/static/ux-ui/swiper-2.png' },
  { id: 'c19', title: '机械键盘 87 键', sku: '茶轴 · 白光', price: 349, sales: '4100', tags: ['热卖'], cate: 'digital', src: '/static/ux-ui/album-1.png' },
  { id: 'c20', title: '便携折叠水杯', sku: '雾霭蓝', price: 49, sales: '1600', tags: ['新品'], cate: 'life', src: '/static/ux-ui/album-2.png' },
  { id: 'c21', title: '纯色棒球帽', sku: '米白', price: 69, sales: '3300', tags: ['包邮'], cate: 'apparel', src: '/static/ux-ui/album-3.png' },
  { id: 'c22', title: '显示器支架', sku: '气压臂', price: 259, sales: '1400', tags: ['包邮'], cate: 'digital', src: '/static/ux-ui/album-4.png' },
  { id: 'c23', title: '香薰加湿器', sku: '500ml', price: 139, sales: '2800', tags: ['新品', '包邮'], cate: 'life', src: '/static/ux-ui/swiper-1.png' },
  { id: 'c24', title: '羊毛围巾', sku: '燕麦色', price: 129, sales: '2200', tags: ['热卖'], cate: 'apparel', src: '/static/ux-ui/swiper-2.png' }
] as any[]

export const findShopGoods = (id: string): any => {
  for (let i = 0; i < shopGoods.length; i++) {
    if (shopGoods[i].id === id) return shopGoods[i]
  }
  return null
}

export const shopTagType = (tag: string): string => {
  if (tag === '热卖') return 'error'
  if (tag === '新品') return 'primary'
  return 'success'
}

export const shopSpecTable = [
  { id: 'c1', groups: [
    { name: '颜色', options: [{ text: '珍珠白', add: 0 }, { text: '石墨黑', add: 0 }, { text: '雾霭蓝', add: 30 }] },
    { name: '套装', options: [{ text: '充电盒', add: 0 }, { text: '充电盒+保护套', add: 49 }] }
  ]},
  { id: 'c2', groups: [
    { name: '颜色', options: [{ text: '雾霭蓝', add: 0 }, { text: '米白', add: 0 }, { text: '石墨黑', add: 0 }] },
    { name: '容量', options: [{ text: '500ml', add: 0 }, { text: '750ml', add: 30 }] }
  ]},
  { id: 'c3', groups: [
    { name: '颜色', options: [{ text: '米白', add: 0 }, { text: '雾霭蓝', add: 0 }, { text: '碳灰', add: 0 }] },
    { name: '尺码', options: [{ text: 'S', add: 0 }, { text: 'M', add: 0 }, { text: 'L', add: 0 }, { text: 'XL', add: 0 }] }
  ]},
  { id: 'c4', groups: [
    { name: '颜色', options: [{ text: '石墨黑', add: 0 }, { text: '珍珠白', add: 0 }, { text: '红色', add: 0 }] },
    { name: '规格', options: [{ text: '标准版', add: 0 }, { text: '便携包套装', add: 29 }] }
  ]},
  { id: 'c5', groups: [
    { name: '颜色', options: [{ text: '米白', add: 0 }, { text: '燕麦色', add: 0 }, { text: '雾蓝', add: 0 }] },
    { name: '尺码', options: [{ text: 'S', add: 0 }, { text: 'M', add: 0 }, { text: 'L', add: 0 }, { text: 'XL', add: 0 }] }
  ]},
  { id: 'c6', groups: [
    { name: '颜色', options: [{ text: '原木色', add: 0 }, { text: '雾灰', add: 0 }] },
    { name: '套装', options: [{ text: '基础款', add: 0 }, { text: '滤杯+分享壶', add: 40 }] }
  ]},
  { id: 'c7', groups: [
    { name: '颜色', options: [{ text: '星空黑', add: 0 }, { text: '银色', add: 0 }] },
    { name: '表带', options: [{ text: '运动表带', add: 0 }, { text: '米兰尼斯', add: 80 }] }
  ]},
  { id: 'c8', groups: [
    { name: '香味', options: [{ text: '雪松', add: 0 }, { text: '柑橘', add: 0 }, { text: '海盐', add: 0 }] },
    { name: '规格', options: [{ text: '三件套', add: 0 }, { text: '五件套', add: 30 }] }
  ]},
  { id: 'c9', groups: [
    { name: '颜色', options: [{ text: '燕麦色', add: 0 }, { text: '米白', add: 0 }, { text: '碳灰', add: 0 }] },
    { name: '尺码', options: [{ text: 'M', add: 0 }, { text: 'L', add: 0 }, { text: 'XL', add: 0 }] }
  ]},
  { id: 'c10', groups: [
    { name: '颜色', options: [{ text: '银色', add: 0 }, { text: '石墨黑', add: 0 }] },
    { name: '容量', options: [{ text: '10000mAh', add: 0 }, { text: '20000mAh', add: 50 }] }
  ]},
  { id: 'c11', groups: [
    { name: '颜色', options: [{ text: '雾灰', add: 0 }, { text: '米白', add: 0 }, { text: '雾蓝', add: 0 }] },
    { name: '规格', options: [{ text: '三件套', add: 0 }, { text: '五件套', add: 20 }] }
  ]},
  { id: 'c12', groups: [
    { name: '颜色', options: [{ text: '浅蓝', add: 0 }, { text: '深蓝', add: 0 }] },
    { name: '尺码', options: [{ text: '28', add: 0 }, { text: '30', add: 0 }, { text: '32', add: 0 }, { text: '34', add: 0 }] }
  ]},
  { id: 'c13', groups: [
    { name: '颜色', options: [{ text: '黑色', add: 0 }, { text: '白色', add: 0 }] },
    { name: '长度', options: [{ text: '1m', add: 0 }, { text: '1.5m', add: 10 }, { text: '2m', add: 20 }] }
  ]},
  { id: 'c14', groups: [
    { name: '颜色', options: [{ text: '原木色', add: 0 }, { text: '雾灰', add: 0 }] },
    { name: '规格', options: [{ text: '标准', add: 0 }, { text: '带盖', add: 15 }] }
  ]},
  { id: 'c15', groups: [
    { name: '颜色', options: [{ text: '碳灰', add: 0 }, { text: '米白', add: 0 }, { text: '藏青', add: 0 }] },
    { name: '尺码', options: [{ text: 'M', add: 0 }, { text: 'L', add: 0 }, { text: 'XL', add: 0 }] }
  ]},
  { id: 'c16', groups: [
    { name: '颜色', options: [{ text: '黑色', add: 0 }, { text: '白色', add: 0 }, { text: '雾蓝', add: 0 }] },
    { name: '规格', options: [{ text: '静音按键', add: 0 }, { text: '充电款', add: 20 }] }
  ]},
  { id: 'c17', groups: [
    { name: '颜色', options: [{ text: '白色', add: 0 }, { text: '原木色', add: 0 }] },
    { name: '规格', options: [{ text: '暖光触控', add: 0 }, { text: '入座感应', add: 40 }] }
  ]},
  { id: 'c18', groups: [
    { name: '颜色', options: [{ text: '卡其', add: 0 }, { text: '雾蓝', add: 0 }, { text: '碳灰', add: 0 }] },
    { name: '尺码', options: [{ text: 'M', add: 0 }, { text: 'L', add: 0 }, { text: 'XL', add: 0 }] }
  ]},
  { id: 'c19', groups: [
    { name: '轴体', options: [{ text: '茶轴', add: 0 }, { text: '红轴', add: 0 }, { text: '青轴', add: 0 }] },
    { name: '灯光', options: [{ text: '白光', add: 0 }, { text: 'RGB', add: 30 }] }
  ]},
  { id: 'c20', groups: [
    { name: '颜色', options: [{ text: '雾霭蓝', add: 0 }, { text: '米白', add: 0 }, { text: '石墨黑', add: 0 }] },
    { name: '容量', options: [{ text: '350ml', add: 0 }, { text: '500ml', add: 10 }] }
  ]},
  { id: 'c21', groups: [
    { name: '颜色', options: [{ text: '米白', add: 0 }, { text: '碳灰', add: 0 }, { text: '藏青', add: 0 }] },
    { name: '规格', options: [{ text: '均码', add: 0 }, { text: '可调节', add: 0 }] }
  ]},
  { id: 'c22', groups: [
    { name: '颜色', options: [{ text: '黑色', add: 0 }, { text: '银色', add: 0 }] },
    { name: '规格', options: [{ text: '气压臂', add: 0 }, { text: '双臂', add: 80 }] }
  ]},
  { id: 'c23', groups: [
    { name: '颜色', options: [{ text: '白色', add: 0 }, { text: '原木色', add: 0 }] },
    { name: '容量', options: [{ text: '500ml', add: 0 }, { text: '1L', add: 30 }] }
  ]},
  { id: 'c24', groups: [
    { name: '颜色', options: [{ text: '燕麦色', add: 0 }, { text: '米白', add: 0 }, { text: '碳灰', add: 0 }] },
    { name: '规格', options: [{ text: '标准', add: 0 }, { text: '加长', add: 20 }] }
  ]}
] as any[]

export const shopSpecsOf = (id: string): any[] => {
  for (let i = 0; i < shopSpecTable.length; i++) {
    if (shopSpecTable[i].id === id) return shopSpecTable[i].groups
  }
  const fallback: any[] = [
    { name: '规格', options: [{ text: '标准', add: 0 }, { text: '升级款', add: 20 }] }
  ]
  return fallback
}

export const splitSkuParts = (sku: string): string[] => {
  const out: string[] = []
  let cur = ''
  const raw = String(sku)
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charAt(i)
    if (ch === '·' || ch === '/' || ch === '|') {
      const part = cur.trim()
      if (part !== '') out.push(part)
      cur = ''
    } else {
      cur += ch
    }
  }
  const last = cur.trim()
  if (last !== '') out.push(last)
  return out
}

/** 按已有规格文案匹配各组选中项，匹配不到则为 -1（需手选） */
export const matchSkuSelection = (id: string, sku: string): number[] => {
  const groups = shopSpecsOf(id)
  const parts = splitSkuParts(sku)
  const sel: number[] = []
  for (let gi = 0; gi < groups.length; gi++) {
    let idx = -1
    const opts = groups[gi].options
    for (let oi = 0; oi < opts.length; oi++) {
      const text = String(opts[oi].text)
      for (let p = 0; p < parts.length; p++) {
        if (parts[p] === text) idx = oi
      }
    }
    sel.push(idx)
  }
  return sel
}

export const skuTextFromSel = (id: string, sel: number[]): string => {
  const groups = shopSpecsOf(id)
  const parts: string[] = []
  for (let i = 0; i < groups.length; i++) {
    const oi = i < sel.length ? sel[i] : -1
    if (oi < 0) continue
    const opts = groups[i].options
    if (oi >= 0 && oi < opts.length) parts.push(String(opts[oi].text))
  }
  return parts.join(' · ')
}

export const skuPriceFromSel = (id: string, sel: number[]): number => {
  const g = findShopGoods(id)
  let n = g == null ? 0 : Number(g.price)
  if (isNaN(n)) n = 0
  const groups = shopSpecsOf(id)
  for (let i = 0; i < groups.length; i++) {
    const oi = i < sel.length ? sel[i] : -1
    if (oi < 0) continue
    const opts = groups[i].options
    if (oi >= 0 && oi < opts.length) n += Number(opts[oi].add) || 0
  }
  return n
}

export const skuSelectionReady = (id: string, sel: number[]): boolean => {
  const groups = shopSpecsOf(id)
  if (groups.length === 0 || sel.length !== groups.length) return false
  for (let i = 0; i < sel.length; i++) {
    if (sel[i] < 0) return false
  }
  return true
}

/** 默认演示购物车（两件已勾选、一件未勾选） */
export const createDefaultCartItems = (): any[] => {
  return [
    { id: 'c1', title: '无线降噪耳机 Pro', sku: '珍珠白 · 充电盒', price: 899, qty: 1, checked: true, src: '/static/ux-ui/album-1.png' },
    { id: 'c2', title: '极简保温杯 500ml', sku: '雾霭蓝', price: 129, qty: 2, checked: true, src: '/static/ux-ui/album-2.png' },
    { id: 'c3', title: '纯棉短袖 T 恤', sku: '米白 / M', price: 79, qty: 1, checked: false, src: '/static/ux-ui/album-3.png' }
  ]
}

export const cartItems = ref(createDefaultCartItems())

const cloneCartItem = (it: any, patch: any): any => {
  const next: any = {
    id: it.id,
    title: it.title,
    sku: it.sku,
    price: it.price,
    qty: it.qty,
    checked: it.checked,
    src: it.src
  }
  if (patch != null) {
    const keys = Object.keys(patch)
    for (let i = 0; i < keys.length; i++) next[keys[i]] = patch[keys[i]]
  }
  return next
}

export const patchCartItem = (index: number, key: string, value: any) => {
  const list = cartItems.value
  if (index < 0 || index >= list.length) return
  const patch: any = {}
  patch[key] = value
  const out: any[] = []
  for (let i = 0; i < list.length; i++) {
    out.push(i === index ? cloneCartItem(list[i], patch) : list[i])
  }
  cartItems.value = out
}

export const findCartLine = (id: string, sku: string, exceptIndex: number): number => {
  const list = cartItems.value
  for (let i = 0; i < list.length; i++) {
    if (i === exceptIndex) continue
    if (list[i].id === id && String(list[i].sku) === sku) return i
  }
  return -1
}

/** 加入购物车：同一商品同一规格合并数量（上限 99） */
export const addToCart = (g: any, sku: string, price: number, qty: number) => {
  if (g == null) return
  let addQty = Number(qty)
  if (isNaN(addQty) || addQty < 1) addQty = 1
  const list = cartItems.value
  const found = findCartLine(String(g.id), sku, -1)
  const out: any[] = []
  if (found >= 0) {
    for (let i = 0; i < list.length; i++) {
      const it = list[i]
      if (i === found) {
        let n = Number(it.qty) + addQty
        if (n > 99) n = 99
        out.push(cloneCartItem(it, { price: price, qty: n, checked: true }))
      } else {
        out.push(it)
      }
    }
  } else {
    for (let i = 0; i < list.length; i++) out.push(list[i])
    out.push({
      id: g.id,
      title: g.title,
      sku: sku,
      price: price,
      qty: addQty,
      checked: true,
      src: g.src
    })
  }
  cartItems.value = out
}

/**
 * 修改购物车某行规格。若目标规格已存在于其它行，则把数量合并过去并删掉当前行。
 * 返回 'updated' | 'merged' | 'idle'
 */
export const changeCartSpec = (index: number, sku: string, price: number, qty: number): string => {
  const list = cartItems.value
  if (index < 0 || index >= list.length) return 'idle'
  const cur = list[index]
  let addQty = Number(qty)
  if (isNaN(addQty) || addQty < 1) addQty = Number(cur.qty)
  if (isNaN(addQty) || addQty < 1) addQty = 1
  if (addQty > 99) addQty = 99
  const found = findCartLine(String(cur.id), sku, index)
  const out: any[] = []
  if (found >= 0) {
    for (let i = 0; i < list.length; i++) {
      if (i === index) continue
      const it = list[i]
      if (i === found) {
        let n = Number(it.qty) + addQty
        if (n > 99) n = 99
        out.push(cloneCartItem(it, { sku: sku, price: price, qty: n, checked: true }))
      } else {
        out.push(it)
      }
    }
    cartItems.value = out
    return 'merged'
  }
  for (let i = 0; i < list.length; i++) {
    if (i === index) out.push(cloneCartItem(cur, { sku: sku, price: price, qty: addQty, checked: true }))
    else out.push(list[i])
  }
  cartItems.value = out
  return 'updated'
}

export const removeCartItem = (index: number) => {
  const list = cartItems.value
  if (index < 0 || index >= list.length) return
  const out: any[] = []
  for (let i = 0; i < list.length; i++) {
    if (i !== index) out.push(list[i])
  }
  cartItems.value = out
}

export const parseBoolEvent = (e: any): boolean => {
  if (typeof e === 'boolean') return e
  if (e != null && typeof e.value === 'boolean') return e.value
  if (e != null && e.detail != null && typeof e.detail.value === 'boolean') return e.detail.value
  return !!e
}

export const parseQtyEvent = (e: any): number => {
  let n = 1
  if (typeof e === 'number') n = e
  else if (e != null && typeof e.value === 'number') n = e.value
  else if (e != null && e.detail != null && typeof e.detail.value === 'number') n = e.detail.value
  if (isNaN(n)) n = 1
  return n
}

/** 改数量。若数量将变为 0 或更小，不改数据，返回 need-confirm 以便弹出删除确认。 */
export const setCartQty = (index: number, qty: number): string => {
  if (qty <= 0) return 'need-confirm'
  let n = qty
  if (n > 99) n = 99
  patchCartItem(index, 'qty', n)
  return 'ok'
}

export const setCartChecked = (index: number, checked: boolean) => {
  patchCartItem(index, 'checked', checked)
}

export const setCartCheckAll = (checked: boolean) => {
  const list = cartItems.value
  const out: any[] = []
  for (let i = 0; i < list.length; i++) {
    out.push(cloneCartItem(list[i], { checked: checked }))
  }
  cartItems.value = out
}

export const cartSelectedCount = computed(() => {
  const list = cartItems.value
  let n = 0
  for (let i = 0; i < list.length; i++) {
    if (list[i].checked) n++
  }
  return n
})

export const cartAllChecked = computed(() => {
  const list = cartItems.value
  if (list.length === 0) return false
  for (let i = 0; i < list.length; i++) {
    if (!list[i].checked) return false
  }
  return true
})

/** 合计只算已勾选商品 */
export const cartTotal = computed(() => {
  const list = cartItems.value
  let sum = 0
  for (let i = 0; i < list.length; i++) {
    const it = list[i]
    if (it.checked) sum += Number(it.price) * Number(it.qty)
  }
  return sum
})

export const cartTotalText = computed(() => String(cartTotal.value))

export const cartCheckoutText = computed(() => {
  const n = cartSelectedCount.value
  return n > 0 ? '结算(' + n + ')' : '结算'
})

/** 已勾选商品，供确认下单页使用 */
export const orderGoods = computed(() => {
  const list = cartItems.value
  const out: any[] = []
  for (let i = 0; i < list.length; i++) {
    const it = list[i]
    if (!it.checked) continue
    const qty = Number(it.qty)
    const price = Number(it.price)
    out.push({
      id: it.id,
      title: it.title,
      sku: it.sku,
      qty: qty,
      price: price,
      line: price * qty,
      src: it.src
    })
  }
  return out
})

/** 删除确认会话：点删除图标或数量变为 0 时打开 */
export const cartDeleteShow = ref(false)
export const cartDeleteIndex = ref(-1)
export const cartDeletePrevQty = ref(1)
export const cartDeleteContent = computed(() => {
  const i = cartDeleteIndex.value
  const list = cartItems.value
  if (i >= 0 && i < list.length) {
    const title = String(list[i].title)
    if (title !== '') return '确定删除「' + title + '」吗？'
  }
  return '确定删除该商品吗？'
})

export const openCartDelete = (index: number) => {
  const list = cartItems.value
  if (index < 0 || index >= list.length) return
  const q = Number(list[index].qty)
  cartDeleteIndex.value = index
  cartDeletePrevQty.value = (isNaN(q) || q < 1) ? 1 : q
  cartDeleteShow.value = true
}

export const confirmCartDelete = () => {
  const i = cartDeleteIndex.value
  if (i >= 0) removeCartItem(i)
  cartDeleteShow.value = false
  cartDeleteIndex.value = -1
}

export const cancelCartDelete = () => {
  const i = cartDeleteIndex.value
  const q = cartDeletePrevQty.value
  if (i >= 0) patchCartItem(i, 'qty', q)
  cartDeleteShow.value = false
  cartDeleteIndex.value = -1
}

/** 点遮罩关闭：与取消相同，不删除 */
export const dismissCartDelete = () => {
  if (!cartDeleteShow.value && cartDeleteIndex.value >= 0) {
    const i = cartDeleteIndex.value
    const q = cartDeletePrevQty.value
    if (i >= 0) patchCartItem(i, 'qty', q)
    cartDeleteIndex.value = -1
  }
}

/** 规格弹层会话：列表加购和购物车改规格共用 */
export const shopSkuShow = ref(false)
export const shopSkuGoods = ref(null as any)
export const shopSkuSel = ref([] as number[])
export const shopSkuQty = ref(1)
/** add：列表加入购物车；edit：购物车改规格 */
export const shopSkuMode = ref('add')
export const shopSkuEditIndex = ref(-1)

export const shopSkuGroups = computed(() => {
  const g = shopSkuGoods.value
  if (g == null) {
    const empty: any[] = []
    return empty
  }
  return shopSpecsOf(String(g.id))
})

export const shopSkuTitle = computed(() => {
  const g = shopSkuGoods.value
  return g == null ? '' : String(g.title)
})

export const shopSkuSrc = computed(() => {
  const g = shopSkuGoods.value
  return g == null ? '' : String(g.src)
})

export const shopSkuIsOn = (gi: number, oi: number): boolean => {
  const sel = shopSkuSel.value
  if (gi < 0 || gi >= sel.length) return false
  return sel[gi] === oi
}

export const shopSkuReady = computed(() => {
  const g = shopSkuGoods.value
  if (g == null) return false
  return skuSelectionReady(String(g.id), shopSkuSel.value)
})

export const shopSkuText = computed(() => {
  const g = shopSkuGoods.value
  if (g == null) return ''
  return skuTextFromSel(String(g.id), shopSkuSel.value)
})

export const shopSkuChosenText = computed(() => {
  if (!shopSkuReady.value) return '请选择规格'
  return '已选：' + shopSkuText.value
})

export const shopSkuPrice = computed(() => {
  const g = shopSkuGoods.value
  if (g == null) return 0
  return skuPriceFromSel(String(g.id), shopSkuSel.value)
})

export const shopSkuPriceText = computed(() => String(shopSkuPrice.value))

export const shopSkuConfirmText = computed(() => {
  return shopSkuMode.value === 'edit' ? '确定' : '加入购物车'
})

const openSkuSheet = (g: any, sku: string, qty: number, mode: string, editIndex: number) => {
  if (g == null) return
  shopSkuGoods.value = g
  shopSkuSel.value = matchSkuSelection(String(g.id), sku)
  let n = Number(qty)
  if (isNaN(n) || n < 1) n = 1
  if (n > 99) n = 99
  shopSkuQty.value = n
  shopSkuMode.value = mode
  shopSkuEditIndex.value = editIndex
  shopSkuShow.value = true
}

/** 商品列表：打开规格弹层准备加购 */
export const openSkuForAdd = (id: string) => {
  const g = findShopGoods(id)
  if (g == null) return
  openSkuSheet(g, String(g.sku), 1, 'add', -1)
}

/** 购物车：打开规格弹层修改该行规格 */
export const openSkuForEdit = (index: number) => {
  const list = cartItems.value
  if (index < 0 || index >= list.length) return
  const it = list[index]
  let g = findShopGoods(String(it.id))
  if (g == null) {
    g = { id: it.id, title: it.title, sku: it.sku, price: it.price, src: it.src }
  }
  openSkuSheet(g, String(it.sku), Number(it.qty), 'edit', index)
}

export const pickSku = (gi: number, oi: number) => {
  const cur = shopSkuSel.value
  const next: number[] = []
  for (let i = 0; i < cur.length; i++) {
    next.push(i === gi ? oi : cur[i])
  }
  shopSkuSel.value = next
}

export const closeSku = () => {
  shopSkuShow.value = false
  shopSkuEditIndex.value = -1
}

/**
 * 确认规格。列表加购返回 added；购物车改规格返回 updated 或 merged。
 * 未选完返回 incomplete，未打开返回 idle。
 */
export const confirmSku = (): string => {
  if (!shopSkuShow.value) return 'idle'
  if (!shopSkuReady.value) return 'incomplete'
  const g = shopSkuGoods.value
  if (g == null) return 'idle'
  const sku = shopSkuText.value
  const price = shopSkuPrice.value
  const qty = shopSkuQty.value
  if (shopSkuMode.value === 'edit') {
    const idx = shopSkuEditIndex.value
    const result = changeCartSpec(idx, sku, price, qty)
    closeSku()
    return result
  }
  addToCart(g, sku, price, qty)
  closeSku()
  return 'added'
}

export const cartLineKey = (item: any, index: number): string => {
  return String(item.id) + '-' + String(item.sku) + '-' + String(index)
}
