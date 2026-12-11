// prepack：把仓库里的 uni_modules/ux-ui 复制进 npm 包，保证发布内容与源码一致
import { cpSync, rmSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

const here = import.meta.dirname
const src = resolve(here, '..', '..', 'uni_modules', 'ux-ui')
const dest = join(here, '..', 'uni_modules', 'ux-ui')

if (!existsSync(src)) {
  console.error(`[ux-ui] 未找到组件源目录：${src}`)
  process.exit(1)
}

rmSync(join(here, '..', 'uni_modules'), { recursive: true, force: true })
cpSync(src, dest, { recursive: true })
console.log('[ux-ui] 已同步组件到 npm 包内 uni_modules/ux-ui')
