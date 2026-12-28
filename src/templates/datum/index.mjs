// Template 2, "Datum": precise and technical. A ruled sheet, spec tables,
// near-black ink and hi-vis yellow as a highlight behind black text.
//
//   layout.mjs     skip link, header with its metadata bar, menu for narrow screens, quote band, footer
//   home.mjs       the homepage
//   services.mjs   the Services page
//   stub.mjs       the stand-in for pages not designed yet
//   og.mjs         the sharing pictures
//   parts.mjs      labels, buttons, numbered figures, spec tables
//   text.mjs       the labels and figure captions only this Template sets
//   styles.css     colours, the type scale and everything utilities cannot say
import { homePage } from './home.mjs'
import { ogCard } from './og.mjs'
import { servicesPageBody } from './services.mjs'
import { stubPage } from './stub.mjs'

/** The tab icon: the wordmark's first letter (Barlow, drawn as an outline) on its yellow square. */
const icon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1.5" y="1.5" width="45" height="45" fill="#e2f03a" stroke="#0f1214" stroke-width="3"/><path fill="#0f1214" d="M29.3 37Q28.93 37 28.78 36.67L23.87 25.97Q23.8 25.82 23.65 25.82L19.19 25.82Q19.01 25.82 19.01 26.01L19.01 36.55Q19.01 36.74 18.88 36.87Q18.75 37 18.56 37L15.15 37Q14.96 37 14.83 36.87Q14.7 36.74 14.7 36.55L14.7 11.45Q14.7 11.26 14.83 11.13Q14.96 11 15.15 11L25.36 11Q27.63 11 29.37 11.95Q31.12 12.89 32.08 14.62Q33.05 16.35 33.05 18.58Q33.05 21.14 31.73 22.94Q30.41 24.74 28.07 25.45Q28 25.45 27.96 25.52Q27.92 25.6 27.96 25.67L33.2 36.48Q33.27 36.63 33.27 36.7Q33.27 37 32.86 37L29.3 37ZM19.19 14.71Q19.01 14.71 19.01 14.9L19.01 22.29Q19.01 22.48 19.19 22.48L24.77 22.48Q26.55 22.48 27.64 21.42Q28.74 20.36 28.74 18.61Q28.74 16.87 27.64 15.79Q26.55 14.71 24.77 14.71L19.19 14.71Z"/></svg>'

export default {
  id: 'datum',
  name: 'Datum',
  summary: 'Precise and technical: a ruled sheet, spec tables and hi-vis yellow.',
  stylesheet: 'src/templates/datum/styles.css',
  themeColor: '#f1f2f0',
  icon,
  fonts: [
    // Text.
    { family: 'Barlow', file: 'barlow-400.ttf', weight: 400, fallback: 'sans', hinting: false, preload: true },
    // Values in tables and names in lists.
    { family: 'Barlow', file: 'barlow-500.ttf', weight: 500, fallback: 'sans', hinting: false },
    // Headlines. The fallback is tuned on the homepage headline, so it breaks into the same lines.
    {
      family: 'Barlow',
      file: 'barlow-600.ttf',
      weight: 600,
      fallback: 'sans',
      adjust: 0.995,
      hinting: false,
      preload: true,
    },
    // Labels, numbers and figure captions.
    {
      family: 'Geist Mono',
      file: 'geist-mono.ttf',
      axes: { wght: [400, 500] },
      fallback: 'mono',
      hinting: false,
      preload: true,
    },
  ],
  pages: { home: homePage, services: servicesPageBody },
  stub: stubPage,
  ogCard,
}
