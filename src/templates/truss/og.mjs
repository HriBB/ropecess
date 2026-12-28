// The sharing pictures: a 1200 × 630 card per designed page, in the Template's
// own type and colours. scripts/og-images.mjs photographs them.
import { home } from '../../content/home.mjs'
import { servicesPage } from '../../content/services.mjs'
import { lines, mark, photo, t, wordmarkSymbol } from './parts.mjs'
import { text } from './text.mjs'

const CARDS = {
  home: {
    title: home.hero.title,
    breaks: text.homeTitleLines,
    size: 'og-title',
    photo: { key: 'arena-rigger', ratio: '5/6' },
  },
  services: {
    title: servicesPage.hero.title,
    breaks: text.servicesCardLines,
    size: 'og-title og-title-short',
    photo: { key: 'steel-climb', ratio: '5/6' },
  },
}

export function ogCard({ lang, key }) {
  const card = CARDS[key]
  return {
    body: `${wordmarkSymbol}
<div class="og">
  <div class="og-photo">${photo(card.photo.key, lang, { alt: '', ratio: card.photo.ratio, widths: [800], sizes: '520px', eager: true })}</div>
  <div class="og-copy">
    ${mark('h-[1.375rem]')}
    <p class="display ${card.size}">${lines(card.title, lang, card.breaks)}</p>
    <p class="og-facts">${home.facts.map((fact) => `<span>${t(fact.value, lang)}</span>`).join('')}</p>
  </div>
</div>`,
  }
}
