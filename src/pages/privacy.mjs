// The privacy notice: a page of plain text, set in one column.
import { privacy } from '../content/privacy.mjs'
import { site, ui } from '../content/site.mjs'
import { esc } from '../lib/html.mjs'
import { shell } from './layout.mjs'
import { t } from './parts.mjs'

const LOCALES = { en: 'en-GB', sl: 'sl-SI' }

function main({ lang }) {
  const { street, postalCode, city, country } = site.address
  const updated = new Intl.DateTimeFormat(LOCALES[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(privacy.updated.date),
  )
  const heading = (title) => `<h2 class="display d-3 mt-14 text-chalk">${t(title, lang)}</h2>`
  const section = ({ title, paragraphs }) =>
    `${heading(title)}\n    ${paragraphs.map((paragraph) => `<p class="mt-4">${t(paragraph, lang)}</p>`).join('\n    ')}`
  return `<section class="wrap pt-14 pb-24 lg:pt-24 lg:pb-36" aria-labelledby="page-title">
  <p class="eyebrow">${t(privacy.eyebrow, lang)}</p>
  <h1 id="page-title" class="display d-1 mt-4">${t(privacy.title, lang)}</h1>
  <p class="mt-6 text-sm text-muted">${t(privacy.updated.label, lang)}: <time datetime="${privacy.updated.date}">${esc(updated)}</time></p>
  <div class="mt-12 max-w-[46rem] text-lg/relaxed text-fog">
    <p class="lead text-chalk">${t(privacy.intro, lang)}</p>
    ${heading(privacy.controller.title)}
    <p class="mt-4">${t(privacy.controller.text, lang)}</p>
    <address class="mt-4 border-l-4 border-signal pl-5 not-italic">
      <span class="block font-semibold text-chalk">${esc(site.legalName)}</span>
      <span class="block">${esc(street)}, ${esc(postalCode)} ${esc(city)}, ${t(country, lang)}</span>
      <span class="block"><a class="link" href="mailto:${esc(site.email)}"><span class="sr-only">${t(ui.email, lang)}: </span>${esc(site.email)}</a></span>
      <span class="block"><a class="link" href="${site.phone.href}"><span class="sr-only">${t(ui.phone, lang)}: </span>${esc(site.phone.display)}</a></span>
    </address>
    ${privacy.sections.map(section).join('\n    ')}
  </div>
</section>`
}

export default {
  meta: privacy.meta,
  stylesheet: 'src/pages/privacy.css',
  render(context) {
    return { body: shell(context, { overlay: false, main: main(context) }) }
  },
}
