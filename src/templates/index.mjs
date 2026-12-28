// The Templates: complete candidate designs for the site, built from the same
// content so the owner can compare them and pick one (see CONTEXT.md).
//
// A Template is a folder here with an index.mjs whose default export is:
//
//   id           folder name, also used in file names
//   name         what the Template Preview calls it
//   summary      one sentence on its character, for the Template Preview
//   stylesheet   path of its Tailwind entry file, from the repo root
//   themeColor   colour of the browser's interface around the page
//   icon         its browser-tab icon as one square SVG: see lib/icons.mjs
//   fonts        the font faces it sets text in: see lib/fonts.mjs
//   pages        { home, services, … }: (context) => { body, preload?, bodyClass? }
//   stub         (context) => { body } for a page of PAGES the Template does not design yet
//   ogCard       (context) => { body, bodyClass? }: the 1200 × 630 sharing picture of a page,
//                as a page of its own that scripts/og-images.mjs photographs
//
// `context` is what build.mjs hands every page:
//
//   config       see resolveConfig() in lib/seo.mjs
//   lang         'en' or 'sl'
//   key          the page's key in PAGES
//   base         where the Template is mounted: '/1' during the Template Preview, later ''
//   href         (pageKey, hash = '') => path of a page of this Template, e.g. href('services', '#rigging')
//   languages    [{ lang, name, current, href }] for the language switcher; href is null for a language not built yet

/** In the order the Template Preview numbers them: /1/, /2/, /3/. */
export const TEMPLATE_IDS = ['kontor', 'datum', 'truss']

/**
 * The Templates and where each is mounted: [{ template, base, number }].
 * `only` limits the list to some ids (the TEMPLATES environment variable of
 * build.mjs); a Template keeps its number either way.
 */
export async function loadTemplates(only = TEMPLATE_IDS) {
  const unknown = only.filter((id) => !TEMPLATE_IDS.includes(id))
  if (unknown.length) throw new Error(`templates: no Template "${unknown.join('", "')}"`)
  const mounts = []
  for (const [i, id] of TEMPLATE_IDS.entries()) {
    if (!only.includes(id)) continue
    const { default: template } = await import(`./${id}/index.mjs`)
    if (template.id !== id) throw new Error(`templates: ${id}/index.mjs exports the id "${template.id}"`)
    mounts.push({ template, base: `/${i + 1}`, number: i + 1 })
  }
  return mounts
}
