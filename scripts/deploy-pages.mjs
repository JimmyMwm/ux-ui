// 构建 H5 并推送到 gh-pages 分支，用于更新 GitHub Pages 在线演示
import { execSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = join(process.cwd(), 'dist/build/h5')
const run = (cmd) => execSync(cmd, { cwd: dir, stdio: 'inherit' })

// 关闭 Jekyll，避免以下划线开头的产物文件被忽略
writeFileSync(join(dir, '.nojekyll'), '')

// 首次部署时把产物目录初始化为独立的 gh-pages 仓库
if (!existsSync(join(dir, '.git'))) {
  run('git init -q')
  run('git checkout -q -b gh-pages')
}

run('git add -A')
run('git -c user.name=deploy -c user.email=JimmyMwm@users.noreply.github.com commit -q -m "deploy: H5 在线演示" --allow-empty')
run('git push -f git@github.com:JimmyMwm/ux-ui.git gh-pages')

console.log('\n部署完成：https://jimmymwm.github.io/ux-ui/')
