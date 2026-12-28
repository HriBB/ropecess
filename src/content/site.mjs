// The company's verified facts and the site's pages. Every page, the footer,
// the structured data and /llms.txt read them from here, so a fact is written
// once. Nothing in this file is estimated: add a fact only when the owner has
// confirmed it.
import { L } from '../lib/html.mjs'

export const site = {
  name: 'Ropecess',
  legalName: 'Ropecess Tilen Pogačnik s.p.',
  founder: 'Tilen Pogačnik',
  /** 14. 1. 2020 */
  founded: '2020-01-14',
  foundedYear: 2020,
  /** The address every canonical URL, sitemap entry and structured-data id is built on in production. */
  url: 'https://ropecess.eu',
  address: {
    street: 'Podreča 2B',
    postalCode: '4211',
    city: 'Mavčiče',
    country: L('Slovenia', 'Slovenija'),
    countryCode: 'SI',
  },
  vatId: 'SI39382214',
  registrationNo: '8582815000',
  phone: { display: '+386 40 231 311', href: 'tel:+38640231311', e164: '+38640231311' },
  email: 'tilen.pogacnik@ropecess.eu',
  /** Where the company works, most specific first; the last entry covers the rest of the EU. */
  markets: [
    { code: 'SI', name: L('Slovenia', 'Slovenija') },
    { code: 'DE', name: L('Germany', 'Nemčija') },
    { code: 'NL', name: L('the Netherlands', 'Nizozemska') },
    { code: 'BE', name: L('Belgium', 'Belgija') },
  ],
  analytics: { src: 'https://analytics.climb.si/js/script.js', domain: 'ropecess.eu' },
}

/**
 * The six pages. Their paths are the old site's URLs, kept one to one;
 * Slovenian pages repeat them under /sl (see localPath in lib/html.mjs).
 */
export const PAGES = {
  home: { path: '/', label: L('Home', 'Domov') },
  services: { path: '/services/', label: L('Services', 'Storitve') },
  heightCleaning: { path: '/professional-height-cleaning/', label: L('Height Cleaning', 'Čiščenje na višini') },
  about: { path: '/about/', label: L('About', 'O nas') },
  spacenet: { path: '/spacenet/', label: L('Space Net', 'Space Net') },
  contact: { path: '/contact/', label: L('Contact', 'Kontakt') },
}

/** Top navigation, in order. Space Net sits quietly before Contact; the brand mark links home. */
export const NAV = ['services', 'heightCleaning', 'about', 'spacenet', 'contact']

/** Short interface texts every template needs. */
export const ui = {
  skip: L('Skip to content', 'Preskoči na vsebino'),
  mainNav: L('Main navigation', 'Glavna navigacija'),
  footerNav: L('Footer navigation', 'Navigacija v nogi'),
  menu: L('Menu', 'Meni'),
  openMenu: L('Open menu', 'Odpri meni'),
  closeMenu: L('Close menu', 'Zapri meni'),
  language: L('Language', 'Jezik'),
  languageNames: { en: 'English', sl: 'Slovenščina' },
  /** Said of a language whose pages are not built yet. */
  languagePending: L('Slovenian version in preparation', 'Slovenska različica je v pripravi'),
  home: L('Ropecess home', 'Ropecess, domov'),
  phone: L('Phone', 'Telefon'),
  email: L('Email', 'E-pošta'),
  address: L('Address', 'Naslov'),
  vatId: L('VAT ID', 'ID za DDV'),
  registrationNo: L('Registration no.', 'Matična št.'),
  requestQuote: L('Request a quote', 'Pošljite povpraševanje'),
  allServices: L('All services', 'Vse storitve'),
  /** Footer column headings. */
  footerPages: L('Pages', 'Strani'),
  footerContact: L('Contact', 'Kontakt'),
  footerCompany: L('Company', 'Podjetje'),
}

/**
 * The stand-in for a page the Template Preview does not show yet. The page's
 * own name is its heading; this is the text under it.
 */
export const stub = {
  eyebrow: L('In preparation'),
  text: L(
    'This page is built once a design is chosen. The template preview shows the homepage and the Services page.',
  ),
  home: L('Back to the homepage'),
  services: L('View services'),
}
