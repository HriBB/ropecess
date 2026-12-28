// The homepage: hero with the facts as a spec table, the Services as a
// numbered index, How We Work as a process line, the Professional Height
// Cleaning block, the markets and the quote band.
import { home } from '../../content/home.mjs'
import { photo } from '../../content/photos.mjs'
import { capabilities, services } from '../../content/services.mjs'
import { site } from '../../content/site.mjs'
import { esc, pick } from '../../lib/html.mjs'
import { preloadLinks } from '../../lib/images.mjs'
import { page, quoteBand } from './layout.mjs'
import { arrow, button, capital, counter, figure, label, sectionHead, sentences, shot, spec, t, two } from './parts.mjs'
import { marked, text } from './text.mjs'

/**
 * The hero figure: tall beside the text from tablets up, square under it on
 * phones, where a tall one would be all the first screen shows. The same
 * options preload it.
 */
const HERO = {
  key: 'steel-climb',
  sources: [
    {
      media: '(min-width: 768px)',
      ratio: '5/6',
      widths: [400, 560, 800, 1080],
      sizes: '(min-width: 1400px) 528px, (min-width: 1024px) calc(42vw - 55px), 45vw',
    },
  ],
  ratio: '1/1',
  widths: [400, 560, 680, 800],
  sizes: 'calc(100vw - 2rem)',
}

/** The photo beside each Service in the index, and where its crop should look. */
const THUMBS = {
  'industrial-rope-access': { key: 'racking-hi-vis' },
  'photovoltaic-module-installation': { key: 'pv-array' },
  rigging: { key: 'arena-floor' },
  'stage-building': { key: 'stage-arch-cranes' },
  'professional-height-cleaning': { key: 'height-cleaning-12', focus: [0.6, 0.56] },
}

/** The headline with one phrase on the yellow mark; plain where the phrase is not in it. */
export function headline(lang) {
  const plain = pick(home.hero.title, lang)
  const phrase = marked[lang]
  const at = phrase ? plain.indexOf(phrase) : -1
  if (at < 0) return esc(plain)
  return `${esc(plain.slice(0, at))}<mark>${esc(phrase)}</mark>${esc(plain.slice(at + phrase.length))}`
}

function hero({ lang, href }, fig) {
  const { key, ...options } = HERO
  return `<section class="wrap" aria-labelledby="hero-title">
<div class="hero">
<div class="hero-copy">
${label(t(home.hero.eyebrow, lang), { sq: true })}
<h1 id="hero-title" class="h1 mt-6">${headline(lang)}</h1>
<p class="lead mt-6 max-w-[34em]">${t(home.hero.lead, lang)}</p>
<div class="mt-8 flex flex-col gap-3 sm:flex-row">
${button(href('contact'), t(home.hero.primary, lang))}
${button(href('services'), t(home.hero.secondary, lang), { kind: 'paper', icon: '' })}
</div>
</div>
${figure(lang, key, { no: fig(), cls: 'hero-fig', frame: 'hero-frame', eager: true, ...options })}
${spec(
  home.facts.map((fact) => [t(fact.value, lang), t(fact.label, lang)]),
  { cls: 'spec-values hero-spec' },
)}
</div>
</section>`
}

function servicesIndex({ lang, href }) {
  const rows = services
    .map((service, i) => {
      const thumb = THUMBS[service.id]
      return `<li class="svc-row">
<span class="svc-no">${two(i + 1)}</span>
<div class="svc-thumb">${shot(lang, thumb.key, {
        ratio: '3/2',
        widths: [200, 400],
        sizes: '(min-width: 1024px) 200px, (min-width: 768px) 15vw, 104px',
        ...(thumb.focus && { focus: thumb.focus }),
      })}</div>
<h3 class="svc-title"><a href="${href('services', `#${service.id}`)}">${t(service.title, lang)}</a></h3>
<p class="svc-sum">${t(service.summary, lang)}</p>
<span class="svc-go" aria-hidden="true">${arrow}</span>
</li>`
    })
    .join('\n')
  return `<section class="wrap sec" aria-labelledby="services-title">
${sectionHead({
  id: 'services-title',
  letter: 'A',
  eyebrow: t(home.services.eyebrow, lang),
  title: t(home.services.title, lang),
  lead: t(home.services.lead, lang),
})}
<div class="svc-head" aria-hidden="true">
<span>${t(text.colNo, lang)}</span><span>${t(text.colPhoto, lang)}</span><span>${t(text.colService, lang)}</span><span>${t(text.colSummary, lang)}</span>
</div>
<ol class="svc-list">
${rows}
</ol>
<div class="also">
<h3 class="label">${t(home.services.capabilitiesTitle, lang)}</h3>
<ul class="tags">${capabilities
    .map((c) => `<li><a class="tag" href="${href('services', `#${c.id}`)}">${t(c.title, lang)}</a></li>`)
    .join('')}</ul>
</div>
<p class="mt-8">${button(href('services'), t(home.services.link, lang), { kind: 'paper', cls: 'max-sm:w-full' })}</p>
</section>`
}

function howWeWork({ lang }, fig) {
  const how = home.howWeWork
  const steps = how.steps
    .map(
      (step, i) => `<li class="step">
${label(`${t(text.step, lang)} ${two(i + 1)}`, { cls: 'step-label' })}
${figure(lang, step.photo, {
  no: fig(),
  ratio: '4/3',
  widths: [420, 640, 840],
  sizes:
    '(min-width: 1400px) 408px, (min-width: 1024px) calc(33vw - 59px), (min-width: 768px) calc(33vw - 36px), calc(100vw - 3.5rem)',
})}
<h3 class="h3 mt-6">${t(step.title, lang)}</h3>
<p class="mt-3">${t(step.text, lang)}</p>
</li>`,
    )
    .join('\n')
  return `<section class="wrap sec" aria-labelledby="how-title">
${sectionHead({
  id: 'how-title',
  letter: 'B',
  eyebrow: t(how.eyebrow, lang),
  title: sentences(how.title, lang),
  lead: t(how.lead, lang),
})}
<ol class="steps">
${steps}
</ol>
</section>`
}

function heightCleaning({ lang, href }, fig) {
  const block = home.heightCleaning
  const [main, ...others] = block.photos
  return `<section class="wrap sec" aria-labelledby="cleaning-title">
<div class="spot">
<div class="spot-copy">
${label(t(block.eyebrow, lang), { chip: 'C' })}
<h2 id="cleaning-title" class="h2 mt-8">${t(block.title, lang)}</h2>
<p class="mt-5 max-w-[32em] text-[1.125rem]/[1.5]">${t(block.text, lang)}</p>
</div>
<ol class="spot-rows">${block.items.map((item, i) => `<li><span>C.${i + 1}</span>${t(item, lang)}</li>`).join('')}</ol>
<p class="spot-cta">${button(href('heightCleaning'), t(block.link, lang), { cls: 'max-sm:w-full' })}</p>
<div class="spot-figs fig-row">
${figure(lang, main, {
  no: fig(),
  ratio: '4/3',
  widths: [400, 600, 900, 1200],
  sizes:
    '(min-width: 1400px) 600px, (min-width: 1024px) calc(50vw - 100px), (min-width: 768px) calc(50vw - 60px), calc(100vw - 4.5rem)',
})}
${others
  .map((key) =>
    figure(lang, key, {
      no: fig(),
      cls: 'fig-fill fig-stack',
      sources: [
        {
          media: '(min-width: 768px)',
          ratio: '2/3',
          widths: [300, 450, 600],
          sizes: '(min-width: 1400px) 300px, (min-width: 1024px) calc(25vw - 50px), calc(25vw - 30px)',
        },
      ],
      ratio: '3/4',
      widths: [200, 320, 480],
      sizes: 'calc(50vw - 2.75rem)',
    }),
  )
  .join('\n')}
</div>
</div>
</section>`
}

function markets({ lang }, fig) {
  const block = home.markets
  const rows = [
    ...site.markets.map((market) => [esc(market.code), esc(capital(pick(market.name, lang)))]),
    ['EU', t(text.widerEu, lang)],
  ]
  return `<section class="wrap sec" aria-labelledby="where-title">
${sectionHead({
  id: 'where-title',
  letter: 'D',
  eyebrow: t(block.eyebrow, lang),
  title: sentences(block.title, lang),
  lead: t(block.text, lang),
})}
<div class="grid gap-y-8 pt-10 lg:grid-cols-12 lg:pt-14">
<div class="lg:col-span-7 lg:pr-14">
${spec(rows, { cls: 'spec-codes' })}
</div>
${figure(lang, 'racking-sunrise', {
  no: fig(),
  cls: 'lg:col-span-5',
  ratio: '16/9',
  widths: [400, 560, 800, 1100],
  sizes: '(min-width: 1400px) 550px, (min-width: 1024px) 40vw, calc(100vw - 2rem)',
})}
</div>
</section>`
}

export function homePage(context) {
  const fig = counter()
  const { key, ...options } = HERO
  const focus = photo(key).focus
  return {
    ...page(
      context,
      [
        hero(context, fig),
        servicesIndex(context),
        howWeWork(context, fig),
        heightCleaning(context, fig),
        markets(context, fig),
        quoteBand(context),
      ].join('\n'),
    ),
    preload: preloadLinks(key, {
      ...options,
      focus,
      sources: options.sources.map((source) => ({ focus, ...source })),
    }),
  }
}
