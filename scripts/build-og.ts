import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
})
await page.goto(pathToFileURL(join(process.cwd(), 'scripts', 'og-card.html')).href)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: join(process.cwd(), 'public', 'og.png'), type: 'png' })
await browser.close()
console.log('og: wrote public/og.png (1200x630)')
