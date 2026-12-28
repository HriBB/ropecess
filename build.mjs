// Builds the whole site into dist/ as plain files: HTML with its stylesheet
// inlined, one small script, the pictures the pages ask for, and the files
// for search engines and AI assistants.
//
//   node build.mjs           build once
//   node build.mjs --watch   build, serve dist/ and rebuild on every change
import { execFile, execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, watch, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const root = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(root, process.env.OUT_DIR || 'dist')

if (process.argv.includes('--watch')) {
  // Each rebuild runs in a fresh process, so edited content and templates are read again.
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

/** One Tailwind entry file, compiled and minified. Only the classes its @source folders use are in it. */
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
  const { about } = await import('./src/content/about.mjs')
  const { contact } = await import('./src/content/contact.mjs')
  const { heightCleaning } = await import('./src/content/height-cleaning.mjs')
  const { home } = await import('./src/content/home.mjs')
  const { servicesPage } = await import('./src/content/services.mjs')
  const { PAGES, site, ui } = await import('./src/content/site.mjs')
  const { spacenet } = await import('./src/content/spacenet.mjs')
  const { document } = await import('./src/lib/document.mjs')
  const { LANGS, localPath, pick } = await import('./src/lib/html.mjs')
  const { loadPhotos, writeImages } = await import('./src/lib/images.mjs')
  const seo = await import('./src/lib/seo.mjs')
  const preview = await import('./src/preview/launcher.mjs')
  const { templates } = await import('./src/templates/index.mjs')

  const config = seo.resolveConfig(process.env)

  // The languages built now. Slovenian joins when its pages are written: add 'sl'.
  const builtLangs = ['en']

  // Where each Template lives while the owner compares them: /1/, /2/, /3/.
  // When one is picked it moves to '' and the Template Preview is removed.
  const mounts = templates.map((template, i) => ({ template, base: `/${i + 1}` }))

  const meta = {
    home: home.meta,
    services: servicesPage.meta,
    heightCleaning: heightCleaning.meta,
    about: about.meta,
    spacenet: spacenet.meta,
    contact: contact.meta,
  }

  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(outDir, { recursive: true })
  cpSync(path.join(root, 'public'), outDir, { recursive: true })
  const write = (file, content) => {
    const target = path.join(outDir, file)
    mkdirSync(path.dirname(target), { recursive: true })
    writeFileSync(target, content)
  }

  const photoCount = await loadPhotos()

  // Every stylesheet once, side by side.
  const stylesheets = [...new Set([preview.stylesheet, ...templates.map((t) => t.stylesheet)])]
  const css = new Map(await Promise.all(stylesheets.map(async (file) => [file, await tailwind(file)])))

  // The one script, under a name that changes with its content.
  const js = readFileSync(path.join(root, 'src/js/site.js'), 'utf8')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/\n\s*\n/g, '\n')
    .trim()
  const jsSrc = `/js/site.${createHash('sha256').update(js).digest('hex').slice(0, 8)}.js`
  write(jsSrc.slice(1), js)

  /** Every document written, so the response headers can allow exactly their inline styles. */
  const documents = []
  const emit = (file, html) => {
    write(file, html)
    documents.push(html)
  }
  /** Pages for sitemap.xml and /llms.txt: the first mount's, since the mounts repeat one another. */
  const sitePages = []

  for (const { template, base } of mounts) {
    for (const lang of builtLangs) {
      const pagePath = (key, language = lang) => base + localPath(language, PAGES[key].path)
      const urlOf = (key, language = lang) => seo.absolute(config, pagePath(key, language))
      for (const key of Object.keys(PAGES)) {
        const designed = key in template.pages
        const alternates = builtLangs.map((l) => ({ lang: l, url: urlOf(key, l) }))
        const ogFile = `/og/${template.id}-${key}.jpg`
        const image = existsSync(path.join(root, 'public', ogFile))
          ? {
              url: seo.absolute(config, ogFile),
              width: 1200,
              height: 630,
              alt: pick(meta[key].description, lang),
            }
          : undefined
        const title = designed ? pick(meta[key].title, lang) : `${pick(PAGES[key].label, lang)} · ${site.name}`
        const description = pick(meta[key].description, lang)
        const page = {
          url: urlOf(key),
          alternates,
          image,
          title,
          description,
          // A page the Template does not design yet is a stand-in, never to be indexed.
          noindex: !designed,
          breadcrumb:
            key === 'home'
              ? undefined
              : [
                  { name: pick(PAGES.home.label, lang), url: urlOf('home') },
                  { name: pick(PAGES[key].label, lang), url: urlOf(key) },
                ],
          detailed: key === 'services',
        }
        const context = {
          config,
          lang,
          key,
          base,
          /** Path of a page of this Template, e.g. href('services', '#rigging'). */
          href: (target, hash = '') => pagePath(target) + hash,
          /** The language switcher's entries; `href` is null for a language not built yet. */
          languages: LANGS.map((l) => ({
            lang: l,
            name: ui.languageNames[l],
            current: l === lang,
            href: builtLangs.includes(l) ? pagePath(key, l) : null,
          })),
        }
        const rendered = designed ? template.pages[key](context) : template.stub(context)
        emit(
          path.join(pagePath(key), 'index.html'),
          document({
            config,
            lang,
            title,
            description,
            page,
            css: css.get(template.stylesheet),
            scripts: [jsSrc],
            preload: [
              ...template.fonts.map(
                (href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`,
              ),
              ...(rendered.preload ?? []),
            ],
            themeColor: template.themeColor,
            jsonLd: designed
              ? seo.structuredData(config, lang, {
                  page,
                  urls: { services: urlOf('services'), own: { 'professional-height-cleaning': urlOf('heightCleaning') } },
                })
              : undefined,
            bodyClass: rendered.bodyClass,
            body: rendered.body,
          }),
        )
        if (designed && base === mounts[0].base) sitePages.push({ key, lang, url: page.url, alternates })
      }
    }
  }

  // The Template Preview at / and the page for addresses that do not exist.
  const previewPage = (file, { title, description, body }) =>
    emit(
      file,
      document({
        config,
        lang: 'en',
        title,
        description,
        page: { noindex: true },
        css: css.get(preview.stylesheet),
        body,
      }),
    )
  previewPage('index.html', preview.launcherPage({ mounts }))
  previewPage('404.html', preview.notFoundPage())

  write('robots.txt', seo.robotsTxt(config))
  write('sitemap.xml', seo.sitemapXml(sitePages))
  write('llms.txt', seo.llmsTxt({ pages: sitePages.filter((p) => p.lang === 'en') }))
  write('_headers', seo.headersFile(config, documents))

  const images = await writeImages(outDir)

  const kB = (text) => `${(Buffer.byteLength(text) / 1024).toFixed(1)} kB`
  console.log(
    [
      `Built ${documents.length} pages in ${Date.now() - started} ms for ${config.siteUrl}`,
      `(${config.indexable ? 'indexable' : 'noindex'}${config.analytics ? ', analytics' : ''}).`,
      `CSS ${[...css].map(([file, text]) => `${path.basename(path.dirname(file))} ${kB(text)}`).join(', ')}.`,
      `JS ${kB(js)}.`,
      `Pictures: ${images.total} files from ${photoCount} photos, ${images.made} new.`,
    ].join(' '),
  )
}
