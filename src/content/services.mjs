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
    ),
    description: [
      L(
        'Rope access is our core discipline. Our technicians reach work areas that scaffolding and lifts cannot, set up quickly, and need no ground space beneath the job.',
      ),
      L(
        'We have worked for a range of companies, from high-bay warehouse construction to rock cleaning, and every project adds to what the crew knows.',
      ),
    ],
    scope: [
      L('High-bay warehouses'),
      L('Steel structures'),
      L('Facades and concrete structures'),
      L('Rock faces and slopes'),
      L('Confined spaces'),
    ],
    photos: ['racking-technician', 'steel-climb', 'racking-top-down', 'racking-hi-vis', 'lattice-tower-climb'],
  },
  {
    id: 'photovoltaic-module-installation',
    title: L('Photovoltaic Module Installation', 'Montaža fotovoltaičnih modulov'),
    summary: L(
      'PV modules installed on flat roofs, pitched roofs and vertical surfaces, planned around the parameters of each site.',
    ),
    description: [
      L(
        'Our team has worked on a wide range of PV construction sites, from flat roofs to vertical installations. No two sites are alike, so every installation is planned around the parameters of the site.',
      ),
      L('We cover the whole job, from planning and design through installation to maintenance.'),
    ],
    scope: [
      L('Flat roofs'),
      L('Pitched roofs'),
      L('Vertical installations'),
      L('Maintenance of installed systems'),
    ],
    photos: ['pv-array', 'pv-flat-roof', 'pv-roof-road'],
  },
  {
    id: 'rigging',
    title: L('Rigging', 'Odrska tehnika'),
    summary: L(
      'Venue and arena rigging with calculated loads and every point set exactly where the production needs it.',
    ),
    description: [
      L(
        'Venue rigging takes more than lifting chains into the roof and fixing them. We calculate loads and redundancy and set every point exactly on its mark, so the rig hangs in the right position for the show.',
      ),
      L(
        'On construction and industrial sites we rig for cranes: slinging and guiding heavy components and equipment so that they are lifted and placed safely.',
      ),
    ],
    scope: [
      L('Arenas and event venues'),
      L('Load and redundancy calculation'),
      L('Chain hoists and trusses'),
      L('Crane rigging'),
    ],
    photos: ['arena-rigger', 'arena-floor', 'hoist-control', 'arena-truss-rigger', 'arena-grid'],
  },
  {
    id: 'stage-building',
    title: L('Stage Building', 'Gradnja odrov'),
    summary: L(
      'Large stages and their steel structures for live events, including work for StageCo Nederland and Belgium.',
    ),
    description: [
      L(
        'We build large stages and their steel structures: towers, roofs and arches assembled at height. Our technicians work on big stages for StageCo Nederland and Belgium.',
      ),
    ],
    scope: [
      L('Stage roofs, towers and arches'),
      L('Steel and truss structures'),
      L('Work alongside cranes and lift platforms'),
    ],
    photos: ['stage-arch-cranes', 'stage-technician', 'stage-arch', 'stage-roof-truss', 'stage-truss-hi-vis'],
  },
  {
    id: 'professional-height-cleaning',
    title: L('Professional Height Cleaning', 'Profesionalno čiščenje na višini'),
    summary: L('Glass, facades and steel cleaned and maintained at height, by rope access or lift platform.'),
    description: [
      L(
        'We go where others can’t. Whether a building needs precise work on delicate glass or heavy-duty maintenance on steel structures, we clean and maintain it with the most efficient access method available.',
      ),
    ],
    scope: [
      L('Window and glass cleaning'),
      L('Silicone repairs and waterproofing'),
      L('Facade and steel surface cleaning'),
      L('Hydro-blasting'),
    ],
    photos: ['height-cleaning-04', 'height-cleaning-03', 'height-cleaning-banner', 'height-cleaning-12', 'hydro-blasting'],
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
    ),
    photo: 'rockfall-mesh',
  },
  {
    id: 'steel-construction-assembly',
    service: 'industrial-rope-access',
    title: L('Steel Construction Assembly', 'Montaža jeklenih konstrukcij'),
    text: L(
      'Precise assembly of steel structures at height for industrial and commercial projects, including high-bay warehouse racking.',
    ),
    photo: 'racking-pair',
  },
  {
    id: 'confined-space-rope-access',
    service: 'industrial-rope-access',
    title: L('Confined Space Rope Access', 'Vrvni dostop v utesnjenih prostorih'),
    text: L('Rope access for confined spaces where conventional access methods are impractical.'),
    photo: 'racking-top-down',
  },
  {
    id: 'concrete-and-facade-examination',
    service: 'industrial-rope-access',
    title: L('Concrete & Facade Examination', 'Pregled betona in fasad'),
    text: L(
      'Close-up inspection and assessment of concrete structures and facades, to find defects early and establish what needs repair.',
    ),
    photo: 'facade-descent',
  },
  {
    id: 'crane-rigging',
    service: 'rigging',
    title: L('Crane Rigging', 'Žerjavanje'),
    text: L('Slinging and guiding heavy materials and equipment for safe, efficient crane lifts.'),
    photo: 'rack-tower-crane',
  },
  {
    id: 'venue-rigging',
    service: 'rigging',
    title: L('Venue Rigging', 'Odrska tehnika za dogodke'),
    text: L('Rigging for events: stages, lighting and suspended structures set up safely and securely.'),
    photo: 'arena-truss-rigger',
  },
  {
    id: 'window-cleaning',
    service: 'professional-height-cleaning',
    title: L('Window Cleaning', 'Čiščenje oken'),
    text: L('Window and glass cleaning for buildings of any height, by rope access.'),
    photo: 'height-cleaning-03',
  },
  {
    id: 'industrial-hydro-blasting',
    service: 'professional-height-cleaning',
    title: L('Industrial Hydro-blasting'),
    text: L('High-pressure water blasting to clean and prepare steel structures and industrial surfaces at height.'),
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
    title: L('Services — Rope Access, PV, Rigging, Stage Building, Height Cleaning | Ropecess'),
    description: L(
      'Industrial rope access, photovoltaic module installation, rigging, stage building and professional height cleaning by IRATA-certified technicians, across Germany, the Netherlands, Belgium and the EU.',
    ),
  },
  hero: {
    eyebrow: L('Services', 'Storitve'),
    title: L('Five services. One crew at height.'),
    lead: L(
      'Industrial rope access, photovoltaic installation, rigging, stage building and professional height cleaning, each carried out by IRATA-certified rope access technicians.',
    ),
    photo: 'steel-climb',
  },
  scopeLabel: L('Typical work'),
  capabilities: {
    title: L('Specialist capabilities'),
    lead: L('Narrower kinds of work we are called in for, each part of one of the five services.'),
    partOf: L('Part of'),
  },
  ownPage: L('Explore Professional Height Cleaning'),
}
