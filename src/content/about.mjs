// About page: the old site's text in both languages, carried over with its
// typos fixed and "founded five years ago" replaced by the year, which does
// not go out of date. The page itself is built in the next phase.
import { L } from '../lib/html.mjs'

export const about = {
  meta: {
    title: L('Our Story', 'Naša zgodba'),
    description: L(
      'Ropecess offers a range of specialized solutions such as photovoltaic installation, rock cleaning, venue rigging, and rope access in confined spaces.',
      'Ropecess ponuja specializirane rešitve, kot so montaža fotovoltaike, čiščenje skal, odrska tehnika in vrvni dostop v utesnjenih prostorih.',
    ),
  },
  hero: { title: L('Our Story', 'Naša zgodba') },
  paragraphs: [
    L(
      'At Ropecess, we specialize in providing high-quality rope work and height steel construction services, along with a range of other specialized services such as photovoltaic installation, rock cleaning, venue rigging, and rope access in confined spaces. With a deep-rooted passion for climbing and highline adventures, we have turned our love for vertical pursuits into a thriving business.',
      'V podjetju Ropecess smo specializirani za visokokakovostna vrvna dela in montažo jeklenih konstrukcij na višini, skupaj z vrsto drugih specializiranih storitev, kot so montaža fotovoltaike, čiščenje skal, odrska tehnika in vrvni dostop v utesnjenih prostorih. Z globoko zakoreninjeno strastjo do plezanja in highlina smo svojo ljubezen do vertikalnih podvigov spremenili v uspešen posel.',
    ),
    L(
      'Founded in 2020, we have quickly become a trusted name in our industry. Our team boasts extensive experience and holds an IRATA certificate, ensuring that we meet the highest safety and operational standards.',
      'Ustanovljeni leta 2020 smo hitro postali zaupanja vredno ime v naši panogi. Naša ekipa se ponaša z obsežnimi izkušnjami in ima certifikat IRATA, kar zagotavlja, da izpolnjujemo najvišje varnostne in operativne standarde.',
    ),
    L(
      'What sets us apart is not just our technical proficiency: it’s our commitment to delivering exceptional results with a personal touch. We prioritize your needs and work closely with you to understand your requirements, ensuring that our solutions are tailor-made to meet your specific project goals.',
      'Kar nas ločuje od drugih, ni le naša tehnična usposobljenost – to je naša zavezanost k doseganju izjemnih rezultatov z osebnim pristopom. Prednost dajemo vašim potrebam in tesno sodelujemo z vami, da razumemo vaše zahteve ter zagotovimo, da so naše rešitve prilagojene vašim specifičnim projektnim ciljem.',
    ),
    L(
      'Whether it’s constructing steel structures at great heights or harnessing renewable energy through photovoltaic installations, Ropecess is dedicated to delivering excellence in every project we undertake. Safety remains at the forefront of everything we do, and we strictly adhere to industry regulations to provide a secure working environment for our team and clients alike.',
      'Bodisi gre za gradnjo jeklenih konstrukcij na velikih višinah ali za izkoriščanje obnovljive energije s fotovoltaičnimi napravami, je Ropecess predan odličnosti pri vsakem projektu, ki se ga lotimo. Varnost ostaja v ospredju vsega, kar počnemo, in dosledno spoštujemo industrijske predpise za zagotavljanje varnega delovnega okolja za našo ekipo in stranke.',
    ),
  ],
}
