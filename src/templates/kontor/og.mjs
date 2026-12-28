// The sharing picture of a page, as a 1200 × 630 page that
// scripts/og-images.mjs photographs: the wordmark, the page's headline and
// one photo, in Kontor's paper, ink and red.
import { home } from '../../content/home.mjs'
import { servicesPage } from '../../content/services.mjs'
import { site } from '../../content/site.mjs'
import { lines, pic, t } from './parts.mjs'

const CARDS = {
  home: { eyebrow: home.hero.eyebrow, title: home.hero.title, photo: 'racking-technician', focus: 'object-[24%_60%]' },
  services: {
    eyebrow: servicesPage.hero.eyebrow,
    title: servicesPage.hero.title,
    photo: 'steel-beam-pair',
    focus: 'object-[20%_55%]',
  },
}

export function ogCard({ lang, key }) {
  const text = t(lang)
  const card = CARDS[key]
  const facts = home.facts
    .slice(0, 3)
    .map((fact) => `<li class="border-l border-line pl-5 first:border-l-0 first:pl-0">${text(fact.value)}</li>`)
    .join('')
  return {
    body: `<main class="flex h-[630px] w-[1200px] overflow-hidden bg-paper">
  <div class="flex w-[672px] flex-none flex-col justify-between px-[64px] pt-[56px] pb-[52px]">
    <p class="mark text-[36px]">${site.name}</p>
    <div>
      <p class="eyebrow text-[17px]">${text(card.eyebrow)}</p>
      <h1 class="mt-[18px] text-[58px] leading-[1.05] tracking-[-0.022em]">${lines(lang)(card.title)}</h1>
    </div>
    <ul class="flex gap-5 border-t border-ink pt-[22px] font-display text-[25px] leading-none font-semibold tracking-tight">${facts}</ul>
  </div>
  <div class="relative grow">${pic(card.photo, lang, { widths: [1200], sizes: '528px', eager: true, cls: `absolute inset-0 size-full object-cover ${card.focus}` })}</div>
</main>`,
  }
}
