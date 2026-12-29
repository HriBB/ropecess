// The HTML document every page is wrapped in: one <head>, built the same way
// for every page, so search and sharing tags never depend on a page's design.
import { site } from '../content/site.mjs'
import { attrs, esc } from './html.mjs'
import { jsonLdTag, metaTags } from './seo.mjs'

/**
 *   config        from resolveConfig()
 *   lang          'en' or 'sl'
 *   title, description
 *   page          { url, alternates, image, noindex }, see metaTags() in seo.mjs
 *   css           the page's whole stylesheet; inlined, so no request blocks rendering
 *   scripts       URLs of deferred scripts
 *   preload       <link rel="preload"> tags: the fonts above the fold and the largest picture
 *   themeColor    colour of the browser's own interface around the page
 *   icons         { png, touch } from iconFiles() in icons.mjs
 *   jsonLd        structured data, or nothing
 *   bodyClass, body
 */
export function document({
  config,
  lang,
  title,
  description,
  page,
  css,
  scripts = [],
  preload = [],
  themeColor,
  icons,
  jsonLd,
  bodyClass,
  body,
}) {
  if (css.includes('</style')) throw new Error('document: the stylesheet contains "</style" and cannot be inlined')
  const head = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    // What the first screen needs goes before the stylesheet, so the browser asks for it at once.
    ...preload,
    `<style>${css}</style>`,
    ...scripts.map((src) => `<script defer src="${esc(src)}"></script>`),
    ...(config.analytics
      ? [`<script defer data-domain="${site.analytics.domain}" src="${site.analytics.src}"></script>`]
      : []),
    ...metaTags({ lang, title, description, page }),
    `<link rel="icon" type="image/png" sizes="48x48" href="${esc(icons.png)}">`,
    `<link rel="apple-touch-icon" href="${esc(icons.touch)}">`,
    ...(themeColor ? [`<meta name="theme-color" content="${esc(themeColor)}">`] : []),
    ...(jsonLd ? [jsonLdTag(jsonLd)] : []),
  ]
  return `<!doctype html>
<html lang="${lang}">
<head>
${head.join('\n')}
</head>
<body${attrs({ class: bodyClass })}>
${body}
</body>
</html>
`
}
