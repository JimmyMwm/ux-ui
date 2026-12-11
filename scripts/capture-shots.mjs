// 用系统 Chrome + Playwright 抓取 README 展示截图
// demo 页支持 URL 参数：?tab=home|charts|me、?scroll=<px>、?modal=1、?popup=1
import { chromium } from 'playwright-core'

const EXE = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://127.0.0.1:5173'
const OUT = 'simulator-shots'

const shots = [
  { name: '01-home.png', path: '/', wait: 3000 },
  { name: '02-demo.png', path: '/#/pages/demo/demo', wait: 3400 },
  { name: '04-demo-charts.png', path: '/#/pages/demo/demo?tab=charts', wait: 3400 },
  { name: '05-demo-me.png', path: '/#/pages/demo/demo?tab=me', wait: 2200 },
  { name: '08-demo-modal.png', path: '/#/pages/demo/demo?modal=1', wait: 3400 },
  { name: '09-demo-popup.png', path: '/#/pages/demo/demo?popup=1', wait: 3400 },
]

const browser = await chromium.launch({ executablePath: EXE, headless: true })

for (const s of shots) {
  // 每张用独立上下文，确保 SPA 重新加载并解析 URL 参数
  const ctx = await browser.newContext({
    viewport: { width: 430, height: 900 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'zh-CN',
  })
  const page = await ctx.newPage()
  await page.goto(BASE + s.path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(s.wait)
  await page.screenshot({ path: `${OUT}/${s.name}` })
  console.log('已截图', s.name)
  await ctx.close()
}

await browser.close()
console.log('全部完成')
