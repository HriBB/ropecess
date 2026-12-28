// The Template Preview: the page at / that lists the Templates, and the page
// served for an address that does not exist. Neither belongs to a Template,
// and both go away when the owner has picked one (see CONTEXT.md).
import { site } from '../content/site.mjs'
import { esc } from '../lib/html.mjs'

export const stylesheet = 'src/preview/styles.css'

/** The tab icon of the Template Preview's own pages: four tiles, as on the switcher's "all templates" button. */
export const icon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#14171a"/><g fill="#fff"><rect x="11" y="11" width="11" height="11" rx="2"/><rect x="26" y="11" width="11" height="11" rx="2"/><rect x="11" y="26" width="11" height="11" rx="2"/><rect x="26" y="26" width="11" height="11" rx="2"/></g></svg>'

/**
 *   mounts   [{ template, base, number }], see templates/index.mjs
 *   thumb    (template) => URL of a 1200 × 630 picture of its homepage, or undefined
 */
export function launcherPage({ mounts, thumb = () => undefined }) {
  const card = ({ template, base, number }) => {
    const picture = thumb(template)
    return `<li class="flex flex-col overflow-hidden rounded-xl border border-neutral-300 bg-white">
      ${
        picture
          ? `<a href="${base}/" tabindex="-1" aria-hidden="true" class="block border-b border-neutral-300"><img src="${picture}" width="1200" height="630" alt="" class="block h-auto w-full"></a>`
          : ''
      }
      <div class="flex grow flex-col p-6">
        <p class="text-sm font-medium tracking-wide text-neutral-600 uppercase">Template ${number}</p>
        <h2 class="mt-1 text-2xl font-semibold tracking-tight">${esc(template.name)}</h2>
        <p class="mt-2 grow text-neutral-700">${esc(template.summary)}</p>
        <p class="mt-6 flex flex-wrap gap-3">
          <a class="rounded-full bg-neutral-950 px-5 py-3 font-medium text-white hover:bg-neutral-800" href="${base}/">Homepage<span class="sr-only"> of Template ${number}</span></a>
          <a class="rounded-full border border-neutral-950 px-5 py-3 font-medium hover:bg-neutral-100" href="${base}/services/">Services<span class="sr-only"> page of Template ${number}</span></a>
        </p>
      </div>
    </li>`
  }
  const list = mounts.length
    ? `<ol class="mt-10 grid gap-6 lg:grid-cols-3">${mounts.map(card).join('')}</ol>`
    : '<p class="mt-10 rounded-xl border border-neutral-300 bg-white p-6 text-neutral-700">The templates are being designed. They will appear here.</p>'
  return {
    title: `${site.name}: template preview`,
    description: `Candidate designs for the new ${site.name} website.`,
    body: `<main class="mx-auto max-w-6xl px-6 py-14 lg:py-20">
  <p class="text-sm font-medium tracking-wide text-neutral-600 uppercase">${site.name} · new website</p>
  <h1 class="mt-3 text-4xl font-semibold tracking-tight">Template preview</h1>
  <p class="mt-4 max-w-2xl text-lg text-neutral-700">Three candidate designs with the same text and photos. Each shows the homepage and the Services page in English. The bar at the bottom of every page switches between them.</p>
  ${list}
  <p class="mt-10 max-w-2xl text-neutral-700">The other pages (Height Cleaning, About, Space Net, Contact), the Slovenian version and the contact forms follow once a design is chosen.</p>
</main>`,
  }
}

export function notFoundPage() {
  return {
    title: `Page not found · ${site.name}`,
    description: 'This page does not exist.',
    body: `<main class="mx-auto max-w-3xl px-6 py-16">
  <p class="text-sm font-medium tracking-wide text-neutral-600 uppercase">${site.name} · 404</p>
  <h1 class="mt-3 text-3xl font-semibold tracking-tight">This page does not exist</h1>
  <p class="mt-6"><a class="font-medium underline underline-offset-4" href="/">Back to the template preview</a></p>
</main>`,
  }
}
