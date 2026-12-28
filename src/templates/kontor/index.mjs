// Template 1, "Kontor": restrained and corporate. Warm paper, serif headlines,
// charcoal ink and rope red as the only colour.
//
//   layout.mjs     header, menu for small screens, footer
//   home.mjs       the homepage
//   services.mjs   the Services page
//   stub.mjs       the stand-in for pages not designed yet
//   og.mjs         the sharing pictures
//   parts.mjs      pictures by key, icons, the quote band
//   text.mjs       the few words only this layout needs
//   styles.css     colours, type scale and the pieces utilities cannot say
import { homePage } from './home.mjs'
import { ogCard } from './og.mjs'
import { servicesPageBody } from './services.mjs'
import { stubPage } from './stub.mjs'

/** The tab icon: the wordmark's first letter (Source Serif 4, drawn as an outline) behind its length of red rope. */
const icon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#f6f3ec"/><rect x="9" y="11" width="3" height="26" fill="#b3261a"/><path fill="#1d1c1a" d="M16.5 36.65L16.5 35.92L20.52 35.42L22.49 35.42L26.43 35.92L26.43 36.65ZM19.32 36.65Q19.4 35.11 19.44 33.06Q19.47 31.01 19.49 28.79Q19.51 26.57 19.51 24.56L19.51 22.86Q19.51 20.89 19.49 18.73Q19.47 16.56 19.44 14.55Q19.4 12.55 19.32 11L23.61 11Q23.53 12.51 23.49 14.52Q23.45 16.52 23.45 18.71Q23.45 20.89 23.45 22.86L23.45 24.56Q23.45 26.57 23.45 28.79Q23.45 31.01 23.49 33.06Q23.53 35.11 23.61 36.65ZM35.82 37Q33.85 37 32.84 36.32Q31.84 35.65 31.26 34.06L29.06 28.54Q28.51 27.15 27.95 26.3Q27.39 25.45 26.6 25.06Q25.81 24.68 24.5 24.68L21.21 24.68L21.21 23.75L25.62 23.75Q27.51 23.75 28.71 22.9Q29.91 22.05 30.43 20.68Q30.95 19.31 30.95 17.64Q30.95 14.94 29.73 13.45Q28.51 11.97 25.93 11.97L21.21 11.97L21.21 11L26.12 11Q30.41 11 32.67 12.68Q34.93 14.36 34.93 17.49Q34.93 19.27 33.87 20.83Q32.8 22.4 30.62 23.4Q28.44 24.41 25.12 24.41L25.12 24.14Q27.01 24.17 28.36 24.48Q29.71 24.79 30.66 25.35Q31.61 25.91 32.28 26.84Q32.96 27.77 33.54 29.12L36.55 36.07L34.93 35.45L38.91 35.92L38.91 36.65Q38.44 36.77 37.96 36.85Q37.48 36.92 36.96 36.96Q36.43 37 35.82 37ZM16.5 11.73L16.5 11L22.41 11L22.41 12.24L20.52 12.24Z"/></svg>'

export default {
  id: 'kontor',
  name: 'Kontor',
  summary: 'Restrained and corporate: warm paper, serif headlines and one red.',
  stylesheet: 'src/templates/kontor/styles.css',
  themeColor: '#f6f3ec',
  icon,
  fonts: [
    // Headlines only, so one weight at the optical size of a headline, and no hinting.
    {
      family: 'Source Serif 4',
      file: 'source-serif-4.ttf',
      axes: { opsz: 48, wght: 560 },
      weight: 600,
      fallback: 'serif',
      hinting: false,
      preload: true,
    },
    {
      family: 'Instrument Sans',
      file: 'instrument-sans.ttf',
      axes: { wdth: 100, wght: [400, 600] },
      fallback: 'sans',
      preload: true,
    },
  ],
  pages: { home: homePage, services: servicesPageBody },
  stub: stubPage,
  ogCard,
}
