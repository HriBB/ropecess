// Template 3, "Truss": bold and photographic. Graphite, steel greys, poster
// headlines in condensed capitals and signal orange.
//
//   layout.mjs     skip link, header, menu for narrow screens, quote band, footer
//   home.mjs       the homepage
//   services.mjs   the Services page
//   stub.mjs       the stand-in for pages not designed yet
//   og.mjs         the sharing pictures
//   parts.mjs      photos by key, icons, the wordmark, headlines set in lines
//   text.mjs       the few words only this Template sets
//   styles.css     colours, the type scale and everything utilities cannot say
import { homePage } from './home.mjs'
import { ogCard } from './og.mjs'
import { servicesPageBody } from './services.mjs'
import { stubPage } from './stub.mjs'

/** The tab icon: the wordmark's first letter (Archivo Condensed, drawn as an outline) behind its orange bar. */
const icon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#101214"/><rect x="9" y="10" width="5" height="28" fill="#ff6a1a"/><path fill="#f3f4f2" d="M19.5 38L19.5 10L28.87 10Q31.93 10 33.66 11.1Q35.4 12.2 36.09 14.1Q36.78 15.99 36.78 18.31Q36.78 20.76 36.19 22.76Q35.6 24.75 34.13 25.98L37.72 38L31.28 38L28.63 28.06L25.7 28.06L25.7 38ZM25.7 23L27.98 23Q29.44 23 30.02 21.84Q30.59 20.68 30.59 18.93Q30.59 17.7 30.34 16.87Q30.1 16.03 29.53 15.6Q28.96 15.18 27.9 15.18L25.7 15.18Z"/></svg>'

export default {
  id: 'truss',
  name: 'Truss',
  summary: 'Bold and photographic: graphite, poster headlines and signal orange.',
  stylesheet: 'src/templates/truss/styles.css',
  themeColor: '#101214',
  icon,
  fonts: [
    // Headlines: one width and one weight, only ever large, so no hinting.
    // The fallback is measured on lower case; in capitals it runs 1.3% wide.
    // `adjust` sets it a little narrower than the web font instead, so a
    // headline line that fits in Archivo always fits in the fallback too.
    {
      family: 'Archivo Condensed',
      file: 'archivo.ttf',
      axes: { wdth: 62, wght: 800 },
      fallback: 'sans',
      adjust: 0.97,
      hinting: false,
      preload: true,
    },
    // Text and interface.
    { family: 'Archivo', file: 'archivo.ttf', axes: { wdth: 100, wght: [400, 700] }, fallback: 'sans', preload: true },
  ],
  pages: { home: homePage, services: servicesPageBody },
  stub: stubPage,
  ogCard,
}
