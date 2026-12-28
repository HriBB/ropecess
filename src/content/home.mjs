// The homepage's own text. The Services it lists come from content/services.mjs,
// the company facts from content/site.mjs. Space Net is deliberately absent: it
// lives on its own page, reached from the navigation and the footer.
import { L } from '../lib/html.mjs'

export const home = {
  meta: {
    title: L('Ropecess — Industrial Rope Access & Work at Height across the EU'),
    description: L(
      'IRATA-certified rope access for industry, photovoltaics, rigging, stage building and height cleaning. On site across Germany, the Netherlands, Belgium and the EU since 2020.',
    ),
  },

  hero: {
    eyebrow: L('Industrial rope access · Since 2020'),
    title: L('Rope access and work at height for industry, energy and events.'),
    lead: L(
      'IRATA-certified technicians for high-bay warehouses, steel structures, photovoltaic installations, arenas and stages. Based in Slovenia, on site across Germany, the Netherlands, Belgium and the wider EU.',
    ),
    primary: L('Request a quote'),
    secondary: L('View services'),
  },

  /** The credibility facts beside the hero. Each is verified; none is a count or an estimate. */
  facts: [
    { value: L('IRATA'), label: L('Certified rope access technicians') },
    { value: L('Since 2020'), label: L('Specialist contractor for work at height') },
    { value: L('DE · NL · BE · SI'), label: L('On site across the EU') },
    { value: L('StageCo'), label: L('Stage building for StageCo Nederland and Belgium') },
  ],

  services: {
    eyebrow: L('Services', 'Storitve'),
    title: L('What we do at height'),
    lead: L('Five services, each planned in detail and carried out by certified rope access technicians.'),
    capabilitiesTitle: L('Also on request'),
    link: L('All services and specialist capabilities'),
  },

  /** Work Plan, then Access Plan, then the work itself: the steps of every project, not Services. */
  howWeWork: {
    eyebrow: L('How we work', 'Kako delamo'),
    title: L('Planned on the ground. Delivered at height.'),
    lead: L('Every project follows the same three steps, whatever the structure.'),
    steps: [
      {
        id: 'work-plan',
        title: L('Work Plan', 'Delovni načrt'),
        text: L(
          'Scope, timeline, budget and resources are agreed before anyone leaves the ground. We plan the work, manage the risks and keep you informed at every step.',
        ),
        photo: 'work-plan-drawing',
      },
      {
        id: 'access-plan',
        title: L('Access Plan', 'Načrt dostopa'),
        text: L(
          'We design the safest and most efficient way to reach the work area, by rope access, rigging or lift platform, so that disruption on site and cost both stay low.',
        ),
        photo: 'rope-descender-facade',
      },
      {
        id: 'execution',
        title: L('Execution'),
        text: L(
          'Certified technicians carry out the work to the plan, with modern, inspected equipment and strict safety standards.',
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
    ),
    items: [
      L('Window cleaning', 'Čiščenje oken'),
      L('Silicone repairs and waterproofing', 'Silikonska popravila in hidroizolacija'),
      L('Facade and steel cleaning', 'Čiščenje fasad in jeklenih površin'),
      L('Hydro-blasting'),
    ],
    link: L('Explore Height Cleaning'),
    photos: ['height-cleaning-04', 'height-cleaning-03', 'hydro-blasting'],
  },

  markets: {
    eyebrow: L('Where we work'),
    title: L('Based in Slovenia. On site across Europe.'),
    // Addresses the reader; it does not claim past clients.
    text: L(
      'We travel to the project: Germany, the Netherlands, Belgium, Slovenia and the wider EU. We fit into your site as a specialist subcontractor, whether you are a general contractor, a facility manager, a solar EPC or a stage production company.',
    ),
  },

  cta: {
    title: L('Planning work at height?'),
    text: L('Send us the scope, location and timing of your project. We reply with a clear plan and a quote.'),
    button: L('Request a quote'),
  },
}

/** The footer's one-line description of the company. */
export const tagline = L(
  'Rope access and work at height by IRATA-certified technicians. On site across the EU since 2020.',
)
