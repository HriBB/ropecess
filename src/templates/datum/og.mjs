// The sharing pictures: a fixed 1200 × 630 card with the wordmark, the page's
// headline and one photo framed as a figure. scripts/og-images.mjs
// photographs it; the Template Preview also shows the homepage's as a thumbnail.
import { home } from '../../content/home.mjs'
import { servicesPage } from '../../content/services.mjs'
import { site } from '../../content/site.mjs'
import { esc } from '../../lib/html.mjs'
import { headline } from './home.mjs'
import { figure, label, sentences, square, t } from './parts.mjs'
import { text } from './text.mjs'

export function ogCard({ lang, key }) {
  const card =
    key === 'services'
      ? {
          eyebrow: t(servicesPage.hero.eyebrow, lang),
          title: sentences(servicesPage.hero.title, lang),
          size: 'og-title-short',
          photo: 'steel-frame-technician',
        }
      : { eyebrow: t(home.hero.eyebrow, lang), title: headline(lang), size: '', photo: 'steel-climb' }
  return {
    body: `<div class="og">
<div class="og-copy">
<p class="mark og-mark">${square}${esc(site.name)}</p>
<div class="mt-auto">
${label(card.eyebrow, { sq: true })}
<p class="og-title ${card.size}">${card.title}</p>
</div>
<p class="og-meta"><span>${t(text.irata, lang)}</span><span>${t(text.since, lang)} ${site.foundedYear}</span><span>${new URL(site.url).host}</span></p>
</div>
${figure(lang, card.photo, { no: '01', cls: 'og-fig', frame: 'og-frame', ratio: '5/6', widths: [960], sizes: '460px', eager: true })}
</div>`,
  }
}
