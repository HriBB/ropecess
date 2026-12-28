// The Template Preview's switcher: a small bar the build adds to the end of
// every Template page, to move between the Templates and between their
// pages. The Templates know nothing about it, and it goes away with the
// Template Preview (see CONTEXT.md).
//
// It floats at the bottom of the screen while the page scrolls and comes to
// rest below the footer at the end of the page, so it never covers the last
// lines of a design.
import { PAGES } from '../content/site.mjs'
import { attrs, esc, pick } from '../lib/html.mjs'

/** Plain CSS, added after a Template's own stylesheet. Every name starts with "tp-". */
export const switcherCss = `
.tp-dock{position:sticky;bottom:0;z-index:2147483000;display:flex;justify-content:center;padding:12px;pointer-events:none}
.tp-bar{pointer-events:auto;display:flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:#14171a;color:#fff;border:1px solid #5b6168;box-shadow:0 8px 28px rgb(0 0 0/.35);font:600 14px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;text-transform:none}
.tp-bar ul{display:flex;gap:2px;margin:0;padding:0;list-style:none}
.tp-bar a{display:flex;align-items:center;justify-content:center;min-width:44px;height:44px;padding:0 14px;border-radius:999px;color:#fff;text-decoration:none}
.tp-bar a:hover{background:#2c3238}
.tp-bar a[aria-current]{background:#fff;color:#14171a}
.tp-bar a:focus-visible{outline:2px solid #fff;outline-offset:2px}
.tp-bar svg{width:18px;height:18px}
.tp-rule{width:1px;height:24px;background:#5b6168}
@media print{.tp-dock{display:none}}
`
  .replace(/\n/g, '')
  .trim()

/**
 *   mounts    [{ template, base, number }], see templates/index.mjs
 *   current   the mount this page belongs to
 *   key       this page's key in PAGES
 *   lang      language of the page
 *   pagePath  (base, key) => path of that page in this language
 */
export function switcher({ mounts, current, key, lang, pagePath }) {
  const link = (href, label, { name, on, icon } = {}) =>
    `<li><a${attrs({ href, 'aria-label': name, 'aria-current': on ? 'true' : undefined })}>${icon ?? esc(label)}</a></li>`
  const grid =
    '<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="10" y="2" width="6" height="6" rx="1"/><rect x="2" y="10" width="6" height="6" rx="1"/><rect x="10" y="10" width="6" height="6" rx="1"/></svg>'
  return `<div class="tp-dock"><nav class="tp-bar" aria-label="Template preview">
<ul>${link('/', '', { name: 'All templates', icon: grid })}</ul>
<span class="tp-rule"></span>
<ul>${mounts
    .map((mount) =>
      link(pagePath(mount.base, key), mount.number, {
        name: `Template ${mount.number}: ${mount.template.name}`,
        on: mount === current,
      }),
    )
    .join('')}</ul>
<span class="tp-rule"></span>
<ul>${['home', 'services']
    .map((page) => link(pagePath(current.base, page), pick(PAGES[page].label, lang), { on: page === key }))
    .join('')}</ul>
</nav></div>`
}
