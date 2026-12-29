// Professional Height Cleaning page: the Service the owner promotes on its
// own. The old site's text, tightened; every statement comes from that text,
// from the Service catalogue (content/services.mjs) or from the verified
// facts (content/site.mjs). The only certificate named is IRATA.
//
// Window cleaning and industrial hydro-blasting are Specialist Capabilities of
// this Service (see CONTEXT.md); on this page they are two of its four kinds
// of work.
import { L } from '../lib/html.mjs'

export const heightCleaning = {
  meta: {
    title: L(
      'Professional Height Cleaning — Windows, Facades, Steel | Ropecess',
      'Profesionalno čiščenje na višini — okna, fasade, jeklo | Ropecess',
    ),
    description: L(
      'Window cleaning, silicone repairs and waterproofing, facade and steel cleaning and industrial hydro-blasting at height. By rope access or lift platform, with IRATA-certified rope access technicians.',
      'Čiščenje oken, silikonska popravila in hidroizolacija, čiščenje fasad in jekla ter industrijsko visokotlačno vodno čiščenje na višini. Z vrvnim dostopom ali dvižno ploščadjo, z vrvnimi tehniki s certifikatom IRATA.',
    ),
  },

  hero: {
    eyebrow: L('Professional Height Cleaning', 'Profesionalno čiščenje na višini'),
    title: L('Professional care at any height.', 'Profesionalna skrb na vsaki višini.'),
    /** Where the headline breaks on the page and on its sharing picture: see lines() in pages/parts.mjs. */
    titleLines: {
      en: ['Professional care', 'at any height.'],
      sl: ['Profesionalna skrb', 'na vsaki višini.'],
    },
    cardLines: {
      en: ['Professional', 'care at any', 'height.'],
      sl: ['Profesionalna', 'skrb na vsaki', 'višini.'],
    },
    photo: 'height-cleaning-banner',
  },

  intro: {
    title: L('We go where others can’t.', 'Gremo tja, kamor drugi ne morejo.'),
    text: L(
      'Whether your facility needs precise work on delicate glass or heavy-duty maintenance on steel structures, our team delivers it with the most efficient access method available: rope access, a lift platform, or both.',
      'Naj vaš objekt potrebuje natančno delo na občutljivem steklu ali zahtevno vzdrževanje jeklenih konstrukcij – opravimo ga z najučinkovitejšim načinom dostopa: z vrvnim dostopom, dvižno ploščadjo ali obojim.',
    ),
  },

  /**
   * The four kinds of work.
   *   id       anchor on the page
   *   items    what it covers: plain lines, or { label, text } where a line needs a word of explanation
   *   photos   keys from content/photos.mjs
   */
  work: {
    eyebrow: L('Scope of work', 'Obseg del'),
    title: L('What we clean and maintain', 'Kaj čistimo in vzdržujemo'),
    indexLabel: L('Kinds of work on this page', 'Vrste del na tej strani'),
    items: [
      {
        id: 'window-cleaning',
        title: L('Window cleaning', 'Čiščenje oken'),
        text: L(
          'Clean glass keeps a building looking clear and professional. We clean windows and glazing on:',
          'Čisto steklo ohranja urejen in profesionalen videz stavbe. Okna in zasteklitve čistimo na objektih, kot so:',
        ),
        items: [
          L('High-rise office buildings and residential complexes', 'Visoke poslovne stavbe in stanovanjski kompleksi'),
          L('Glass facades with complex architectural shapes', 'Steklene fasade zahtevnih arhitekturnih oblik'),
          L('Hard-to-reach skylights and glass roofs', 'Težko dostopna strešna okna in steklene strehe'),
        ],
        photos: ['height-cleaning-03', 'height-cleaning-13'],
      },
      {
        id: 'silicone-repairs-and-waterproofing',
        title: L('Silicone repairs and waterproofing', 'Silikonska popravila in hidroizolacija'),
        text: L(
          'Weatherproofing decides how long a structure lasts. We remove old silicone and joint sealants and re-apply them professionally on:',
          'Od zaščite pred vremenom je odvisna življenjska doba konstrukcije. Dotrajane silikonske in dilatacijske tesnilne mase odstranimo in strokovno nanesemo na novo.',
        ),
        items: [
          {
            label: L('Window perimeters', 'Obodi oken'),
            text: L('for a tight seal between glass and frame', 'za tesen stik med steklom in okvirjem'),
          },
          {
            label: L('Steel panels and cladding', 'Jeklene plošče in obloge'),
            text: L(
              'to keep water out and protect against corrosion in industrial environments',
              'da voda ne vdira in je jeklo v industrijskih okoljih zaščiteno pred korozijo',
            ),
          },
        ],
        photos: ['height-cleaning-12', 'height-cleaning-02'],
      },
      {
        id: 'facade-and-steel-surface-cleaning',
        title: L('Facade and steel surface cleaning', 'Čiščenje fasad in jeklenih površin'),
        text: L(
          'Pollution, algae and grime damage a building’s exterior over time. Our work includes:',
          'Onesnaženje, alge in umazanija sčasoma poškodujejo zunanjost stavbe. Naše delo obsega:',
        ),
        items: [
          L(
            'High-pressure and chemical cleaning for different facade materials',
            'Visokotlačno in kemično čiščenje različnih fasadnih materialov',
          ),
          L(
            'Degreasing and dust removal on industrial steel panels and structures',
            'Razmaščevanje in odstranjevanje prahu z industrijskih jeklenih plošč in konstrukcij',
          ),
          L(
            'Cleaning before an inspection, so that structural wear can be seen',
            'Čiščenje pred pregledom, da se pokaže obraba konstrukcije',
          ),
        ],
        photos: ['height-cleaning-07', 'height-cleaning-06'],
      },
      {
        id: 'industrial-hydro-blasting',
        title: L('Industrial hydro-blasting', 'Industrijsko visokotlačno vodno čiščenje'),
        text: L(
          'High-pressure water blasting cleans and prepares steel structures and industrial surfaces at height.',
          'Visokotlačni vodni curek očisti in pripravi jeklene konstrukcije in industrijske površine na višini.',
        ),
        more: L(
          'We work from rope or from a lift platform, whichever the structure calls for.',
          'Delamo z vrvi ali z dvižne ploščadi, kakor zahteva konstrukcija.',
        ),
        photos: ['hydro-blasting-mist', 'hydro-nozzle', 'headframe'],
      },
    ],
  },

  /** The two ways of reaching the work. This is the Access Plan of a cleaning project, not a Service. */
  howWeWork: {
    eyebrow: L('How we work', 'Kako delamo'),
    title: L('The right tool for the job.', 'Pravo orodje za pravo delo.'),
    text: L(
      'Every project is different, so we do not rely on one method. We analyse your site and choose the safest and most cost-effective way to reach the work.',
      'Vsak projekt je drugačen, zato se ne zanašamo na eno samo metodo. Objekt analiziramo in izberemo najvarnejši in stroškovno najučinkovitejši način dostopa.',
    ),
    methods: [
      {
        label: L('Industrial climbing', 'Industrijsko plezanje'),
        title: L('Rope access', 'Vrvni dostop'),
        text: L(
          'Our IRATA-certified rope access technicians reach tight spaces and extreme heights where scaffolding and lifts are not an option. Rope access keeps disruption to your daily operations low and needs no ground space.',
          'Naši vrvni tehniki s certifikatom IRATA pridejo v utesnjene prostore in na ekstremne višine, kjer odrov in dvižnih ploščadi ni mogoče uporabiti. Vrvni dostop le malo moti vaše vsakodnevno delo in ne potrebuje prostora na tleh.',
        ),
        photo: 'height-cleaning-05',
      },
      {
        label: L('MEWPs', 'MEWP'),
        title: L('Lift platforms', 'Dvižne ploščadi'),
        text: L(
          'Where a project calls for stability and heavy equipment, we work from high-reach lift platforms such as cherry pickers and scissor lifts, efficiently and safely.',
          'Kjer projekt zahteva stabilnost in težko opremo, delamo z visokodosežnih dvižnih ploščadi, kot so dvižne košare in škarjaste ploščadi – učinkovito in varno.',
        ),
        photo: 'hydro-blasting',
      },
    ],
  },

  whyChoose: {
    eyebrow: L('Why Ropecess', 'Zakaj Ropecess'),
    /** The three reasons below, a word each. */
    title: L('Safe. Efficient. Versatile.', 'Varno. Učinkovito. Vsestransko.'),
    items: [
      {
        title: L('Safety first', 'Varnost na prvem mestu'),
        text: L(
          'All work follows strict safety standards, with IRATA-certified rope access technicians and modern, inspected equipment.',
          'Vsa dela potekajo po strogih varnostnih standardih, z vrvnimi tehniki s certifikatom IRATA in sodobno, pregledano opremo.',
        ),
      },
      {
        title: L('Efficiency', 'Učinkovitost'),
        text: L(
          'By combining rope techniques and lift platforms we cut setup time and project cost.',
          'S kombinacijo vrvnih tehnik in dvižnih ploščadi skrajšamo postavitev in znižamo stroške projekta.',
        ),
      },
      {
        title: L('Versatility', 'Vsestranskost'),
        text: L(
          'From delicate glass to industrial steel, we have the expertise for a wide range of surfaces and environments.',
          'Od občutljivega stekla do industrijskega jekla: obvladamo različne površine in okolja.',
        ),
      },
    ],
  },
}
