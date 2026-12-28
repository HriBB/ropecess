// The Template Preview: the page at / that lists the Templates, and the page
// served for an address that does not exist. Neither belongs to a Template,
// and both go away when the owner has picked one (see CONTEXT.md).
import { site } from '../content/site.mjs'
import { esc } from '../lib/html.mjs'

export const stylesheet = 'src/preview/styles.css'

/** mounts: [{ template, base }], see build.mjs. */
export function launcherPage({ mounts }) {
  const list = mounts.length
    ? `<ol class="mt-10 grid gap-4">${mounts
        .map(
          ({ template, base }, i) => `<li class="rounded-lg border border-neutral-300 bg-white p-6">
        <p class="text-sm text-neutral-600">Template ${i + 1}</p>
        <h2 class="mt-1 text-xl font-semibold">${esc(template.name)}</h2>
        <p class="mt-2 text-neutral-700">${esc(template.summary)}</p>
        <p class="mt-4 flex gap-5 font-medium"><a class="underline underline-offset-4" href="${base}/">Homepage</a><a class="underline underline-offset-4" href="${base}/services/">Services</a></p>
      </li>`,
        )
        .join('')}</ol>`
    : '<p class="mt-10 rounded-lg border border-neutral-300 bg-white p-6 text-neutral-700">The templates are being designed. They will appear here.</p>'
  return {
    title: `${site.name}: template preview`,
    description: `Candidate designs for the new ${site.name} website.`,
    body: `<main class="mx-auto max-w-3xl px-6 py-16">
  <p class="text-sm font-medium tracking-wide text-neutral-600 uppercase">${site.name} · new website</p>
  <h1 class="mt-3 text-3xl font-semibold tracking-tight">Template preview</h1>
  ${list}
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
