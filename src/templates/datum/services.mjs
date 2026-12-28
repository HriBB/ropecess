// The Services page: a hero figure, then the five Services as numbered sheets
// beside a sticky index. Each sheet has its text, a spec table, two figures
// and, beneath them, the Specialist Capabilities that belong to it.
import { capabilitiesOf, services, servicesPage } from '../../content/services.mjs'
import { PAGES } from '../../content/site.mjs'
import { preloadLinks } from '../../lib/images.mjs'
import { page, quoteBand } from './layout.mjs'
import { arrowDown, button, counter, figure, label, sentences, shot, spec, t, two } from './parts.mjs'
import { text } from './text.mjs'

/** The hero figure: a wide strip on desktops, taller crops on narrower screens. The same options preload it. */
const HERO = {
  key: 'steel-frame-technician',
  focus: [0.38, 0.42],
  sources: [
    {
      media: '(min-width: 1024px)',
      ratio: '3/1',
      widths: [1100, 1320, 1600, 2000],
      sizes: '(min-width: 1400px) 1320px, calc(100vw - 5rem)',
    },
    { media: '(min-width: 640px)', ratio: '16/9', widths: [640, 960, 1280], sizes: 'calc(100vw - 3rem)' },
  ],
  ratio: '4/3',
  widths: [400, 680, 800, 1080],
  sizes: 'calc(100vw - 2rem)',
}

/** The two figures of each Service: a wide one and a tall one. */
const FIGURES = {
  'industrial-rope-access': ['racking-technician', 'racking-hi-vis'],
  'photovoltaic-module-installation': ['pv-array', 'pv-roof-road'],
  rigging: ['arena-floor', 'arena-rigger'],
  'stage-building': ['stage-arch-cranes', 'stage-roof-truss'],
  'professional-height-cleaning': ['height-cleaning-04', 'height-cleaning-12'],
}

/** Where a capability's small photo should look, when the catalogue's focus point suits a larger crop better. */
const THUMB_FOCUS = { 'height-cleaning-03': [0.5, 0.36] }

function hero({ lang }, fig) {
  const { key, ...options } = HERO
  const intro = servicesPage.hero
  return `<section class="wrap sec" aria-labelledby="hero-title">
<div class="grid gap-y-6 py-10 lg:grid-cols-12 lg:py-14">
<div class="lg:col-span-8 lg:pr-14">
${label(t(intro.eyebrow, lang), { sq: true })}
<h1 id="hero-title" class="h1 mt-6">${sentences(intro.title, lang)}</h1>
</div>
<p class="lead lg:col-span-4 lg:self-end">${t(intro.lead, lang)}</p>
</div>
${figure(lang, key, {
  no: fig(),
  eager: true,
  ...options,
  sources: options.sources.map((source) => ({ focus: options.focus, ...source })),
})}
</section>`
}

function index({ lang }) {
  return `<div class="idx">
<nav id="index" aria-label="${t(PAGES.services.label, lang)}">
${label(t(text.index, lang), { tag: 'h2', cls: 'idx-head' })}
<ol>${services
    .map(
      (service, i) =>
        `<li><a class="idx-link" href="#${service.id}"><span class="nav-no">${two(i + 1)}</span>${t(service.title, lang)}${arrowDown}</a></li>`,
    )
    .join('')}</ol>
</nav>
<div class="idx-note">
${label(t(servicesPage.capabilities.title, lang), { tag: 'h2' })}
<p class="mt-3 text-muted">${t(servicesPage.capabilities.lead, lang)}</p>
</div>
</div>`
}

function capabilityRows(lang, service, number) {
  const own = capabilitiesOf(service.id)
  if (!own.length) return ''
  return `<div class="caps">
${label(t(servicesPage.capabilities.title, lang), { tag: 'h3', cls: 'caps-head' })}
<ul>${own
    .map(
      (capability, i) => `<li id="${capability.id}" class="cap">
<div class="cap-thumb">${shot(lang, capability.photo, {
        ratio: '4/3',
        widths: [200, 400],
        sizes: '(min-width: 768px) 200px, 104px',
        ...(THUMB_FOCUS[capability.photo] && { focus: THUMB_FOCUS[capability.photo] }),
      })}</div>
<div class="cap-title"><span class="cap-no">${number}.${i + 1}</span><h4 class="h4">${t(capability.title, lang)}</h4></div>
<p class="cap-text">${t(capability.text, lang)}</p>
</li>`,
    )
    .join('')}</ul>
</div>`
}

function sheet({ lang, href }, service, i, fig) {
  const number = two(i + 1)
  const own = capabilitiesOf(service.id)
  const [wide, tall] = FIGURES[service.id]
  const rows = [
    [
      t(servicesPage.scopeLabel, lang),
      `<ul class="spec-list">${service.scope.map((item) => `<li>${t(item, lang)}</li>`).join('')}</ul>`,
    ],
    ...(own.length
      ? [
          [
            t(servicesPage.capabilities.title, lang),
            `<ul class="spec-list spec-links">${own.map((c) => `<li><a class="link" href="#${c.id}"><span>${t(c.title, lang)}</span></a></li>`).join('')}</ul>`,
          ],
        ]
      : []),
  ]
  const wideFigure = (cls) =>
    figure(lang, wide, {
      no: fig(),
      cls,
      ratio: '3/2',
      widths: [400, 680, 960, 1280],
      sizes:
        '(min-width: 1400px) 640px, (min-width: 1024px) calc(50vw - 60px), (min-width: 768px) calc(67vw - 52px), calc(100vw - 2rem)',
    })
  const tallFigure = (cls) =>
    figure(lang, tall, {
      no: fig(),
      cls: `fig-fill ${cls}`,
      sources: [
        {
          media: '(min-width: 768px)',
          ratio: '3/4',
          widths: [330, 480, 660],
          sizes: '(min-width: 1400px) 330px, (min-width: 1024px) calc(25vw - 20px), calc(33vw - 16px)',
        },
      ],
      ratio: '4/3',
      widths: [400, 680, 800],
      sizes: 'calc(100vw - 2rem)',
    })
  // Odd sheets lead with the wide figure, even ones with the tall one.
  const figures =
    i % 2 === 0
      ? `${wideFigure('md:col-span-8 md:pr-5 lg:col-span-6')}\n${tallFigure('md:col-span-4 lg:col-span-3')}`
      : `${tallFigure('md:col-span-4 md:pr-5 lg:col-span-3')}\n${wideFigure('md:col-span-8 lg:col-span-6')}`
  return `<section id="${service.id}" class="sheet" aria-labelledby="${service.id}-title">
<div class="sheet-bar">
${label(t(text.service, lang), { chip: number })}
<span class="label max-lg:hidden" aria-hidden="true">${number} / ${two(services.length)}</span>
<a class="label sheet-up lg:hidden" href="#index">${t(text.index, lang)}</a>
</div>
<h2 id="${service.id}-title" class="h2 pt-8 lg:pt-10">${t(service.title, lang)}</h2>
<div class="grid gap-y-8 pt-6 lg:grid-cols-9">
<div class="prose lg:col-span-5 lg:pr-14">
${service.description.map((paragraph) => `<p>${t(paragraph, lang)}</p>`).join('\n')}
${service.page ? button(href(service.page), t(servicesPage.ownPage, lang), { cls: 'mt-4 max-sm:w-full' }) : ''}
</div>
${spec(rows, { cls: 'spec-stack lg:col-span-4' })}
</div>
<div class="fig-row grid gap-y-6 pt-10 md:grid-cols-12 md:gap-y-3 lg:grid-cols-9">
${figures}
</div>
${capabilityRows(lang, service, number)}
</section>`
}

export function servicesPageBody(context) {
  const fig = counter()
  const { key, ...options } = HERO
  return {
    ...page(
      context,
      `${hero(context, fig)}
<div class="wrap sec">
<div class="grid lg:grid-cols-12">
<div class="lg:col-span-3 lg:pr-10">
${index(context)}
</div>
<div class="lg:col-span-9">
${services.map((service, i) => sheet(context, service, i, fig)).join('\n')}
</div>
</div>
</div>
${quoteBand(context)}`,
    ),
    preload: preloadLinks(key, {
      ...options,
      sources: options.sources.map((source) => ({ focus: options.focus, ...source })),
    }),
  }
}
