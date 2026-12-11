// postinstall：把包内组件同步到宿主项目的 uni_modules/ux-ui
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'

const pkgRoot = resolve(import.meta.dirname, '..')
const src = join(pkgRoot, 'uni_modules', 'ux-ui')

// 执行 npm install 的原始目录（npm / yarn / pnpm 均提供）
const projectRoot = process.env.INIT_CWD || process.cwd()

if (!existsSync(src)) {
  console.warn('[ux-ui] 包内未找到组件目录，跳过同步')
  process.exit(0)
}

// 被其它依赖间接安装时，不往无关目录写文件
if (projectRoot.split(sep).includes('node_modules')) {
  console.log('[ux-ui] 检测到依赖内部安装，跳过自动同步')
  process.exit(0)
}

const targetDir = join(projectRoot, 'uni_modules')
const target = join(targetDir, 'ux-ui')

mkdirSync(targetDir, { recursive: true })
rmSync(target, { recursive: true, force: true })
cpSync(src, target, { recursive: true })

console.log(`[ux-ui] 组件已同步到 ${target}`)
console.log('[ux-ui] 下一步：uni.scss 中 @import "@/uni_modules/ux-ui/index.scss";')
console.log('[ux-ui] 然后在 App.uvue 的 onLaunch 里调用 initUxUI()')
