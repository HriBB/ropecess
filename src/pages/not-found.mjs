// The page for an address that does not exist: /404.html, and /sl/404.html
// for addresses under /sl/. It says so and offers the ways on.
import { notFound, site, ui } from '../content/site.mjs'
import { esc, pick } from '../lib/html.mjs'
import { shell } from './layout.mjs'
import { button, t } from './parts.mjs'

export default {
  meta: { title: notFound.title, description: notFound.text },
  stylesheet: 'src/pages/not-found.css',
  render(context) {
    const { lang, href } = context
    return {
      body: shell(context, {
        overlay: false,
        main: `<section class="wrap py-24 lg:py-40" aria-labelledby="page-title">
  <p class="eyebrow">${t(notFound.eyebrow, lang)}</p>
  <h1 id="page-title" class="display d-poster mt-4">${t(notFound.heading, lang)}</h1>
  <p class="lead mt-8 max-w-[34rem]">${t(notFound.text, lang)}</p>
  <div class="mt-10 flex flex-wrap gap-3.5">
    ${button(href('home'), pick(notFound.home, lang), 'signal')}
    ${button(href('services'), pick(notFound.services, lang), 'ghost')}
  </div>
  <dl class="mt-16 grid max-w-[44rem] gap-8 border-t border-steel pt-8 sm:grid-cols-2">
    <div>
      <dt class="eyebrow">${t(ui.phone, lang)}</dt>
      <dd class="mt-1"><a class="display d-3 inline-flex min-h-11 items-center" href="${site.phone.href}">${esc(site.phone.display)}</a></dd>
    </div>
    <div>
      <dt class="eyebrow">${t(ui.email, lang)}</dt>
      <dd class="mt-1"><a class="link inline-flex min-h-11 items-center [overflow-wrap:anywhere]" href="mailto:${esc(site.email)}">${esc(site.email)}</a></dd>
    </div>
  </dl>
</section>`,
      }),
    }
  },
}
