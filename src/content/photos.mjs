// What each photo shows, written once. A template names a photo by its key and
// gets the alt text and the point a crop must keep in view from here.
// An alt text says only what is visible in the picture.
//
// The keys are the file names in assets/photos/. `focus` is [x, y] as
// fractions of the picture's width and height; the centre when left out.
import { L } from '../lib/html.mjs'

export const photos = {
  // Industrial rope access, high-bay warehouses, steel construction
  'racking-technician': {
    alt: L('Rope access technician working inside the steel racking of a high-bay warehouse under construction'),
    focus: [0.27, 0.6],
  },
  'racking-interior': {
    alt: L('Technician on a walkway deep inside the steel racking of a high-bay warehouse'),
    focus: [0.74, 0.62],
  },
  'beam-blue-sky': {
    alt: L('Technician in a yellow helmet working on a steel roof beam against a clear blue sky'),
    focus: [0.24, 0.58],
  },
  'racking-sunrise': {
    alt: L('Sunrise over open fields seen from the top level of a high-bay warehouse steel structure'),
    focus: [0.4, 0.55],
  },
  'racking-aisle-dawn': { alt: L('Dawn light at the end of a narrow aisle between high-bay racking') },
  'steel-climb': {
    alt: L('Rope access technician secured to a galvanised steel column high above a construction site'),
    focus: [0.5, 0.38],
  },
  'steel-climb-reach': {
    alt: L('Rope access technician climbing a galvanised steel frame, open fields far below'),
    focus: [0.5, 0.42],
  },
  'beam-sunset': {
    alt: L('Technician in a harness seated on a steel beam, silhouetted against the low sun'),
    focus: [0.36, 0.5],
  },
  'steel-rigger-low-angle': {
    alt: L('Technician in orange high-visibility clothing on a steel column, seen from below against a blue sky'),
    focus: [0.45, 0.4],
  },
  'racking-hi-vis': {
    alt: L('Technician in a high-visibility jacket and helmet walking along racking beams at dusk'),
    focus: [0.55, 0.42],
  },
  'racking-top-down': {
    alt: L('View straight down a high-bay racking shaft, a technician working on rope below'),
    focus: [0.6, 0.55],
  },
  'racking-pair': { alt: L('Two technicians in harnesses assembling steel racking'), focus: [0.5, 0.45] },
  'rack-tower-crane': {
    alt: L('Technician standing on top of a racking tower while a crane lifts the next steel section'),
    focus: [0.45, 0.6],
  },
  'warehouse-structure': {
    alt: L('Steel structure of a high-bay warehouse during assembly, a mobile crane alongside'),
    focus: [0.6, 0.5],
  },
  'steel-beam-pair': {
    alt: L('Two technicians fixing a steel roof beam, a town in the background'),
    focus: [0.25, 0.55],
  },
  'rack-section-lift': {
    alt: L('Mobile crane lifting a racking section while a technician watches from the structure'),
    focus: [0.6, 0.5],
  },
  'steel-frame-crew': { alt: L('Crew working on the upper beams of a steel frame'), focus: [0.4, 0.5] },
  'steel-frame-technician': {
    alt: L('Technician with rope and tool bag on a steel frame above open fields'),
    focus: [0.38, 0.5],
  },
  'crane-rack-assembly': { alt: L('Mobile crane beside a steel racking structure during assembly') },
  'lattice-tower': {
    alt: L('Technicians at work on a steel lattice tower against a blue sky'),
    focus: [0.45, 0.55],
  },
  'lattice-tower-climb': {
    alt: L('Technician in a blue helmet climbing a steel lattice tower above a wooded valley'),
    focus: [0.3, 0.45],
  },

  // Photovoltaic module installation
  'pv-array': { alt: L('Rows of photovoltaic modules installed on a pitched roof at the edge of a forest') },
  'pv-flat-roof': { alt: L('Photovoltaic modules installed on a flat roof, mountains behind') },
  'pv-roof-road': { alt: L('Large photovoltaic array on a roof beside a main road') },

  // Rigging in venues and arenas
  'arena-rigger': {
    alt: L('Rigger in helmet and harness seated on a roof truss high above an arena floor'),
    focus: [0.42, 0.42],
  },
  'arena-floor': { alt: L('Arena floor seen from rigging height during a production build') },
  'arena-grid': { alt: L('View through the rigging grid down to an arena floor') },
  'arena-truss-rigger': {
    alt: L('Rigger suspended beside a truss under an arena roof'),
    focus: [0.55, 0.35],
  },
  'hoist-control': {
    alt: L('Gloved hand on a chain hoist controller, a truss rising above the arena floor'),
    focus: [0.5, 0.6],
  },
  'arena-overview': { alt: L('Empty arena seen from the roof before rigging begins') },

  // Stage building
  'stage-arch-cranes': {
    alt: L('Steel arch roof of a large outdoor stage under construction, cranes and lifts working beneath'),
  },
  'stage-cranes': { alt: L('Mobile cranes and steel towers on a stage construction site under a blue sky') },
  'stage-arch': { alt: L('Arched steel roof structure of a large outdoor stage'), focus: [0.5, 0.6] },
  'stage-roof-truss': { alt: L('Roof trusses of a large stage with a boom lift working at the top') },
  'stage-technician': {
    alt: L('Technician in a helmet and high-visibility shirt securing a stage structure in a stadium'),
    focus: [0.42, 0.72],
  },
  'stage-technician-portrait': {
    alt: L('Technician in a helmet and high-visibility shirt securing a stage structure in a stadium'),
    focus: [0.45, 0.62],
  },
  'stage-riggers-sky': { alt: L('Riggers climbing a black steel stage tower against the sky') },
  'stage-arch-lift': { alt: L('Two cranes lifting an arched stage roof section into place') },
  'stage-arch-wide': { alt: L('Underside of an arched stage roof with cranes and a boom lift') },
  'stage-truss-hi-vis': {
    alt: L('Technician in a high-visibility jacket seen through a black steel truss'),
    focus: [0.55, 0.4],
  },

  // Facades
  'facade-descent': {
    alt: L('Rope access technician descending the facade of a residential tower block'),
    focus: [0.5, 0.75],
  },
  'rope-descender-facade': {
    alt: L('Descender and ropes seen from the technician’s position on a facade, treetops far below'),
    focus: [0.55, 0.55],
  },

  // Rock cleaning, slope anchoring, rockfall netting
  'rockfall-mesh': {
    alt: L('Rope access technician fixing steel ring netting to a rock face'),
    focus: [0.72, 0.45],
  },
  'rock-face-road': {
    alt: L('Technician in high-visibility clothing working on a rock face above a road'),
    focus: [0.45, 0.45],
  },
  'rock-face-team': {
    alt: L('Rope access technicians clearing loose rock from a steep rock face'),
    focus: [0.5, 0.45],
  },
  'rockfall-barrier': {
    alt: L('Rockfall barrier of steel posts and netting on a steep slope above a road'),
    focus: [0.6, 0.45],
  },
  'rockfall-barrier-road': {
    alt: L('Rockfall barrier of steel posts and netting running along a slope above a road'),
    focus: [0.6, 0.55],
  },
  'rockfall-slope': { alt: L('Protective netting covering a slope above a main road') },
  'rock-drilling': {
    alt: L('Technician drilling an anchor hole into rock on a steep wooded slope'),
    focus: [0.45, 0.45],
  },
  'rock-anchor': { alt: L('Technician tensioning a rock anchor on a slope'), focus: [0.7, 0.4] },
  'rock-anchor-level': {
    alt: L('Technician checking the angle of an anchor drill with a spirit level on a rock face'),
    focus: [0.5, 0.45],
  },
  'rock-drill-rig': {
    alt: L('Technician operating a rope-suspended drill on a limestone face'),
    focus: [0.5, 0.4],
  },
  'rope-descender-rock': { alt: L('Descender and ropes against a limestone face, seen from above') },

  // Hydro-blasting
  'hydro-blasting': {
    alt: L('Technician hydro-blasting a rusted steel headframe from a lift platform'),
    focus: [0.75, 0.5],
  },
  'hydro-blasting-mist': {
    alt: L('Technician in helmet and harness hydro-blasting a steel structure in a cloud of spray'),
    focus: [0.75, 0.5],
  },
  'hydro-nozzle': { alt: L('High-pressure water jet hitting a rusted steel member'), focus: [0.6, 0.55] },
  headframe: { alt: L('Rusted steel headframe tower seen from a lift platform'), focus: [0.5, 0.4] },

  // How we work
  'work-plan-drawing': {
    alt: L('Rigging drawing held in gloved hands in front of stacked steel trusses'),
    focus: [0.7, 0.5],
  },
  'rope-descender-roof': {
    alt: L('Rope descender in the foreground, a technician on a roof edge beyond'),
    focus: [0.6, 0.6],
  },
  'rope-anchors': { alt: L('Rope anchors rigged around a tree at the top of a slope') },

  // Professional Height Cleaning (the old site's set)
  'height-cleaning-banner': {
    alt: L('Rope access technician cleaning a glass facade above the city', 'Vrvni tehnik čisti stekleno fasado nad mestom'),
    focus: [0.75, 0.5],
  },
  'height-cleaning-00': { alt: L('Rope device rigged on a roof edge beside a glass facade') },
  'height-cleaning-03': {
    alt: L('Three rope access technicians cleaning the windows of a white office tower'),
    focus: [0.5, 0.68],
  },
  'height-cleaning-04': {
    alt: L('Rope access technician on a facade high above a city junction'),
    focus: [0.85, 0.6],
  },
  'height-cleaning-05': {
    alt: L('Rope access technicians cleaning the glazing of a curved office building'),
    focus: [0.5, 0.55],
  },
  'height-cleaning-07': {
    alt: L('Technician with a bucket cleaning between a red facade and a steel mesh screen'),
    focus: [0.45, 0.5],
  },
  'height-cleaning-11': {
    alt: L('Technician cleaning a white perforated facade above a main road'),
    focus: [0.6, 0.4],
  },
  'height-cleaning-12': {
    alt: L('Technician on rope cleaning facade panels, the city below'),
    focus: [0.6, 0.4],
  },
}

/** The alt text and focus point of a photo, by key. Fails the build on a key that has no entry here. */
export function photo(key) {
  const entry = photos[key]
  if (!entry) throw new Error(`photos: "${key}" has no entry in src/content/photos.mjs`)
  return { key, ...entry }
}
