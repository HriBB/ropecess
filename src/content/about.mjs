// About page: who Ropecess is, for a buyer deciding whether to work with it.
// The old site's "Our Story", tightened. What the owner says of the company
// stays: it grew out of climbing and highlining, it works closely with the
// client, safety comes first. What nobody can check is gone: "a trusted
// name", "extensive experience", "exceptional results", "excellence".
//
// The company's facts (name, founder, date, address, numbers, markets) are
// never typed here: the page and the texts below read them from site.mjs.
import { L } from '../lib/html.mjs'
import { site } from './site.mjs'

export const about = {
  meta: {
    title: L(
      `About — Rope Access & Work at Height Contractor since ${site.foundedYear} | Ropecess`,
      `O nas — izvajalec vrvnega dostopa in del na višini od leta ${site.foundedYear} | Ropecess`,
    ),
    description: L(
      `Ropecess is a rope access and work-at-height contractor from Slovenia, founded in ${site.foundedYear} by ${site.founder}. IRATA-certified technicians, on site across Germany, the Netherlands, Belgium and the EU.`,
      `Ropecess je slovenski izvajalec vrvnega dostopa in del na višini, ki ga je leta ${site.foundedYear} ustanovil ${site.founder}. Tehniki s certifikatom IRATA, na terenu v Sloveniji, Nemčiji, na Nizozemskem, v Belgiji in po EU.`,
    ),
  },

  hero: {
    eyebrow: L('About Ropecess', 'O podjetju Ropecess'),
    title: L(
      `Climbers first. Contractors since ${site.foundedYear}.`,
      `Najprej plezalci. Od leta ${site.foundedYear} izvajalci.`,
    ),
    /** Where the headline breaks: see lines() in pages/parts.mjs. */
    titleLines: {
      en: ['Climbers first.', 'Contractors', `since ${site.foundedYear}.`],
      sl: ['Najprej plezalci.', `Od leta ${site.foundedYear}`, 'izvajalci.'],
    },
    photo: 'steel-beam-pair',
  },

  /** The first paragraph, set large. It says what the homepage says of the company, no more. */
  standfirst: L(
    'Ropecess is a specialist contractor for rope access and work at height. We are based in Slovenia and work on site across Germany, the Netherlands, Belgium and the wider EU.',
    'Ropecess je specializiran izvajalec vrvnega dostopa in del na višini. Doma smo v Sloveniji, delamo pa tudi v Nemčiji, na Nizozemskem, v Belgiji in drugod po EU.',
  ),

  /** The story, a passage at a time, beside one tall photo. */
  story: {
    label: L('Our story', 'Naša zgodba'),
    photo: 'rock-face-road',
    passages: [
      {
        title: L('It started with climbing.', 'Začelo se je s plezanjem.'),
        text: L(
          `Ropecess grew out of a passion for climbing and highlining. In ${site.foundedYear} we turned that love of vertical ground into a company.`,
          `Ropecess je zrasel iz strasti do plezanja in highlina. Leta ${site.foundedYear} smo to ljubezen do vertikale spremenili v podjetje.`,
        ),
      },
      {
        title: L('Rope work and steel at height.', 'Vrvna dela in jeklo na višini.'),
        text: L(
          'We specialise in rope work and steel construction at height, together with photovoltaic installation, rock cleaning, venue rigging and rope access in confined spaces. Our rope access technicians are IRATA-certified.',
          'Specializirani smo za vrvna dela in montažo jeklenih konstrukcij na višini, poleg tega pa še za montažo fotovoltaike, čiščenje skal, odrsko tehniko in vrvni dostop v utesnjenih prostorih. Naši vrvni tehniki imajo certifikat IRATA.',
        ),
      },
      {
        title: L('Built around your project.', 'Po meri vašega projekta.'),
        text: L(
          'Technical skill is only part of the job. We work closely with you to understand what the project requires, and shape our solution around its goals.',
          'Tehnično znanje je le del posla. Z vami tesno sodelujemo, da razumemo zahteve projekta, in rešitev prilagodimo njegovim ciljem.',
        ),
      },
      {
        title: L('Safety first, on every site.', 'Varnost na prvem mestu.'),
        text: L(
          'Safety comes first in everything we do. We keep strictly to industry regulations, so that the site is a safe place to work for our team and for our clients.',
          'Varnost je pri vsem, kar počnemo, na prvem mestu. Dosledno spoštujemo predpise panoge, da je delovišče varno za našo ekipo in za naročnike.',
        ),
      },
    ],
  },

  /** Three photos of the work, between the story and the facts: one wide, two tall. */
  photos: { wide: 'racking-interior', tall: ['stage-riggers-sky', 'beam-sunset'] },

  /**
   * The company's facts as a list. Only the labels and the three values that
   * are sentences are written here; every other value comes from site.mjs.
   */
  facts: {
    eyebrow: L('The company', 'Podjetje'),
    title: L('Who you are dealing with.', 'S kom sodelujete.'),
    lead: L(
      'The company behind the name Ropecess, as it is registered in Slovenia.',
      'Podjetje za imenom Ropecess, kot je vpisano v Sloveniji.',
    ),
    labels: {
      legalName: L('Legal name', 'Polni naziv'),
      founder: L('Founder and owner', 'Ustanovitelj in lastnik'),
      founded: L('Founded', 'Ustanovljeno'),
      address: L('Registered address', 'Sedež'),
      certification: L('Certification', 'Certifikat'),
      markets: L('Where we work', 'Kje delamo'),
      stages: L('Stage building', 'Gradnja odrov'),
    },
    certification: L('IRATA-certified rope access technicians', 'Vrvni tehniki s certifikatom IRATA'),
    /** Follows the names of the countries in site.markets. */
    widerEu: L('and the wider EU', 'in širša EU'),
    stages: L('Large stages for StageCo Nederland and Belgium', 'Veliki odri za StageCo Nederland in Belgium'),
  },

  /** The two ways on. Their titles and texts are the homepage's and the Service catalogue's. */
  next: { title: L('Where to next', 'Kam naprej') },
}
