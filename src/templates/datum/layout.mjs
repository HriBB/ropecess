// What every page of this Template shares: the header with its metadata bar,
// the menu for narrow screens, the quote band and the footer.
import { home, tagline } from '../../content/home.mjs'
import { NAV, PAGES, site, ui } from '../../content/site.mjs'
import { attrs, cx, esc, pick } from '../../lib/html.mjs'
import { arrow, bars, button, cross, label, square, t, two } from './parts.mjs'
import { text } from './text.mjs'

const navItems = ({ lang, key, href }) =>
  NAV.map((page, i) => ({
    no: two(i + 1),
    name: t(PAGES[page].label, lang),
    href: href(page),
    current: page === key,
  }))

const navLink = (item, cls, extra = '') =>
  `<a${attrs({ class: cls, href: item.href, 'aria-current': item.current ? 'page' : undefined })}><span class="nav-no">${item.no}</span>${item.name}${extra}</a>`

const wordmark = ({ lang, href }, cls) =>
  `<a${attrs({ class: cx('mark', cls), href: href('home'), 'aria-label': pick(ui.home, lang) })}>${square}${esc(site.name)}</a>`

/** "EN" to the eye, "EN, English" to a screen reader. */
const code = (language) => `${language.lang.toUpperCase()}<span class="sr-only">, ${esc(language.name)}</span>`

/** EN / SL. A language that is not built yet is shown, but inert. */
const languageList = ({ lang, languages }, cls) =>
  `<ul${attrs({ class: cx('lang', cls), 'aria-label': pick(ui.language, lang) })}>${languages
    .map((l) =>
      l.href
        ? `<li><a${attrs({ href: l.href, hreflang: l.lang, 'aria-current': l.current ? 'true' : undefined })}>${code(l)}</a></li>`
        : `<li><a${attrs({ role: 'link', 'aria-disabled': 'true', title: pick(ui.languagePending, lang) })}>${code(l)}</a></li>`,
    )
    .join('')}</ul>`

export const phoneLink = (cls) => `<a${attrs({ class: cls, href: site.phone.href })}>${esc(site.phone.display)}</a>`
export const emailLink = (cls) => `<a${attrs({ class: cls, href: `mailto:${site.email}` })}>${esc(site.email)}</a>`

function header(context) {
  const { lang, href } = context
  const items = navItems(context)
  const quote = t(ui.requestQuote, lang)
  return `<a class="skip" href="#main">${t(ui.skip, lang)}</a>
<header class="wrap">
<div class="hdr">
${wordmark(context, 'hdr-mark')}
<nav class="hdr-nav" aria-label="${t(ui.mainNav, lang)}"><ul>${items.map((item) => `<li>${navLink(item, 'nav-link')}</li>`).join('')}</ul></nav>
<div class="hdr-tools">
${languageList(context, 'max-xl:hidden')}
${button(href('contact'), quote, { cls: 'btn-sm max-md:hidden', icon: '' })}
<button class="btn btn-paper btn-sm xl:hidden" type="button" popovertarget="menu" aria-label="${t(ui.openMenu, lang)}">${bars}${t(ui.menu, lang)}</button>
</div>
</div>
<ul class="meta">
<li>${t(text.irata, lang)}</li>
<li class="max-sm:hidden">${t(text.since, lang)} ${site.foundedYear}</li>
<li class="max-lg:hidden">${[...site.markets.map((m) => m.code), 'EU'].join(' · ')}</li>
<li>${phoneLink('meta-link')}</li>
</ul>
</header>
<div class="menu" id="menu" popover data-menu>
<div class="wrap">
<div class="hdr">
${wordmark(context)}
<button class="btn btn-paper btn-sm" type="button" popovertarget="menu" popovertargetaction="hide" aria-label="${t(ui.closeMenu, lang)}">${cross}${t(text.close, lang)}</button>
</div>
<nav aria-label="${t(ui.menu, lang)}"><ul>${items.map((item) => `<li>${navLink(item, 'menu-link', arrow)}</li>`).join('')}</ul></nav>
<div class="menu-foot">
${languageList(context)}
${phoneLink('contact-line')}
${emailLink('contact-line')}
${button(href('contact'), quote, { cls: 'mt-4 w-full' })}
</div>
</div>
</div>`
}

/** The call to get in touch: a ruled box with the phone number, the email address and the way to the contact page. */
export function quoteBand({ lang, href }) {
  return `<section class="wrap pb-14 lg:pb-20" aria-labelledby="quote-title">
<div class="quote">
<div class="quote-copy">
${label(t(ui.footerContact, lang), { sq: true })}
<h2 id="quote-title" class="h2 mt-6">${t(home.cta.title, lang)}</h2>
<p class="lead mt-4 max-w-[30em]">${t(home.cta.text, lang)}</p>
${button(href('contact'), t(home.cta.button, lang), { cls: 'mt-8 max-sm:w-full' })}
</div>
<dl class="quote-lines">
<div><dt class="label">${t(ui.phone, lang)}</dt><dd>${phoneLink('quote-phone')}</dd></div>
<div><dt class="label">${t(ui.email, lang)}</dt><dd>${emailLink('quote-mail')}</dd></div>
</dl>
</div>
</section>`
}

/** The footer, ruled into cells like the title block of a drawing. */
function footer(context) {
  const { lang, href, year } = context
  const { street, postalCode, city, country } = site.address
  const pages = ['home', ...NAV].map((page) => ({
    name: t(PAGES[page].label, lang),
    href: href(page),
    current: page === context.key,
  }))
  return `<footer class="wrap">
<div class="foot">
<div class="foot-cell lg:col-span-4">
${wordmark(context)}
<p class="mt-3 max-w-[26em] text-muted">${t(tagline, lang)}</p>
</div>
<nav class="foot-cell lg:col-span-2" aria-label="${t(ui.footerNav, lang)}">
<h2 class="label">${t(ui.footerPages, lang)}</h2>
<ul class="mt-3">${pages.map((p) => `<li><a${attrs({ class: 'foot-link', href: p.href, 'aria-current': p.current ? 'page' : undefined })}>${p.name}</a></li>`).join('')}</ul>
</nav>
<div class="foot-cell lg:col-span-3">
<h2 class="label">${t(ui.footerContact, lang)}</h2>
<ul class="mt-3">
<li>${phoneLink('foot-link font-mono')}</li>
<li>${emailLink('foot-link font-mono')}</li>
</ul>
</div>
<div class="foot-cell lg:col-span-3">
<h2 class="label">${t(ui.footerCompany, lang)}</h2>
<address class="mt-5 not-italic">${esc(site.legalName)}<br>${esc(street)}<br>${esc(postalCode)} ${esc(city)}, ${t(country, lang)}</address>
<dl class="foot-ids">
<div><dt>${t(ui.vatId, lang)}</dt><dd>${esc(site.vatId)}</dd></div>
<div><dt>${t(ui.registrationNo, lang)}</dt><dd>${esc(site.registrationNo)}</dd></div>
</dl>
</div>
</div>
<div class="foot-base">
<p>© ${year} ${esc(site.legalName)}</p>
${languageList(context)}
</div>
</footer>`
}

/** A whole page: header, the given main content, footer. */
export const page = (context, main) => ({
  body: `<div class="page">
${header(context)}
<main id="main">
${main}
</main>
${footer(context)}
</div>`,
})
