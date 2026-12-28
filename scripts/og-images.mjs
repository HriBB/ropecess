// Makes the sharing pictures (Open Graph, 1200 × 630) of every designed page:
// public/og/<template>-<page>.jpg. Run it after changing a Template's ogCard()
// or the text and photos it shows, and commit the pictures.
//
//   node scripts/og-images.mjs              every Template
//   node scripts/og-images.mjs kontor       only these
//
// It builds the Templates into dist-og… with OG_CARDS=1, which adds each card
// as a page under /_og/, and photographs those pages in Chromium.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { chromium } from '@playwright/test'
import sharp from 'sharp'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const ids = process.argv.slice(2)
const outName = ids.length ? `dist-og-${ids.join('-')}` : 'dist-og'
const out = path.join(root, outName)
const target = path.join(root, 'public/og')

execFileSync(process.execPath, [path.join(root, 'build.mjs')], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, OUT_DIR: outName, OG_CARDS: '1', ...(ids.length && { TEMPLATES: ids.join(',') }) },
})

const cards = readdirSync(path.join(out, '_og'))
mkdirSync(target, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
// The built files answer every request, so no server has to run.
const origin = 'http://og.invalid'
await page.route(`${origin}/**`, (route) => {
  let file = path.join(out, decodeURIComponent(new URL(route.request().url()).pathname))
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html')
  return existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404, body: 'Not found' })
})

for (const card of cards) {
  await page.goto(`${origin}/_og/${card}/`)
  // Every declared face is asked for by name: waiting on document.fonts.ready alone
  // can return before the page has started on its web fonts, and the card would
  // be photographed in the fallback font.
  await page.evaluate(async () => {
    await Promise.allSettled([...document.fonts].map((face) => face.load()))
    await document.fonts.ready
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })
  await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0))
  const file = path.join(target, `${card}.jpg`)
  await sharp(await page.screenshot({ type: 'png' }))
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(file)
  console.log(`${path.relative(root, file)}  ${(statSync(file).size / 1024).toFixed(0)} kB`)
}
await browser.close()
