// What the site tells machines: the tags in <head>, the structured data
// (JSON-LD), /llms.txt for AI assistants, robots.txt, sitemap.xml and the
// Netlify _headers and _redirects files. All of it is generated from the
// content files and only repeats what the pages themselves say: to add a
// fact, put it in content/site.mjs and on a page first.
import { createHash } from 'node:crypto'

import { home } from '../content/home.mjs'
import { capabilitiesOf, services, servicesPage } from '../content/services.mjs'
import { PAGES, site, ui } from '../content/site.mjs'
import { DEFAULT_LANG, LANGS, LOCALES, attrs, esc, pick } from './html.mjs'

const on = (value) => ['true', '1'].includes(String(value ?? '').trim().toLowerCase())

/**
 * What the build is for, read from the environment (see netlify.toml).
 *   siteUrl     the origin every absolute URL is built on
 *   indexable   false sends "X-Robots-Tag: noindex" with every response
 *   analytics   true adds the Plausible script (production only: a preview must not count as visits)
 *   drawer      true lets Netlify's review toolbar load on deploy previews
 */
export function resolveConfig(env = process.env) {
  const onNetlify = on(env.NETLIFY)
  const production = env.CONTEXT === 'production'
  const origin = env.SITE_URL?.trim() || (onNetlify && (production ? env.URL : env.DEPLOY_PRIME_URL)) || site.url
  return {
    siteUrl: new URL(origin).origin,
    indexable: on(env.PUBLIC_INDEXABLE),
    analytics: on(env.PUBLIC_ANALYTICS),
    drawer: onNetlify && !production,
  }
}

/** Absolute URL of a site path such as `/services/`. */
export const absolute = (config, path) => new URL(path, `${config.siteUrl}/`).href

// ---------------------------------------------------------------------------
// <head>
// ---------------------------------------------------------------------------

/**
 * The search and sharing tags of one page.
 *   page.url          absolute URL of this page
 *   page.alternates   [{ lang, url }] for every language the page exists in, itself included
 *   page.image        { url, width, height, alt } of the sharing picture, url absolute
 *   page.noindex      true for pages that must never be indexed, whatever the build is for
 */
export function metaTags({ lang, title, description, page }) {
  if (page.noindex) return ['<meta name="robots" content="noindex">']
  const tag = (name, map) => `<${name}${attrs(map)}>`
  const fallback = page.alternates.find((a) => a.lang === DEFAULT_LANG) ?? page.alternates[0]
  const tags = [
    tag('link', { rel: 'canonical', href: page.url }),
    ...page.alternates.map((a) => tag('link', { rel: 'alternate', hreflang: a.lang, href: a.url })),
    tag('link', { rel: 'alternate', hreflang: 'x-default', href: fallback.url }),
    tag('meta', { property: 'og:type', content: 'website' }),
    tag('meta', { property: 'og:site_name', content: site.name }),
    tag('meta', { property: 'og:title', content: title }),
    tag('meta', { property: 'og:description', content: description }),
    tag('meta', { property: 'og:url', content: page.url }),
    tag('meta', { property: 'og:locale', content: LOCALES[lang] }),
    ...page.alternates
      .filter((a) => a.lang !== lang)
      .map((a) => tag('meta', { property: 'og:locale:alternate', content: LOCALES[a.lang] })),
  ]
  if (page.image) {
    tags.push(
      tag('meta', { property: 'og:image', content: page.image.url }),
      tag('meta', { property: 'og:image:type', content: 'image/jpeg' }),
      tag('meta', { property: 'og:image:width', content: page.image.width }),
      tag('meta', { property: 'og:image:height', content: page.image.height }),
      tag('meta', { property: 'og:image:alt', content: page.image.alt }),
      tag('meta', { name: 'twitter:card', content: 'summary_large_image' }),
      tag('meta', { name: 'twitter:title', content: title }),
      tag('meta', { name: 'twitter:description', content: description }),
      tag('meta', { name: 'twitter:image', content: page.image.url }),
      tag('meta', { name: 'twitter:image:alt', content: page.image.alt }),
    )
  }
  return tags
}

// ---------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------

/** One id for the company on every page and in both languages, so it is read as the same entity. */
const organizationId = (config) => absolute(config, '/#organization')
const websiteId = (config) => absolute(config, '/#website')

const areaServed = (lang) => [
  ...site.markets.map((m) => ({ '@type': 'Country', name: pick(m.name, lang), identifier: m.code })),
  { '@type': 'Place', name: lang === 'sl' ? 'Evropska unija' : 'European Union' },
]

/**
 * The company. schema.org has no type for a specialist work-at-height
 * contractor; HomeAndConstructionBusiness ("a construction business") is the
 * nearest that is true, where GeneralContractor would not be.
 *   urls.services   absolute URL of the Services page, where each Service has an anchor
 *   urls.own        { serviceId: absolute URL } for Services with a page of their own
 */
function organization(config, lang, { urls, image, detailed }) {
  const serviceUrl = (s) => urls.own?.[s.id] ?? (urls.services ? `${urls.services}#${s.id}` : undefined)
  const serviceNode = (s) => ({
    '@type': 'Service',
    ...(urls.services && { '@id': `${urls.services}#${s.id}` }),
    name: pick(s.title, lang),
    serviceType: pick(s.title, lang),
    description: pick(s.summary, lang),
    ...(serviceUrl(s) && { url: serviceUrl(s) }),
    provider: { '@id': organizationId(config) },
    areaServed: areaServed(lang),
    ...(detailed &&
      capabilitiesOf(s.id).length && {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${pick(s.title, lang)}: ${pick(servicesPage.capabilities.title, lang).toLowerCase()}`,
          itemListElement: capabilitiesOf(s.id).map((c) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: pick(c.title, lang), description: pick(c.text, lang) },
          })),
        },
      }),
  })
  return {
    '@type': ['Organization', 'HomeAndConstructionBusiness'],
    '@id': organizationId(config),
    name: site.name,
    legalName: site.legalName,
    url: absolute(config, '/'),
    description: pick(home.meta.description, lang),
    ...(image && { image: image.url }),
    foundingDate: site.founded,
    founder: { '@type': 'Person', name: site.founder },
    vatID: site.vatId,
    identifier: { '@type': 'PropertyValue', propertyID: 'Matična številka', value: site.registrationNo },
    telephone: site.phone.e164,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.countryCode,
    },
    areaServed: areaServed(lang),
    knowsLanguage: ['en', 'sl'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: site.phone.e164,
      email: site.email,
      availableLanguage: ['en', 'sl'],
    },
    // The technicians hold the certificate; the company employs them.
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'IRATA rope access technician certification',
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: 'Industrial Rope Access Trade Association (IRATA)' },
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: pick(PAGES.services.label, lang),
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: serviceNode(s) })),
    },
  }
}

/**
 * The JSON-LD graph of one page.
 *   page.url, page.title, page.description, page.image as in metaTags()
 *   page.breadcrumb   [{ name, url }] from the homepage down to this page; leave out on the homepage
 *   page.detailed     true on the Services page: adds the Specialist Capabilities
 *   urls              see organization()
 */
export function structuredData(config, lang, { page, urls }) {
  const webpageId = `${page.url}#webpage`
  const breadcrumbId = `${page.url}#breadcrumb`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(config, lang, { urls, image: page.image, detailed: page.detailed }),
      {
        '@type': 'WebSite',
        '@id': websiteId(config),
        url: absolute(config, '/'),
        name: site.name,
        inLanguage: page.alternates.map((a) => a.lang),
        publisher: { '@id': organizationId(config) },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: lang,
        isPartOf: { '@id': websiteId(config) },
        about: { '@id': organizationId(config) },
        ...(page.image && {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: page.image.url,
            width: page.image.width,
            height: page.image.height,
          },
        }),
        ...(page.breadcrumb && { breadcrumb: { '@id': breadcrumbId } }),
      },
      ...(page.breadcrumb
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': breadcrumbId,
              itemListElement: page.breadcrumb.map((crumb, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: crumb.name,
                item: crumb.url,
              })),
            },
          ]
        : []),
    ],
  }
}

/** A JSON-LD <script>. "<" is escaped so no text in the data can close the tag. */
export const jsonLdTag = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

// ---------------------------------------------------------------------------
// /llms.txt, robots.txt, sitemap.xml
// ---------------------------------------------------------------------------

/**
 * /llms.txt: the company as short Markdown for AI assistants, in the format of
 * https://llmstxt.org. In English, the site's default language.
 *   pages   [{ key, lang, url }] of the pages that exist, keys from PAGES
 */
export function llmsTxt({ pages: every }) {
  const en = (value) => pick(value, 'en')
  const pages = every.filter((p) => p.lang === DEFAULT_LANG)
  /** The homepage in each other language, for the end of the list of pages. */
  const translations = every.filter((p) => p.key === 'home' && p.lang !== DEFAULT_LANG)
  const url = (key) => pages.find((p) => p.key === key)?.url
  const { street, postalCode, city, country } = site.address
  const markets = site.markets.map((m) => en(m.name))
  const linked = (label, href) => (href ? `[${label}](${href})` : label)
  const serviceLine = (s) => {
    const href = url(s.page) ?? (url('services') ? `${url('services')}#${s.id}` : undefined)
    return `- ${linked(en(s.title), href)}: ${en(s.summary)}`
  }
  const capabilityLine = (s) =>
    capabilitiesOf(s.id).map((c) => `- ${en(c.title)} (part of ${en(s.title)}): ${en(c.text)}`)
  return `# ${site.name}

> ${site.name} is a rope access and work-at-height contractor based in Slovenia. Its IRATA-certified technicians carry out industrial rope access, photovoltaic module installation, rigging, stage building and professional height cleaning in ${markets.slice(1).join(', ')}, ${markets[0]} and across the EU. Founded in ${site.foundedYear} by ${site.founder}.

## Company

- Legal name: ${site.legalName}
- Founder and owner: ${site.founder}
- Founded: 14 January ${site.foundedYear}
- Registered address: ${street}, ${postalCode} ${city}, ${en(country)}
- EU VAT ID: ${site.vatId}
- Registration number: ${site.registrationNo}
- Certification: IRATA-certified rope access technicians
- Operating markets: ${markets.join(', ')}, and across the EU
- Track record: stage building on large stages for StageCo Nederland and Belgium
- Languages: English, Slovenian

## Services

${services.map(serviceLine).join('\n')}

## Specialist capabilities

${services.flatMap(capabilityLine).join('\n')}

## How ${site.name} works

${home.howWeWork.steps.map((step, i) => `${i + 1}. ${en(step.title)}: ${en(step.text)}`).join('\n')}

## Contact

- Phone: ${site.phone.display}
- Email: ${site.email}
${url('contact') ? `- Request a quote: ${url('contact')}\n` : ''}
## Pages

${[
  ...pages.map((p) => `- [${en(PAGES[p.key].label)}](${p.url})`),
  ...translations.map((p) => `- [${ui.languageNames[p.lang]}](${p.url}): the same pages in ${p.lang === 'sl' ? 'Slovenian' : p.lang}`),
].join('\n')}
`
}

/** Crawlers may read everything; a build that is not to be indexed says so in a header, not here. */
export function robotsTxt(config) {
  const lines = ['User-agent: *', 'Allow: /']
  if (config.indexable) lines.push('', `Sitemap: ${absolute(config, '/sitemap.xml')}`)
  return `${lines.join('\n')}\n`
}

/** entries: [{ url, alternates: [{ lang, url }] }], one per page and language. */
export function sitemapXml(entries) {
  const entry = ({ url, alternates }) => {
    const fallback = alternates.find((a) => a.lang === DEFAULT_LANG) ?? alternates[0]
    return [
      '  <url>',
      `    <loc>${esc(url)}</loc>`,
      ...alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${esc(a.url)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(fallback.url)}"/>`,
      '  </url>',
    ].join('\n')
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(entry).join('\n')}
</urlset>
`
}

// ---------------------------------------------------------------------------
// Netlify _redirects and _headers
// ---------------------------------------------------------------------------

/**
 * The Netlify `_redirects` file. Netlify answers an address that does not
 * exist with /404.html; these rules give addresses under another language's
 * folder that language's page instead: /sl/… gets /sl/404.html.
 */
export function redirectsFile() {
  const rules = LANGS.filter((lang) => lang !== DEFAULT_LANG).map((lang) => `/${lang}/*  /${lang}/404.html  404`)
  return `${rules.join('\n')}\n`
}

const sha256 = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`

/** CSP hash sources for every inline <style> and every inline script the browser runs. */
function inlineHashes(html) {
  const styles = new Set()
  const scripts = new Set()
  for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) styles.add(sha256(body))
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    // A script with a src has no inline body to run; a JSON block is data, not a script.
    if (/\bsrc\s*=/i.test(attributes) || /\btype\s*=\s*["']?application\/(ld\+)?json/i.test(attributes)) continue
    scripts.add(sha256(body))
  }
  return { styles: [...styles], scripts: [...scripts] }
}

/**
 * Nothing loads unless it is listed. Inline styles are allowed by hash, not
 * by 'unsafe-inline', so the pages must not use style="" attributes.
 */
function contentSecurityPolicy(config, pages) {
  const { styles, scripts } = inlineHashes(pages.join('\n'))
  const analytics = config.analytics ? [new URL(site.analytics.src).origin] : []
  return [
    "default-src 'none'",
    ["script-src 'self'", ...analytics, ...scripts].join(' '),
    ['style-src', ...(styles.length ? styles : ["'none'"])].join(' '),
    // data: is for the photos' placeholders, which sit in the stylesheet (see images.mjs).
    "img-src 'self' data:",
    "font-src 'self'",
    ["connect-src 'self'", ...analytics].join(' '),
    "manifest-src 'self'",
    // Netlify's review toolbar on deploy previews is a frame from its app, set up by a
    // script that styles its own container; production allows neither.
    ...(config.drawer ? ['frame-src https://app.netlify.com', "style-src-attr 'unsafe-inline'"] : []),
    "form-action 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
  ].join('; ')
}

/**
 * The Netlify `_headers` file for the rendered `pages` (their inline styles
 * and scripts are hashed into the policy). Files under /img, /fonts, /icons
 * and /js carry a hash in their name, so browsers may keep them for a year.
 */
export function headersFile(config, pages) {
  const immutable = [['Cache-Control', 'public, max-age=31536000, immutable']]
  const rules = [
    {
      path: '/*',
      headers: [
        ['Content-Security-Policy', contentSecurityPolicy(config, pages)],
        ['Strict-Transport-Security', 'max-age=31536000'],
        ['X-Content-Type-Options', 'nosniff'],
        ['X-Frame-Options', 'DENY'],
        ['Referrer-Policy', 'strict-origin-when-cross-origin'],
        ['Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'],
        ['Cross-Origin-Opener-Policy', 'same-origin'],
        ...(config.indexable ? [] : [['X-Robots-Tag', 'noindex']]),
      ],
    },
    { path: '/img/*', headers: immutable },
    { path: '/fonts/*', headers: immutable },
    { path: '/icons/*', headers: immutable },
    { path: '/js/*', headers: immutable },
  ]
  return `${rules.map((rule) => [rule.path, ...rule.headers.map(([name, value]) => `  ${name}: ${value}`)].join('\n')).join('\n\n')}\n`
}
