// The homepage's own text. The Services it lists come from content/services.mjs,
// the company facts from content/site.mjs. Space Net is deliberately absent: it
// lives on its own page, reached from the navigation and the footer.
import { L } from '../lib/html.mjs'

export const home = {
  meta: {
    title: L(
      'Ropecess — Industrial Rope Access & Work at Height across the EU',
      'Ropecess — industrijski vrvni dostop in delo na višini po vsej EU',
    ),
    description: L(
      'IRATA-certified rope access for industry, photovoltaics, rigging, stage building and height cleaning. On site across Germany, the Netherlands, Belgium and the EU since 2020.',
      'Vrvni dostop s certifikatom IRATA za industrijo, fotovoltaiko, odrsko tehniko, gradnjo odrov in čiščenje na višini. Od leta 2020 na terenu v Sloveniji, Nemčiji, na Nizozemskem, v Belgiji in po vsej EU.',
    ),
  },

  hero: {
    // The line above the headline names who the work is for; "Since 2020" is one of the facts below.
    eyebrow: L('For industry, energy and events', 'Za industrijo, energetiko in dogodke'),
    title: L('Rope access and work at height.', 'Vrvni dostop in delo na višini.'),
    /** Where the headline breaks: it is set like a poster, a line at a time. See lines() in pages/parts.mjs. */
    titleLines: {
      en: ['Rope access and', 'work at height.'],
      sl: ['Vrvni dostop in', 'delo na višini.'],
    },
    /** The same on the sharing picture, which is narrower. */
    cardLines: {
      en: ['Rope access', 'and work', 'at height.'],
      sl: ['Vrvni dostop', 'in delo', 'na višini.'],
    },
    lead: L(
      'IRATA-certified technicians for high-bay warehouses, steel structures, photovoltaic installations, arenas and stages. Based in Slovenia, on site across Germany, the Netherlands, Belgium and the wider EU.',
      'Vrvni tehniki s certifikatom IRATA za visokoregalna skladišča, jeklene konstrukcije, sončne elektrarne, dvorane in odre. Doma smo v Sloveniji, delamo pa tudi v Nemčiji, na Nizozemskem, v Belgiji in drugod po EU.',
    ),
    primary: L('Request a quote', 'Pošljite povpraševanje'),
    secondary: L('View services', 'Oglejte si storitve'),
  },

  /** The credibility facts beside the hero. Each is verified; none is a count or an estimate. */
  factsLabel: L('Ropecess at a glance', 'Ropecess na kratko'),
  facts: [
    { value: L('IRATA', 'IRATA'), label: L('Certified rope access technicians', 'Certificirani vrvni tehniki') },
    {
      value: L('Since 2020', 'Od 2020'),
      label: L('Specialist contractor for work at height', 'Specializiran izvajalec del na višini'),
    },
    { value: L('DE · NL · BE · SI', 'SI · DE · NL · BE'), label: L('On site across the EU', 'Na terenu po vsej EU') },
    {
      value: L('StageCo', 'StageCo'),
      label: L('Stage building for StageCo Nederland and Belgium', 'Gradnja odrov za StageCo Nederland in Belgium'),
    },
  ],

  services: {
    eyebrow: L('Services', 'Storitve'),
    title: L('What we do at height', 'Kaj delamo na višini'),
    lead: L(
      'Five services, each planned in detail and carried out by certified rope access technicians.',
      'Pet storitev, vsaka podrobno načrtovana in v izvedbi certificiranih vrvnih tehnikov.',
    ),
    capabilitiesTitle: L('Also on request', 'Po dogovoru tudi'),
    link: L('All services and specialist capabilities', 'Vse storitve in specialistična dela'),
  },

  /** Work Plan, then Access Plan, then the work itself: the steps of every project, not Services. */
  howWeWork: {
    eyebrow: L('How we work', 'Kako delamo'),
    title: L('Planned on the ground. Delivered at height.', 'Načrtovano na tleh. Izvedeno na višini.'),
    lead: L(
      'Every project follows the same three steps, whatever the structure.',
      'Vsak projekt poteka v istih treh korakih, ne glede na objekt.',
    ),
    steps: [
      {
        id: 'work-plan',
        title: L('Work Plan', 'Delovni načrt'),
        text: L(
          'Scope, timeline, budget and resources are agreed before anyone leaves the ground. We plan the work, manage the risks and keep you informed at every step.',
          'Obseg, roki, proračun in viri so dogovorjeni, preden kdo zapusti tla. Delo načrtujemo, obvladujemo tveganja in vas sproti obveščamo.',
        ),
        photo: 'work-plan-drawing',
      },
      {
        id: 'access-plan',
        title: L('Access Plan', 'Načrt dostopa'),
        text: L(
          'We design the safest and most efficient way to reach the work area, by rope access, rigging or lift platform, so that disruption on site and cost both stay low.',
          'Določimo najvarnejši in najučinkovitejši način dostopa do delovnega mesta – z vrvnim dostopom, vrvnimi sistemi ali dvižno ploščadjo –, da so motnje na objektu in stroški čim manjši.',
        ),
        photo: 'rope-descender-facade',
      },
      {
        id: 'execution',
        title: L('Execution', 'Izvedba'),
        text: L(
          'Certified technicians carry out the work to the plan, with modern, inspected equipment and strict safety standards.',
          'Certificirani tehniki delo izvedejo po načrtu, s sodobno, pregledano opremo in po strogih varnostnih standardih.',
        ),
        photo: 'arena-rigger',
      },
    ],
  },

  /** A section of its own at the owner's request. */
  heightCleaning: {
    eyebrow: L('Professional Height Cleaning', 'Profesionalno čiščenje na višini'),
    title: L('Professional care at any height.', 'Profesionalna skrb na vsaki višini.'),
    text: L(
      'We go where others can’t. Whether your facility needs precise work on delicate glass or heavy-duty maintenance on steel structures, our team delivers it with the most efficient access method available.',
      'Gremo tja, kamor drugi ne morejo. Naj vaš objekt potrebuje natančno delo na občutljivem steklu ali zahtevno vzdrževanje jeklenih konstrukcij – opravimo ga z najučinkovitejšim načinom dostopa.',
    ),
    items: [
      L('Window cleaning', 'Čiščenje oken'),
      L('Silicone repairs and waterproofing', 'Silikonska popravila in hidroizolacija'),
      L('Facade and steel cleaning', 'Čiščenje fasad in jeklenih površin'),
      L('Hydro-blasting', 'Visokotlačno vodno čiščenje'),
    ],
    link: L('Explore Height Cleaning', 'Več o čiščenju na višini'),
    /** The large photo, then the two small ones under the text. */
    photos: ['height-cleaning-12', 'height-cleaning-03', 'hydro-blasting'],
  },

  markets: {
    eyebrow: L('Where we work', 'Kje delamo'),
    title: L('Based in Slovenia. On site across Europe.', 'Doma v Sloveniji. Na terenu po vsej Evropi.'),
    // Addresses the reader; it does not claim past clients.
    text: L(
      'We travel to the project: Germany, the Netherlands, Belgium, Slovenia and the wider EU. We fit into your site as a specialist subcontractor, whether you are a general contractor, a facility manager, a solar EPC or a stage production company.',
      'Pridemo na projekt: v Sloveniji, Nemčiji, na Nizozemskem, v Belgiji in drugod po EU. V vaše delovišče se vključimo kot specializiran podizvajalec, naj ste glavni izvajalec, upravnik objekta, izvajalec sončnih elektrarn ali produkcijsko podjetje za odre.',
    ),
    widerEu: L('Wider EU', 'Širša EU'),
  },

  cta: {
    title: L('Planning work at height?', 'Načrtujete delo na višini?'),
    text: L(
      'Send us the scope, location and timing of your project. We reply with a clear plan and a quote.',
      'Pošljite nam obseg, lokacijo in časovni okvir projekta. Odgovorimo z jasnim načrtom in ponudbo.',
    ),
    button: L('Request a quote', 'Pošljite povpraševanje'),
  },
}

/** The footer's one-line description of the company. */
export const tagline = L(
  'Rope access and work at height by IRATA-certified technicians. On site across the EU since 2020.',
  'Vrvni dostop in delo na višini s tehniki s certifikatom IRATA. Na terenu po vsej EU od leta 2020.',
)
