// The Service catalogue: the five Services and the eight Specialist
// Capabilities that sit beneath them (see CONTEXT.md). The homepage, the
// Services page, the structured data and /llms.txt all read it from here.
//
// Every statement comes from the old site's copy or from the owner's verified
// facts (see content/site.mjs): no counts, no client names beyond StageCo, no
// certificates beyond IRATA.
import { L } from '../lib/html.mjs'

/**
 * id            anchor on the Services page: /services/#<id>
 * summary       one sentence, for a card
 * description   paragraphs, for the Services page
 * scope         what the Service typically covers, as short labels
 * photos        keys from content/photos.mjs, the strongest first
 * page          key in PAGES when the Service has a page of its own
 */
export const services = [
  {
    id: 'industrial-rope-access',
    title: L('Industrial Rope Access', 'Industrijski vrvni dostop'),
    summary: L(
      'Work on ropes where scaffolding and lifts cannot reach: high-bay warehouses, steel structures, facades and rock faces.',
      'Delo na vrveh tam, kamor odri in dvižne ploščadi ne sežejo: visokoregalna skladišča, jeklene konstrukcije, fasade in skalne stene.',
    ),
    description: [
      L(
        'Rope access is our core discipline. Our technicians reach work areas that scaffolding and lifts cannot, set up quickly, and need no ground space beneath the job.',
        'Vrvni dostop je naša osnovna disciplina. Naši tehniki pridejo do delovnih mest, ki jih odri in dvižne ploščadi ne dosežejo, delovišče postavijo hitro in pod seboj ne potrebujejo prostora na tleh.',
      ),
      L(
        'We have worked for a range of companies, from high-bay warehouse construction to rock cleaning, and every project adds to what the crew knows.',
        'Delali smo za različna podjetja, od gradnje visokoregalnih skladišč do čiščenja skal, in z vsakim projektom ekipa zna več.',
      ),
    ],
    scope: [
      L('High-bay warehouses', 'Visokoregalna skladišča'),
      L('Steel structures', 'Jeklene konstrukcije'),
      L('Facades and concrete structures', 'Fasade in betonske konstrukcije'),
      L('Rock faces and slopes', 'Skalne stene in brežine'),
      L('Confined spaces', 'Utesnjeni prostori'),
    ],
    photos: ['racking-technician', 'steel-climb', 'racking-top-down', 'racking-hi-vis', 'lattice-tower-climb'],
  },
  {
    id: 'photovoltaic-module-installation',
    title: L('Photovoltaic Module Installation', 'Montaža fotovoltaičnih modulov'),
    summary: L(
      'PV modules installed on flat roofs, pitched roofs and vertical surfaces, planned around the parameters of each site.',
      'Montaža fotovoltaičnih modulov na ravne in poševne strehe ter navpične površine, načrtovana po parametrih posameznega objekta.',
    ),
    description: [
      L(
        'Our team has worked on a wide range of PV construction sites, from flat roofs to vertical installations. No two sites are alike, so every installation is planned around the parameters of the site.',
        'Naša ekipa je delala na zelo različnih gradbiščih sončnih elektrarn, od ravnih streh do navpičnih postavitev. Nobeni dve gradbišči nista enaki, zato vsako montažo načrtujemo po parametrih objekta.',
      ),
      L(
        'We cover the whole job, from planning and design through installation to maintenance.',
        'Prevzamemo celoten posel, od načrtovanja in projektiranja prek montaže do vzdrževanja.',
      ),
    ],
    scope: [
      L('Flat roofs', 'Ravne strehe'),
      L('Pitched roofs', 'Poševne strehe'),
      L('Vertical installations', 'Navpične postavitve'),
      L('Maintenance of installed systems', 'Vzdrževanje postavljenih sistemov'),
    ],
    photos: ['pv-array', 'pv-flat-roof', 'pv-roof-road'],
  },
  {
    id: 'rigging',
    title: L('Rigging', 'Odrska tehnika'),
    summary: L(
      'Venue and arena rigging with calculated loads and every point set exactly where the production needs it.',
      'Odrska tehnika v dvoranah in arenah: izračunane obremenitve in vsaka obesna točka natanko tam, kjer jo produkcija potrebuje.',
    ),
    description: [
      L(
        'Venue rigging takes more than lifting chains into the roof and fixing them. We calculate loads and redundancy and set every point exactly on its mark, so the rig hangs in the right position for the show.',
        'Odrska tehnika je več kot dviganje verig pod strop in njihovo pritrjevanje. Izračunamo obremenitve in redundanco ter vsako točko postavimo natanko na oznako, da konstrukcija za predstavo visi na pravem mestu.',
      ),
      L(
        'On construction and industrial sites we rig for cranes: slinging and guiding heavy components and equipment so that they are lifted and placed safely.',
        'Na gradbiščih in v industriji pripenjamo bremena za žerjave: težke sestavne dele in opremo pripnemo in vodimo, da so dvignjeni in postavljeni varno.',
      ),
    ],
    scope: [
      L('Arenas and event venues', 'Arene in prireditvene dvorane'),
      L('Load and redundancy calculation', 'Izračun obremenitev in redundance'),
      L('Chain hoists and trusses', 'Verižna dvigala in truss konstrukcije'),
      L('Crane rigging', 'Žerjavanje'),
    ],
    photos: ['arena-rigger', 'arena-floor', 'hoist-control', 'arena-truss-rigger', 'arena-grid'],
  },
  {
    id: 'stage-building',
    title: L('Stage Building', 'Gradnja odrov'),
    summary: L(
      'Large stages and their steel structures for live events, including work for StageCo Nederland and Belgium.',
      'Veliki odri in njihove jeklene konstrukcije za prireditve v živo, tudi za StageCo Nederland in Belgium.',
    ),
    description: [
      L(
        'We build large stages and their steel structures: towers, roofs and arches assembled at height. Our technicians work on big stages for StageCo Nederland and Belgium.',
        'Gradimo velike odre in njihove jeklene konstrukcije: stolpe, strehe in loke, sestavljene na višini. Naši tehniki delajo na velikih odrih za StageCo Nederland in Belgium.',
      ),
    ],
    scope: [
      L('Stage roofs, towers and arches', 'Odrske strehe, stolpi in loki'),
      L('Steel and truss structures', 'Jeklene in truss konstrukcije'),
      L('Work alongside cranes and lift platforms', 'Delo ob žerjavih in dvižnih ploščadih'),
    ],
    photos: ['stage-arch-cranes', 'stage-technician', 'stage-arch', 'stage-roof-truss', 'stage-truss-hi-vis'],
  },
  {
    id: 'professional-height-cleaning',
    title: L('Professional Height Cleaning', 'Profesionalno čiščenje na višini'),
    summary: L(
      'Glass, facades and steel cleaned and maintained at height, by rope access or lift platform.',
      'Čiščenje in vzdrževanje stekla, fasad in jekla na višini, z vrvnim dostopom ali dvižno ploščadjo.',
    ),
    description: [
      L(
        'We go where others can’t. Whether a building needs precise work on delicate glass or heavy-duty maintenance on steel structures, we clean and maintain it with the most efficient access method available.',
        'Gremo tja, kamor drugi ne morejo. Naj stavba potrebuje natančno delo na občutljivem steklu ali zahtevno vzdrževanje jeklenih konstrukcij – očistimo in vzdržujemo jo z najučinkovitejšim načinom dostopa.',
      ),
    ],
    scope: [
      L('Window and glass cleaning', 'Čiščenje oken in stekla'),
      L('Silicone repairs and waterproofing', 'Silikonska popravila in hidroizolacija'),
      L('Facade and steel surface cleaning', 'Čiščenje fasad in jeklenih površin'),
      L('Hydro-blasting', 'Visokotlačno vodno čiščenje'),
    ],
    photos: ['height-cleaning-banner', 'height-cleaning-12', 'height-cleaning-03', 'height-cleaning-05', 'hydro-blasting'],
    // The owner wants this Service promoted on its own: it has its own page and menu item.
    page: 'heightCleaning',
  },
]

/**
 * Specialist Capabilities: narrower kinds of work, each belonging to one
 * Service. Venue Rigging and Window Cleaning name work the parent Service
 * already describes, so the Services page lists them once, under the parent.
 */
export const capabilities = [
  {
    id: 'rock-cleaning-and-anchoring',
    service: 'industrial-rope-access',
    title: L('Rock Cleaning & Anchoring', 'Čiščenje in sidranje skal'),
    text: L(
      'Stabilising rock faces and slopes: clearing loose rock, drilling and setting anchors, and installing rockfall netting and barriers.',
      'Stabilizacija skalnih sten in brežin: čiščenje nestabilnega kamenja, vrtanje in vgradnja sider ter postavitev zaščitnih mrež in podajno-lovilnih ograj.',
    ),
    photo: 'rockfall-mesh',
  },
  {
    id: 'steel-construction-assembly',
    service: 'industrial-rope-access',
    title: L('Steel Construction Assembly', 'Montaža jeklenih konstrukcij'),
    text: L(
      'Precise assembly of steel structures at height for industrial and commercial projects, including high-bay warehouse racking.',
      'Natančna montaža jeklenih konstrukcij na višini za industrijske in poslovne projekte, tudi regalov visokoregalnih skladišč.',
    ),
    photo: 'racking-pair',
  },
  {
    id: 'confined-space-rope-access',
    service: 'industrial-rope-access',
    title: L('Confined Space Rope Access', 'Vrvni dostop v utesnjenih prostorih'),
    text: L(
      'Rope access for confined spaces where conventional access methods are impractical.',
      'Vrvni dostop v utesnjenih prostorih, kjer običajni načini dostopa niso izvedljivi.',
    ),
    photo: 'racking-top-down',
  },
  {
    id: 'concrete-and-facade-examination',
    service: 'industrial-rope-access',
    title: L('Concrete & Facade Examination', 'Pregled betona in fasad'),
    text: L(
      'Close-up inspection and assessment of concrete structures and facades, to find defects early and establish what needs repair.',
      'Pregled in ocena betonskih konstrukcij in fasad od blizu, da napake odkrijemo zgodaj in ugotovimo, kaj je treba sanirati.',
    ),
    photo: 'facade-descent',
  },
  {
    id: 'crane-rigging',
    service: 'rigging',
    title: L('Crane Rigging', 'Žerjavanje'),
    text: L(
      'Slinging and guiding heavy materials and equipment for safe, efficient crane lifts.',
      'Pripenjanje in vodenje težkih materialov in opreme za varne in učinkovite dvige z žerjavom.',
    ),
    photo: 'rack-tower-crane',
  },
  {
    id: 'venue-rigging',
    service: 'rigging',
    title: L('Venue Rigging', 'Odrska tehnika za dogodke'),
    text: L(
      'Rigging for events: stages, lighting and suspended structures set up safely and securely.',
      'Odrska tehnika za dogodke: varna in zanesljiva postavitev odrov, razsvetljave in visečih konstrukcij.',
    ),
    photo: 'arena-truss-rigger',
  },
  {
    id: 'window-cleaning',
    service: 'professional-height-cleaning',
    title: L('Window Cleaning', 'Čiščenje oken'),
    text: L(
      'Window and glass cleaning for buildings of any height, by rope access.',
      'Čiščenje oken in stekla na stavbah vseh višin, z vrvnim dostopom.',
    ),
    photo: 'height-cleaning-03',
  },
  {
    id: 'industrial-hydro-blasting',
    service: 'professional-height-cleaning',
    title: L('Industrial Hydro-blasting', 'Industrijsko visokotlačno vodno čiščenje'),
    text: L(
      'High-pressure water blasting to clean and prepare steel structures and industrial surfaces at height.',
      'Visokotlačni vodni curek za čiščenje in pripravo jeklenih konstrukcij in industrijskih površin na višini.',
    ),
    photo: 'hydro-blasting',
  },
]

/** A Service by id. */
export const service = (id) => {
  const found = services.find((s) => s.id === id)
  if (!found) throw new Error(`services: no Service "${id}"`)
  return found
}

/** The Specialist Capabilities of one Service. */
export const capabilitiesOf = (id) => capabilities.filter((c) => c.service === id)

/** Text of the Services page that is not a Service. */
export const servicesPage = {
  meta: {
    title: L(
      'Services — Rope Access, PV, Rigging, Stage Building, Height Cleaning | Ropecess',
      'Storitve — vrvni dostop, fotovoltaika, odrska tehnika, gradnja odrov, čiščenje na višini | Ropecess',
    ),
    description: L(
      'Industrial rope access, photovoltaic module installation, rigging, stage building and professional height cleaning by IRATA-certified technicians, across Germany, the Netherlands, Belgium and the EU.',
      'Industrijski vrvni dostop, montaža fotovoltaičnih modulov, odrska tehnika, gradnja odrov in profesionalno čiščenje na višini s tehniki s certifikatom IRATA – v Sloveniji, Nemčiji, na Nizozemskem, v Belgiji in po EU.',
    ),
  },
  hero: {
    eyebrow: L('Services', 'Storitve'),
    title: L('Five services. One crew at height.', 'Pet storitev. Ena ekipa na višini.'),
    /** Where the headline breaks on the page and on its sharing picture, which shares the width with a photo. */
    titleLines: {
      en: ['Five services.', 'One crew at height.'],
      sl: ['Pet storitev.', 'Ena ekipa na višini.'],
    },
    cardLines: {
      en: ['Five services.', 'One crew', 'at height.'],
      sl: ['Pet storitev.', 'Ena ekipa', 'na višini.'],
    },
    lead: L(
      'Industrial rope access, photovoltaic installation, rigging, stage building and professional height cleaning, each carried out by IRATA-certified rope access technicians.',
      'Industrijski vrvni dostop, montaža fotovoltaike, odrska tehnika, gradnja odrov in profesionalno čiščenje na višini – vse v izvedbi vrvnih tehnikov s certifikatom IRATA.',
    ),
    photo: 'steel-climb',
  },
  indexLabel: L('Services on this page', 'Storitve na tej strani'),
  scopeLabel: L('Typical work', 'Značilna dela'),
  capabilities: {
    title: L('Specialist capabilities', 'Specialistična dela'),
    lead: L(
      'Narrower kinds of work we are called in for, each part of one of the five services.',
      'Ožja področja dela, za katera nas pokličejo; vsako spada pod eno od petih storitev.',
    ),
    partOf: L('Part of', 'Del storitve'),
  },
  ownPage: L('Explore Professional Height Cleaning', 'Več o profesionalnem čiščenju na višini'),
}
