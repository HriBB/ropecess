// The stand-in for a page the Template Preview does not show yet (Height
// Cleaning, About, Space Net, Contact): its name, a line on why it is empty,
// and the ways on from here.
import { PAGES, stub } from '../../content/site.mjs'
import { shell } from './layout.mjs'
import { contactLinks, t } from './parts.mjs'

export function stubPage(context) {
  const { lang, key, href } = context
  const text = t(lang)
  return {
    body: shell(
      context,
      `<section class="wrap py-16 lg:py-32" aria-labelledby="stub-title">
  <p class="eyebrow">${text(stub.eyebrow)}</p>
  <h1 id="stub-title" class="display-1 mt-5">${text(PAGES[key].label)}</h1>
  <p class="lead mt-6 max-w-[38rem] lg:mt-7">${text(stub.text)}</p>
  <p class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-9">
    <a class="btn btn-primary" href="${href('home')}">${text(stub.home)}</a>
    <a class="link inline-flex min-h-11 items-center" href="${href('services')}">${text(stub.services)}</a>
  </p>
  <address class="mt-12 flex flex-wrap gap-x-10 gap-y-1 border-t border-line pt-6 not-italic lg:mt-20 lg:pt-8">
    ${contactLinks('flex min-h-11 items-center gap-3 font-medium underline-offset-4 hover:underline')}
  </address>
</section>`,
    ),
  }
}
