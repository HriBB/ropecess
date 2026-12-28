// Kontor's homepage: the hero with the four facts, the Services as photo
// cards, How We Work as three steps under one wide photo, the Professional
// Height Cleaning spotlight on a tinted panel, the markets, the quote band.
import { home } from '../../content/home.mjs'
import { capabilities, services } from '../../content/services.mjs'
import { site } from '../../content/site.mjs'
import { cx, pick } from '../../lib/html.mjs'
import { shell } from './layout.mjs'
import { SLOT, heroPic, heroPreload, icon, lines, pic, quoteBand, t } from './parts.mjs'
import { words } from './text.mjs'

const HERO = 'racking-technician'

/** A section's opening: the red label and the headline on the left, the lead paragraph on the right. */
const opening = (lang, { id, eyebrow, title, lead }, text = t(lang)) => `<div class="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-7">
        <p class="eyebrow">${text(eyebrow)}</p>
        <h2 id="${id}" class="display-2 mt-4">${lines(lang)(title)}</h2>
      </div>
      <p class="lead lg:col-span-5 lg:pb-1">${text(lead)}</p>
    </div>`

function hero({ lang, href }) {
  const text = t(lang)
  const facts = home.facts
    .map(
      (fact, i) => `<div class="${cx(
        'border-line py-5 lg:border-b-0 lg:pt-6 lg:pb-0',
        i < 2 && 'border-b',
        i % 2 === 0 ? 'border-r pr-4 lg:border-r-0' : 'pl-4',
        i > 0 && 'lg:border-l lg:pl-6',
      )}">
        <dt class="font-display text-[1.3125rem] leading-tight font-semibold tracking-tight lg:text-[1.625rem]">${text(fact.value)}</dt>
        <dd class="mt-1.5 text-[0.9375rem] leading-snug text-soft">${text(fact.label)}</dd>
      </div>`,
    )
    .join('')
  return `<section class="pt-10 lg:pt-[4.25rem]" aria-labelledby="hero-title">
  <div class="hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${text(home.hero.eyebrow)}</p>
      <h1 id="hero-title" class="display-1 mt-5">${text(home.hero.title)}</h1>
      <p class="lead mt-6 max-w-[34rem] lg:mt-7">${text(home.hero.lead)}</p>
      <p class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-9">
        <a class="btn btn-primary" href="${href('contact')}">${text(home.hero.primary)}</a>
        <a class="link inline-flex min-h-11 items-center" href="${href('services')}">${text(home.hero.secondary)}</a>
      </p>
    </div>
    <dl class="hero-row grid grid-cols-2 border-t border-ink lg:grid-cols-4">${facts}</dl>
    <div class="hero-photo bg-panel lg:[--hero-focus:24%_60%]">${heroPic(HERO, lang)}</div>
  </div>
</section>`
}

/** Which photo stands for each Service on its card, and where its crop is centred when the photo's own focus does not suit. */
const CARD_PHOTO = {
  'industrial-rope-access': { key: 'steel-climb' },
  'photovoltaic-module-installation': { key: 'pv-array' },
  rigging: { key: 'arena-rigger' },
  'stage-building': { key: 'stage-arch', focus: [0.5, 0.78] },
  'professional-height-cleaning': { key: 'height-cleaning-banner' },
}

function servicesSection({ lang, href }) {
  const text = t(lang)
  const cards = services
    .map((service, i) => {
      // Three cards in the first row, two wider ones in the second. Between the phone and
      // the desktop layout the cards stand two abreast and the fifth spans both columns.
      const wide = i >= 3
      const { key, focus } = CARD_PHOTO[service.id]
      const slot = [SLOT.cardThird, SLOT.cardThird, SLOT.cardThird, SLOT.cardHalf, SLOT.cardWide][i]
      return `<li class="${cx('card relative', wide ? 'lg:col-span-3' : 'lg:col-span-2', i === 4 && 'sm:max-lg:col-span-2')}">
        <div class="bg-panel">${pic(key, lang, { ...slot, ...(focus && { focus }) })}</div>
        <h3 class="display-3 mt-5 flex items-start justify-between gap-4">
          <a class="decoration-rope decoration-2 underline-offset-[0.2em] after:absolute after:inset-0 hover:underline" href="${href('services', `#${service.id}`)}">${text(service.title)}</a>
          <span class="mt-1 text-rope">${icon.arrow}</span>
        </h3>
        <p class="mt-2.5 max-w-[34rem] text-soft">${text(service.summary)}</p>
      </li>`
    })
    .join('')
  const also = capabilities
    .map(
      (capability) =>
        `<li><a class="inline-flex min-h-11 items-center underline decoration-muted/50 underline-offset-[0.3em] hover:decoration-rope lg:min-h-9" href="${href('services', `#${capability.id}`)}">${text(capability.title)}</a></li>`,
    )
    .join('')
  return `<section class="section" aria-labelledby="services-title">
  <div class="wrap">
    ${opening(lang, { id: 'services-title', ...home.services })}
    <ul class="mt-10 grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-y-14">${cards}</ul>
    <div class="mt-12 grid gap-x-16 gap-y-3 border-t border-line pt-7 lg:mt-20 lg:grid-cols-12 lg:pt-9">
      <h3 class="label lg:col-span-3 lg:pt-2.5">${text(home.services.capabilitiesTitle)}</h3>
      <div class="lg:col-span-9">
        <ul class="flex flex-wrap gap-x-7">${also}</ul>
        <p class="mt-5 lg:mt-6"><a class="link inline-flex min-h-11 items-center gap-2.5" href="${href('services')}">${text(home.services.link)}${icon.arrow}</a></p>
      </div>
    </div>
  </div>
</section>`
}

function howWeWork({ lang }) {
  const text = t(lang)
  const steps = home.howWeWork.steps
    .map(
      (step, i) => `<li class="grid grid-cols-[2.75rem_1fr] gap-x-3 border-t border-ink pt-5 lg:block lg:pt-6">
        <p class="font-display text-[2.25rem] leading-none font-semibold text-rope lg:text-[2.75rem]" aria-hidden="true">${i + 1}</p>
        <div>
          <h3 class="display-3 lg:mt-5">${text(step.title)}</h3>
          <p class="mt-2.5 text-soft lg:mt-3">${text(step.text)}</p>
        </div>
      </li>`,
    )
    .join('')
  return `<section class="section" aria-labelledby="how-title">
  <div class="wrap">
    ${opening(lang, { id: 'how-title', ...home.howWeWork })}
    <div class="mt-10 bg-panel lg:mt-16">${pic('warehouse-structure', lang, SLOT.wide)}</div>
    <ol class="mt-9 grid gap-x-16 gap-y-9 lg:mt-14 lg:grid-cols-3">${steps}</ol>
  </div>
</section>`
}

function heightCleaning({ lang, href }) {
  const text = t(lang)
  const section = home.heightCleaning
  const items = section.items
    .map(
      (item) =>
        `<li class="flex items-baseline gap-3 border-b border-ink/15 py-3.5"><span class="size-1.5 flex-none -translate-y-0.5 bg-rope" aria-hidden="true"></span>${text(item)}</li>`,
    )
    .join('')
  return `<section class="bg-panel" aria-labelledby="cleaning-title">
  <div class="wrap grid gap-x-16 gap-y-10 py-[4.5rem] lg:grid-cols-12 lg:items-center lg:py-32">
    <div class="pair pair-left [--pair-edge:var(--color-panel)] lg:col-span-6">
      ${pic('height-cleaning-04', lang, SLOT.pairSix)}
      <div class="pair-inset">${pic('hydro-blasting', lang, { ...SLOT.inset, sizes: '(min-width: 87rem) 14.1rem, (min-width: 64rem) 17vw, 32vw' })}</div>
    </div>
    <div class="lg:col-span-5 lg:col-start-8">
      <p class="eyebrow">${text(section.eyebrow)}</p>
      <h2 id="cleaning-title" class="display-2 mt-4">${text(section.title)}</h2>
      <p class="lead mt-6">${text(section.text)}</p>
      <ul class="mt-7 grid gap-x-8 border-t border-ink/15 sm:grid-cols-2 lg:mt-8">${items}</ul>
      <p class="mt-9"><a class="btn btn-outline w-full sm:w-auto" href="${href('heightCleaning')}">${text(section.link)}${icon.arrow}</a></p>
    </div>
  </div>
</section>`
}

function markets({ lang }) {
  const text = t(lang)
  // In the order the text names them: the markets abroad first, then home.
  const names = ['DE', 'NL', 'BE', 'SI'].map((code) => pick(site.markets.find((m) => m.code === code).name, lang))
  const list = [...names, pick(words.widerEu, lang)]
    .map(
      (name, i) =>
        `<li class="${cx(
          'border-line py-4 font-display text-[1.3125rem] leading-tight font-semibold tracking-tight lg:border-b-0 lg:py-0 lg:pt-6 lg:text-[1.625rem]',
          i < 4 && 'border-b',
          i > 0 && 'lg:border-l lg:pl-6',
        )}">${text(name.charAt(0).toUpperCase() + name.slice(1))}</li>`,
    )
    .join('')
  return `<section class="section" aria-labelledby="markets-title">
  <div class="wrap">
    <div class="grid gap-x-16 gap-y-6 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <p class="eyebrow">${text(home.markets.eyebrow)}</p>
        <h2 id="markets-title" class="display-2 mt-4">${lines(lang)(home.markets.title)}</h2>
      </div>
      <p class="lead lg:col-span-5 lg:col-start-8 lg:pt-9">${text(home.markets.text)}</p>
    </div>
    <ul class="mt-9 border-t border-ink lg:mt-16 lg:grid lg:grid-cols-5">${list}</ul>
  </div>
</section>`
}

export function homePage(context) {
  return {
    body: shell(
      context,
      [hero, servicesSection, howWeWork, heightCleaning, markets, quoteBand].map((section) => section(context)).join('\n'),
    ),
    preload: heroPreload(HERO, context.lang),
  }
}
