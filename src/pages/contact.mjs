// The Contact page: where every "Request a quote" button leads. The headline
// and the Inquiry form first, then the direct ways to reach the company and
// its legal details, and a photo to close. No quote band: this is where the
// band points.
import { contact } from '../content/contact.mjs'
import { site, ui } from '../content/site.mjs'
import { esc } from '../lib/html.mjs'
import { inquiryForm } from './form.mjs'
import { companyDetails, shell } from './layout.mjs'
import { lines, photoSet, t } from './parts.mjs'

function main(context) {
  const { lang } = context
  const { hero } = contact
  // In the page's order the form follows the headline, so a phone shows it
  // before the details; wide screens set the details under the headline and
  // the form beside both.
  return `<section class="wrap pt-14 pb-20 lg:pt-24 lg:pb-32" aria-labelledby="page-title">
  <div class="grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
    <div class="lg:col-span-5">
      <p class="eyebrow">${t(hero.eyebrow, lang)}</p>
      <h1 id="page-title" class="display d-1 mt-4">${lines(hero.title, lang, hero.titleLines)}</h1>
      <p class="lead mt-7 max-w-[30rem]">${t(hero.lead, lang)}</p>
    </div>
    <div class="lg:col-span-6 lg:col-start-7 lg:row-span-2">
      <div class="bg-raised px-5 py-8 sm:p-10 lg:p-12">
        <h2 class="display d-3">${t(contact.formTitle, lang)}</h2>
        <div class="mt-8">
  ${inquiryForm(context, 'contact')}
        </div>
      </div>
    </div>
    <div class="lg:col-span-5 lg:col-start-1 lg:row-start-2">
      <h2 class="eyebrow">${t(contact.direct, lang)}</h2>
      <p class="mt-4"><a class="display inline-flex min-h-11 items-center text-[clamp(2.5rem,4.4vw,4rem)]" href="${site.phone.href}"><span class="sr-only">${t(ui.phone, lang)}: </span>${esc(site.phone.display)}</a></p>
      <p class="mt-1"><a class="link inline-flex min-h-11 items-center text-lg font-semibold [overflow-wrap:anywhere] sm:text-xl" href="mailto:${esc(site.email)}"><span class="sr-only">${t(ui.email, lang)}: </span>${esc(site.email)}</a></p>
      <h2 class="eyebrow mt-12">${t(contact.company, lang)}</h2>
      <div class="mt-4">
        ${companyDetails(lang)}
      </div>
    </div>
  </div>
</section>
<div class="cphoto">${photoSet(contact.photo, lang, {
    ratio: '4/3',
    widths: [480, 750, 1080],
    sizes: '100vw',
    sources: [{ media: '(min-width: 64rem)', ratio: '21/9', widths: [1280, 1600, 2000], sizes: '100vw' }],
  })}</div>`
}

export default {
  meta: contact.meta,
  stylesheet: 'src/pages/contact.css',
  scripts: ['inquiry'],
  card: {
    title: contact.hero.title,
    breaks: contact.hero.titleLines,
    // "Povpraševanje." is too long a word for the large size.
    size: { en: 'og-title-short' },
    photo: { key: contact.photo, ratio: '5/6', focus: [0.38, 0.5] },
  },
  render(context) {
    return { body: shell(context, { overlay: false, main: main(context) }) }
  },
}
