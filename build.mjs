// Builds the whole site into dist/ as plain files: every page in English and
// Slovenian with its stylesheet inlined, the scripts, the pictures the pages
// ask for, and the files for search engines and AI assistants.
//
//   node build.mjs           build once
//   node build.mjs --watch   build, serve dist/ and rebuild on every change
//
// Environment, besides what resolveConfig() in src/lib/seo.mjs reads:
//   OUT_DIR     folder to build into, instead of dist
//   PAGES       build only these pages, e.g. PAGES=home,contact, to work on a page
//               without reading the others; links to the pages left out lead nowhere
//   OG_CARDS    1 also builds each page's sharing picture as a page under /_og/,
//               for scripts/og-images.mjs to photograph; never deployed
import { execFile, execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, watch, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const root = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(root, process.env.OUT_DIR || 'dist')

if (process.argv.includes('--watch')) {
  // Each rebuild runs in a fresh process, so edited content and pages are read again.
  const rebuild = () => {
    try {
      execFileSync(process.execPath, [fileURLToPath(import.meta.url)], { stdio: 'inherit' })
    } catch {
      console.error('Build failed. Fix the error above and save again.')
    }
  }
  rebuild()
  let timer
  for (const dir of ['src', 'public', 'assets']) {
    watch(path.join(root, dir), { recursive: true }, () => {
      clearTimeout(timer)
      timer = setTimeout(rebuild, 150)
    })
  }
  spawn(process.execPath, [path.join(root, 'scripts/serve.mjs')], { stdio: 'inherit' })
} else {
  await build()
}

/** One Tailwind entry file, compiled and minified. Only the classes its @source files use are in it. */
async function tailwind(file) {
  const { stdout } = await promisify(execFile)(
    path.join(root, 'node_modules/.bin/tailwindcss'),
    ['-i', path.join(root, file), '--minify'],
    { cwd: root, maxBuffer: 16 * 1024 * 1024 },
  )
  return stdout.trim()
}

async function build() {
  const started = Date.now()
  const { PAGES, ui } = await import('./src/content/site.mjs')
  const { document } = await import('./src/lib/document.mjs')
  const { fontFaces, writeFonts } = await import('./src/lib/fonts.mjs')
  const { LANGS, localPath, pick } = await import('./src/lib/html.mjs')
  const { iconFiles, writeIcons } = await import('./src/lib/icons.mjs')
  const { loadPhotos, placeholderCss, writeImages } = await import('./src/lib/images.mjs')
  const seo = await import('./src/lib/seo.mjs')
  const { design, pages: pageModules, notFound } = await import('./src/pages/index.mjs')
  const og = await import('./src/pages/og.mjs')

  const config = seo.resolveConfig(process.env)

  // The pages to build: all of them, unless PAGES names some.
  const only = process.env.PAGES?.split(',')
    .map((key) => key.trim())
    .filter(Boolean)
  const unknown = (only ?? []).filter((key) => !(key in PAGES))
  if (unknown.length) throw new Error(`build: PAGES names no page "${unknown.join('", "')}"`)
  const keys = Object.keys(PAGES).filter((key) => !only || only.includes(key))

  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(outDir, { recursive: true })
  if (existsSync(path.join(root, 'public'))) cpSync(path.join(root, 'public'), outDir, { recursive: true })
  const write = (file, content) => {
    const target = path.join(outDir, file)
    mkdirSync(path.dirname(target), { recursive: true })
    writeFileSync(target, content)
  }

  const photoCount = await loadPhotos()

  const modules = new Map()
  for (const key of keys) modules.set(key, (await pageModules[key]()).default)
  const missing = (await notFound()).default

  // Every stylesheet once, side by side. The font faces go in front of each.
  const stylesheets = new Set([...modules.values(), missing].map((module) => module.stylesheet))
  if (process.env.OG_CARDS) stylesheets.add(og.stylesheet)
  const css = new Map(await Promise.all([...stylesheets].map(async (file) => [file, await tailwind(file)])))
  const fonts = await fontFaces(design.fonts)
  const styles = (file) => fonts.css + css.get(file)
  const fontPreloads = fonts.preload.map(
    (href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`,
  )
  const icons = await iconFiles('icon', design.icon)

  // The scripts of src/js, each under a name that changes with its content.
  const scripts = new Map()
  const script = (name) => {
    if (!scripts.has(name)) {
      const js = readFileSync(path.join(root, 'src/js', `${name}.js`), 'utf8')
        .replace(/^\s*\/\/.*$/gm, '')
        .replace(/\n\s*\n/g, '\n')
        .trim()
      const src = `/js/${name}.${createHash('sha256').update(js).digest('hex').slice(0, 8)}.js`
      write(src.slice(1), js)
      scripts.set(name, { src, bytes: Buffer.byteLength(js) })
    }
    return scripts.get(name).src
  }

  /** Every document written, so the response headers can allow exactly their inline styles. */
  const documents = []
  const emit = (file, html) => {
    write(file, html)
    documents.push(html)
  }
  /** Pages for sitemap.xml and /llms.txt. */
  const sitePages = []

  const pagePath = (key, lang) => localPath(lang, PAGES[key].path)
  const urlOf = (key, lang) => seo.absolute(config, pagePath(key, lang))
  /** What every page is handed: see the top of src/pages/index.mjs. */
  const contextOf = (lang, key) => ({
    config,
    lang,
    key,
    year: new Date().getFullYear(),
    href: (target, hash = '') => pagePath(target, lang) + hash,
    // The same page in each language; from the page for a missing address, the homepage.
    languages: LANGS.map((l) => ({
      lang: l,
      name: ui.languageNames[l],
      current: l === lang,
      href: pagePath(key in PAGES ? key : 'home', l),
    })),
  })
  /** A page's sharing picture; a page without a card of its own shares the homepage's. */
  const sharingPicture = (key, lang, alt) => {
    const file = [`/og/${key}-${lang}.jpg`, `/og/home-${lang}.jpg`].find((name) =>
      existsSync(path.join(root, 'public', name)),
    )
    return file && { url: seo.absolute(config, file), width: 1200, height: 630, alt }
  }

  for (const lang of LANGS) {
    for (const key of keys) {
      const module = modules.get(key)
      const title = pick(module.meta.title, lang)
      const description = pick(module.meta.description, lang)
      const alternates = LANGS.map((l) => ({ lang: l, url: urlOf(key, l) }))
      const page = {
        url: urlOf(key, lang),
        alternates,
        image: sharingPicture(key, lang, description),
        title,
        description,
        breadcrumb:
          key === 'home'
            ? undefined
            : [
                { name: pick(PAGES.home.label, lang), url: urlOf('home', lang) },
                { name: pick(PAGES[key].label, lang), url: urlOf(key, lang) },
              ],
        detailed: key === 'services',
      }
      const context = contextOf(lang, key)
      const rendered = module.render(context)
      emit(
        path.join(pagePath(key, lang), 'index.html'),
        document({
          config,
          lang,
          title,
          description,
          page,
          css: styles(module.stylesheet) + (await placeholderCss(rendered.body)),
          scripts: ['site', ...(module.scripts ?? [])].map(script),
          preload: [...fontPreloads, ...(rendered.preload ?? [])],
          themeColor: design.themeColor,
          icons,
          jsonLd: seo.structuredData(config, lang, {
            page,
            urls: {
              services: urlOf('services', lang),
              own: { 'professional-height-cleaning': urlOf('heightCleaning', lang) },
            },
          }),
          bodyClass: rendered.bodyClass,
          body: rendered.body,
        }),
      )
      sitePages.push({ key, lang, url: page.url, alternates })

      // The page's sharing picture as a page of its own, 1200 × 630, for scripts/og-images.mjs.
      if (process.env.OG_CARDS && module.card) {
        const card = og.ogCard(context, module.card)
        emit(
          `_og/${key}-${lang}/index.html`,
          document({
            config,
            lang,
            title,
            description,
            page: { noindex: true },
            css: styles(og.stylesheet),
            preload: fontPreloads,
            icons,
            body: card.body,
          }),
        )
      }
    }

    // The page for addresses that do not exist: /404.html, and /sl/404.html through _redirects.
    const rendered = missing.render(contextOf(lang, 'notFound'))
    emit(
      localPath(lang, '/404.html'),
      document({
        config,
        lang,
        title: `${pick(missing.meta.title, lang)} · Ropecess`,
        description: pick(missing.meta.description, lang),
        page: { noindex: true },
        css: styles(missing.stylesheet) + (await placeholderCss(rendered.body)),
        scripts: [script('site')],
        preload: fontPreloads,
        themeColor: design.themeColor,
        icons,
        body: rendered.body,
      }),
    )
  }

  write('robots.txt', seo.robotsTxt(config))
  write('sitemap.xml', seo.sitemapXml(sitePages))
  write('llms.txt', seo.llmsTxt({ pages: sitePages }))
  write('_headers', seo.headersFile(config, documents))
  write('_redirects', seo.redirectsFile())

  const images = await writeImages(outDir)
  writeFonts(outDir)
  writeIcons(outDir)

  const kB = (bytes) => `${(bytes / 1024).toFixed(1)} kB`
  const name = (file) => path.basename(file, '.css')
  console.log(
    [
      `Built ${documents.length} pages in ${Date.now() - started} ms for ${config.siteUrl}`,
      `(${config.indexable ? 'indexable' : 'noindex'}${config.analytics ? ', analytics' : ''}).`,
      `CSS ${[...css].map(([file, text]) => `${name(file)} ${kB(Buffer.byteLength(text))}`).join(', ')}.`,
      `Fonts ${kB(fonts.kB * 1024)}.`,
      `JS ${[...scripts].map(([file, { bytes }]) => `${file} ${kB(bytes)}`).join(', ')}.`,
      `Pictures: ${images.total} files from ${photoCount} photos, ${images.made} new.`,
    ].join(' '),
  )
}
