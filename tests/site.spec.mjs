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

/** URL paths of every page in dist/: "/", "/1/", "/1/services/", … */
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

test('missing paths get the 404 page with status 404', async ({ page }) => {
  const response = await page.goto('/no/such/page')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('every response is marked noindex during the Template Preview', async ({ request }) => {
  for (const pagePath of pages) {
    const response = await request.get(pagePath)
    expect(response.headers()['x-robots-tag'], pagePath).toBe('noindex')
  }
})

test('the policy allows exactly the inline styles and scripts the pages have', async () => {
  const headers = distFile('_headers')
  expect(headers).not.toContain("'unsafe-inline'")
  for (const pagePath of [...pages, '/404.html']) {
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
