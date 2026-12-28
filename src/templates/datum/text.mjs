// Texts only this Template shows: the labels of its tables and figures, and a
// caption for every photo it frames as a numbered figure. A caption is a short
// form of the photo's alt text and says only what the picture shows.
import { L } from '../../lib/html.mjs'

export const text = {
  close: L('Close', 'Zapri'),
  irata: L('IRATA-certified technicians'),
  since: L('Operating since'),
  widerEu: L('Wider EU'),
  figure: L('Fig.'),
  // Column heads of the Services index on the homepage.
  colNo: L('No.'),
  colPhoto: L('Photo'),
  colService: L('Service'),
  colSummary: L('Summary'),
  step: L('Step'),
  // The Services page.
  index: L('Index'),
  service: L('Service'),
}

/** The phrase of the homepage headline that sits on the yellow mark. Left plain where the phrase is not found. */
export const marked = L('work at height')

export const captions = {
  'steel-climb': L('Rope access on a galvanised steel column'),
  'work-plan-drawing': L('Rigging drawing in front of steel trusses'),
  'rope-descender-facade': L('Descender and ropes on a facade'),
  'arena-rigger': L('Rigger on an arena roof truss'),
  'height-cleaning-04': L('Technician on a facade above a city junction'),
  'height-cleaning-03': L('Window cleaning on an office tower'),
  'hydro-blasting': L('Hydro-blasting a steel headframe'),
  'racking-sunrise': L('Sunrise from a high-bay warehouse structure'),
  'steel-frame-technician': L('Technician on a steel frame'),
  'racking-technician': L('Inside the racking of a high-bay warehouse'),
  'racking-hi-vis': L('On racking beams at dusk'),
  'pv-array': L('Photovoltaic modules on a pitched roof'),
  'pv-roof-road': L('Roof array beside a main road'),
  'arena-floor': L('Arena floor from rigging height'),
  'hoist-control': L('Chain hoist controller above the arena floor'),
  'stage-arch-cranes': L('Steel arch roof of an outdoor stage'),
  'stage-roof-truss': L('Roof trusses of a large stage'),
  'height-cleaning-banner': L('Cleaning a glass facade above the city'),
  'height-cleaning-12': L('Cleaning facade panels on rope'),
}
