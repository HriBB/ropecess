// The sharing pictures: a 1200 × 630 card per page and language, in the
// site's own type and colours. scripts/og-images.mjs photographs them.
//
// A page describes its card in its module (`card`):
//
//   title    the headline, an L() pair
//   breaks   where it breaks, per language: see lines() in parts.mjs. A card is
//            660 px wide for text: at 90 px a line holds about 17 letters, at 116 px about 13
//   size     'og-title-short' for a headline of few words, set larger (116 px), or
//            'og-title-long' for one of five lines, set smaller (76 px). A language
//            whose headline needs another size than the others: { sl: 'og-title-long' }
//   photo    { key, ratio, focus? }: the photo on the right, 540 px wide
import { home } from '../content/home.mjs'
import { lines, mark, photo, t, wordmarkSymbol } from './parts.mjs'

export const stylesheet = 'src/pages/og.css'

export function ogCard({ lang }, card) {
  const { key, ratio = '5/6', focus } = card.photo
  const size = (typeof card.size === 'object' ? card.size[lang] : card.size) ?? ''
  return {
    body: `${wordmarkSymbol}
<div class="og">
  <div class="og-photo">${photo(key, lang, { alt: '', ratio, ...(focus && { focus }), widths: [800], sizes: '520px', eager: true })}</div>
  <div class="og-copy">
    ${mark('h-[1.375rem]')}
    <p class="display og-title ${size}">${lines(card.title, lang, card.breaks)}</p>
    <p class="og-facts">${home.facts.map((fact) => `<span>${t(fact.value, lang)}</span>`).join('')}</p>
  </div>
</div>`,
  }
}
