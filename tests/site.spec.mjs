// Checks on the built site in dist/, served with its real response headers.
// The list of pages is read from dist/, so a new page is covered the moment
// the build writes it.
//
//   OUT_DIR     check that folder instead of dist (build it with the same OUT_DIR first)
//   PORT        port of the test server (see playwright.config.mjs)
//   SHOTS_DIR   also save a full-page picture of every page there, to review a design
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'

const dist = path.join(process.cwd(), process.env.OUT_DIR || 'dist')
const distFile = (file) => readFileSync(path.join(dist, file), 'utf8')

/** URL paths of every page in dist/: "/", "/services/", "/sl/", "/sl/services/", … */
function pagePaths(dir = dist) {
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name)
    // /_og/ holds the sharing pictures as pages (OG_CARDS=1): fixed-size cards, not pages of the site.
    if (statSync(file).isDirectory()) return name === '_og' ? [] : pagePaths(file)
    if (name !== 'index.html') return []
    return [`/${path.relative(dist, dir).split(path.sep).join('/')}/`.replace('//', '/')]
  })
}

const pages = pagePaths()
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

for (const pagePath of pages) {
  for (const viewport of viewports) {
    test(`${pagePath} on ${viewport.name}: renders cleanly`, async ({ page }) => {
      const problems = []
      page.on('console', (msg) => {
        if (['error', 'warning'].includes(msg.type())) problems.push(msg.text())
      })
      page.on('pageerror', (error) => problems.push(error.message))
      page.on('requestfailed', (request) => problems.push(`failed: ${request.url()}`))
      page.on('response', (response) => {
        if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`)
      })

      await page.setViewportSize(viewport)
      const response = await page.goto(pagePath)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('main')).toHaveCount(1)

      // Every picture loads, with its size reserved, and nothing is wider than the screen.
      for (const image of await page.locator('img').all()) {
        await image.scrollIntoViewIfNeeded()
        await expect.poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true)
        expect(await image.getAttribute('width'), 'img has a width').toBeTruthy()
        expect(await image.getAttribute('height'), 'img has a height').toBeTruthy()
        expect(await image.getAttribute('alt'), 'img has an alt attribute').not.toBeNull()
      }
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)

      // No console message, failed request or policy violation, the Content-Security-Policy included.
      expect(problems).toEqual([])

      if (process.env.SHOTS_DIR) {
        // content-visibility: auto leaves what is far below the screen undrawn, in a picture of the whole page too.
        await page.evaluate(() => {
          for (const element of document.querySelectorAll('body *')) {
            if (getComputedStyle(element).contentVisibility === 'auto') element.style.contentVisibility = 'visible'
          }
          // At once, even where the page scrolls smoothly: the picture is taken right after.
          window.scrollTo({ top: 0, behavior: 'instant' })
        })
        const name = pagePath.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'index'
        await page.screenshot({ path: path.join(process.env.SHOTS_DIR, `${name}-${viewport.name}.png`), fullPage: true })
      }
    })
  }

  test(`${pagePath}: links lead somewhere`, async ({ page, request }) => {
    await page.goto(pagePath)
    const hrefs = await page.locator('a[href]').evaluateAll((links) => links.map((a) => a.getAttribute('href')))
    for (const href of new Set(hrefs)) {
      if (/^(mailto:|tel:)/.test(href)) continue
      expect(href, 'internal links are root-relative').toMatch(/^(\/|#)/)
      if (href.startsWith('#')) {
        await expect(page.locator(`[id="${href.slice(1)}"]`), `anchor ${href}`).toHaveCount(1)
        continue
      }
      const [target, hash] = href.split('#')
      const response = await request.get(target)
      expect(response.status(), `link ${href}`).toBe(200)
      if (hash) expect(await response.text(), `anchor ${href}`).toContain(`id="${hash}"`)
    }
  })
}

test('every photo has a placeholder to show while it loads', async ({ page }) => {
  await page.goto('/')
  const backgrounds = await page
    .locator('main img')
    .evaluateAll((images) => images.map((image) => getComputedStyle(image).backgroundImage))
  expect(backgrounds.length).toBeGreaterThan(0)
  for (const background of backgrounds) expect(background).toMatch(/^url\("data:image\/webp/)
})

test('missing paths get the 404 page of their language with status 404', async ({ page }) => {
  for (const [missing, lang] of [
    ['/no/such/page', 'en'],
    ['/sl/no/such/page', 'sl'],
  ]) {
    const response = await page.goto(missing)
    expect(response?.status(), missing).toBe(404)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  }
})

test('every page names itself and its other language to search engines', async () => {
  for (const pagePath of pages) {
    const html = distFile(`${pagePath}index.html`)
    const other = pagePath.startsWith('/sl/') ? pagePath.slice(3) : `/sl${pagePath}`
    expect(pages, `${pagePath} exists in the other language`).toContain(other)
    const hrefOf = (pattern) => new URL(html.match(pattern)?.[1] ?? 'http://missing.invalid/').pathname
    expect(hrefOf(/<link rel="canonical" href="([^"]+)"/), `${pagePath} canonical`).toBe(pagePath)
    for (const [lang, target] of [
      ['en', pagePath.startsWith('/sl/') ? other : pagePath],
      ['sl', pagePath.startsWith('/sl/') ? pagePath : other],
    ]) {
      expect(hrefOf(new RegExp(`<link rel="alternate" hreflang="${lang}" href="([^"]+)"`)), `${pagePath} ${lang}`).toBe(target)
    }
    expect(html, `${pagePath} declares its language`).toContain(`<html lang="${pagePath.startsWith('/sl/') ? 'sl' : 'en'}">`)
  }
})

// The build under test is not the production one (PUBLIC_INDEXABLE is unset), as on a Deploy Preview.
test('a build that is not for production marks every response noindex', async ({ request }) => {
  for (const pagePath of pages) {
    const response = await request.get(pagePath)
    expect(response.headers()['x-robots-tag'], pagePath).toBe('noindex')
  }
  expect(distFile('robots.txt')).not.toContain('Sitemap:')
})

test('the policy allows exactly the inline styles and scripts the pages have', async () => {
  const headers = distFile('_headers')
  expect(headers).not.toContain("'unsafe-inline'")
  for (const pagePath of [...pages, '/404.html', '/sl/404.html']) {
    const html = distFile(pagePath.endsWith('/') ? `${pagePath}index.html` : pagePath)
    expect(html, `${pagePath} has no style attributes`).not.toMatch(/<[^>]+\sstyle\s*=/i)
    for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
      expect(headers).toContain(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
    }
    for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/\bsrc\s*=/i.test(attributes) || /application\/(ld\+)?json/i.test(attributes)) continue
      expect(headers).toContain(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
    }
  }
})

test('structured data parses and names the company', async () => {
  for (const pagePath of pages) {
    const html = distFile(`${pagePath}index.html`)
    for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const graph = JSON.parse(body)['@graph']
      const company = graph.find((node) => [node['@type']].flat().includes('Organization'))
      expect(company.legalName).toBe('Ropecess Tilen Pogačnik s.p.')
      expect(company.foundingDate).toBe('2020-01-14')
      expect(company.vatID).toBe('SI39382214')
    }
  }
})

test('the files for search engines and AI assistants are there', async () => {
  expect(distFile('robots.txt')).toContain('User-agent: *')
  expect(distFile('sitemap.xml')).toContain('<urlset')
  expect(distFile('llms.txt')).toContain('# Ropecess')
  expect(distFile('llms.txt')).toContain('IRATA')
})
