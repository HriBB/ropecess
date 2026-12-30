// What each photo shows, written once. A page names a photo by its key and
// gets the alt text and the point a crop must keep in view from here.
// An alt text says only what is visible in the picture.
//
// The keys are the file names in assets/photos/. `focus` is [x, y] as
// fractions of the picture's width and height; the centre when left out.
import { L } from '../lib/html.mjs'

export const photos = {
  // Industrial rope access, high-bay warehouses, steel construction
  'racking-technician': {
    alt: L(
      'Rope access technician working inside the steel racking of a high-bay warehouse under construction',
      'Vrvni tehnik pri delu v jeklenih regalih visokoregalnega skladišča v gradnji',
    ),
    focus: [0.27, 0.6],
  },
  'racking-interior': {
    alt: L(
      'Technician on a walkway deep inside the steel racking of a high-bay warehouse',
      'Tehnik na prehodu globoko med jeklenimi regali visokoregalnega skladišča',
    ),
    focus: [0.74, 0.62],
  },
  'beam-blue-sky': {
    alt: L(
      'Technician in a yellow helmet working on a steel roof beam against a clear blue sky',
      'Tehnik z rumeno čelado pri delu na jeklenem strešnem nosilcu pod jasnim modrim nebom',
    ),
    focus: [0.24, 0.58],
  },
  'racking-sunrise': {
    alt: L(
      'Sunrise over open fields seen from the top level of a high-bay warehouse steel structure',
      'Sončni vzhod nad polji, viden z vrha jeklene konstrukcije visokoregalnega skladišča',
    ),
    focus: [0.4, 0.55],
  },
  'racking-aisle-dawn': {
    alt: L(
      'Dawn light at the end of a narrow aisle between high-bay racking',
      'Jutranja svetloba na koncu ozkega hodnika med visokimi regali',
    ),
  },
  'steel-climb': {
    alt: L(
      'Rope access technician secured to a galvanised steel column high above a construction site',
      'Vrvni tehnik, varovan na pocinkanem jeklenem stebru visoko nad gradbiščem',
    ),
    focus: [0.5, 0.38],
  },
  'steel-climb-reach': {
    alt: L(
      'Rope access technician climbing a galvanised steel frame, open fields far below',
      'Vrvni tehnik pleza po pocinkanem jeklenem okvirju, daleč spodaj polja',
    ),
    focus: [0.5, 0.42],
  },
  'beam-sunset': {
    alt: L(
      'Technician in a harness seated on a steel beam, silhouetted against the low sun',
      'Tehnik v pasu sedi na jeklenem nosilcu, v obrisu proti nizkemu soncu',
    ),
    focus: [0.36, 0.5],
  },
  'beam-sunset-close': {
    alt: L(
      'Technician in an orange jacket, helmet and harness seated on a steel beam, the low sun behind',
      'Tehnik v oranžni jakni, s čelado in v pasu sedi na jeklenem nosilcu, za njim nizko sonce',
    ),
    focus: [0.48, 0.5],
  },
  'steel-rigger-low-angle': {
    alt: L(
      'Technician in orange high-visibility clothing on a steel column, seen from below against a blue sky',
      'Tehnik v oranžnih odsevnih oblačilih na jeklenem stebru, pogled od spodaj proti modremu nebu',
    ),
    focus: [0.45, 0.4],
  },
  'racking-hi-vis': {
    alt: L(
      'Technician in a high-visibility jacket and helmet walking along racking beams at dusk',
      'Tehnik v odsevni jakni in s čelado hodi po regalnih nosilcih v mraku',
    ),
    focus: [0.55, 0.42],
  },
  'racking-top-down': {
    alt: L(
      'View straight down a high-bay racking shaft, a technician working on rope below',
      'Pogled naravnost navzdol po jašku med visokimi regali, spodaj tehnik pri delu na vrvi',
    ),
    focus: [0.6, 0.55],
  },
  'racking-pair': {
    alt: L('Two technicians in harnesses assembling steel racking', 'Dva tehnika v pasovih sestavljata jeklene regale'),
    focus: [0.5, 0.45],
  },
  'rack-tower-crane': {
    alt: L(
      'Technician standing on top of a racking tower while a crane lifts the next steel section',
      'Tehnik stoji na vrhu regalnega stolpa, žerjav pa dviga naslednji jekleni del',
    ),
    focus: [0.45, 0.6],
  },
  'warehouse-structure': {
    alt: L(
      'Steel structure of a high-bay warehouse during assembly, a mobile crane alongside',
      'Jeklena konstrukcija visokoregalnega skladišča med montažo, ob njej avtodvigalo',
    ),
    focus: [0.6, 0.5],
  },
  'steel-beam-pair': {
    alt: L(
      'Two technicians fixing a steel roof beam, a town in the background',
      'Dva tehnika pritrjujeta jekleni strešni nosilec, v ozadju mesto',
    ),
    focus: [0.25, 0.55],
  },
  'steel-frame-crew': {
    alt: L('Crew working on the upper beams of a steel frame', 'Ekipa pri delu na zgornjih nosilcih jeklenega okvirja'),
    focus: [0.4, 0.5],
  },
  'steel-frame-technician': {
    alt: L(
      'Technician with rope and tool bag on a steel frame above open fields',
      'Tehnik z vrvjo in torbo za orodje na jeklenem okvirju nad polji',
    ),
    focus: [0.38, 0.5],
  },
  'lattice-tower': {
    alt: L(
      'Technicians at work on a steel lattice tower against a blue sky',
      'Tehniki pri delu na jeklenem predalčnem stebru pod modrim nebom',
    ),
    focus: [0.45, 0.55],
  },
  'lattice-tower-climb': {
    alt: L(
      'Technician in a blue helmet climbing a steel lattice tower above a wooded valley',
      'Tehnik z modro čelado pleza po jeklenem predalčnem stebru nad gozdnato dolino',
    ),
    focus: [0.3, 0.45],
  },

  // Photovoltaic module installation
  'pv-array': {
    alt: L(
      'Rows of photovoltaic modules installed on a pitched roof at the edge of a forest',
      'Vrste fotovoltaičnih modulov na poševni strehi ob robu gozda',
    ),
  },
  'pv-flat-roof': {
    alt: L(
      'Photovoltaic modules installed on a flat roof, mountains behind',
      'Fotovoltaični moduli na ravni strehi, v ozadju gore',
    ),
  },
  'pv-roof-road': {
    alt: L(
      'Large photovoltaic array on a roof beside a main road',
      'Veliko polje fotovoltaičnih modulov na strehi ob glavni cesti',
    ),
  },

  // Rigging in venues and arenas
  'arena-rigger': {
    alt: L(
      'Rigger in helmet and harness seated on a roof truss high above an arena floor',
      'Rigger s čelado in v pasu sedi na strešni konstrukciji visoko nad parterjem arene',
    ),
    focus: [0.42, 0.42],
  },
  'arena-floor': {
    alt: L(
      'Arena floor seen from rigging height during a production build',
      'Parter arene med postavljanjem produkcije, viden z višine obesnih točk',
    ),
  },
  'arena-grid': {
    alt: L('View through the rigging grid down to an arena floor', 'Pogled skozi stropno konstrukcijo na parter arene'),
  },
  'arena-truss-rigger': {
    alt: L(
      'Rigger suspended beside a truss under an arena roof',
      'Rigger visi ob truss konstrukciji pod streho arene',
    ),
    focus: [0.55, 0.35],
  },
  'hoist-control': {
    alt: L(
      'Gloved hand on a chain hoist controller, a truss rising above the arena floor',
      'Roka v rokavici na krmilniku verižnih dvigal, nad parterjem arene se dviga truss konstrukcija',
    ),
    focus: [0.5, 0.6],
  },
  'arena-overview': {
    alt: L(
      'Empty arena seen from the roof before rigging begins',
      'Prazna arena, vidna izpod strehe pred začetkom postavljanja',
    ),
  },

  // Stage building
  'stage-arch-cranes': {
    alt: L(
      'Steel arch roof of a large outdoor stage under construction, boom lifts working beneath',
      'Jeklena ločna streha velikega odra na prostem v gradnji, pod njo delajo dvižne ploščadi',
    ),
    focus: [0.55, 0.45],
  },
  'stage-arch': {
    alt: L(
      'Arched steel roof structure of a large outdoor stage',
      'Ločna jeklena strešna konstrukcija velikega odra na prostem',
    ),
    focus: [0.5, 0.6],
  },
  'stage-roof-truss': {
    alt: L(
      'Roof trusses of a large stage with a boom lift working at the top',
      'Strešna konstrukcija velikega odra, na vrhu dela dvižna ploščad',
    ),
  },
  'stage-technician': {
    alt: L(
      'Technician in a helmet and high-visibility shirt securing a stage structure in a stadium',
      'Tehnik s čelado in v odsevni majici pritrjuje odrsko konstrukcijo na stadionu',
    ),
    focus: [0.42, 0.72],
  },
  'stage-technician-portrait': {
    alt: L(
      'Technician in a helmet and high-visibility shirt securing a stage structure in a stadium',
      'Tehnik s čelado in v odsevni majici pritrjuje odrsko konstrukcijo na stadionu',
    ),
    focus: [0.45, 0.62],
  },
  'stage-riggers-sky': {
    alt: L(
      'Riggers climbing a black steel stage tower against the sky',
      'Riggerji plezajo po črnem jeklenem odrskem stolpu, za njimi nebo',
    ),
  },
  'stage-truss-hi-vis': {
    alt: L(
      'Technician in a high-visibility jacket seen through a black steel truss',
      'Tehnik v odsevni jakni, viden skozi črno jekleno truss konstrukcijo',
    ),
    focus: [0.55, 0.4],
  },
  'truss-node-rigger': {
    alt: L(
      'Rigger in a black helmet working where two black steel trusses meet, seen from below',
      'Rigger s črno čelado pri delu na stiku dveh črnih jeklenih truss konstrukcij, pogled od spodaj',
    ),
    focus: [0.5, 0.56],
  },

  // Facades
  'facade-descent': {
    alt: L(
      'Rope access technician descending the facade of a residential tower block',
      'Vrvni tehnik se spušča po fasadi stanovanjske stolpnice',
    ),
    focus: [0.5, 0.75],
  },
  'rope-descender-facade': {
    alt: L(
      'Descender and ropes seen from the technician’s position on a facade, treetops far below',
      'Vrvna zavora in vrvi s tehnikovega mesta na fasadi, daleč spodaj krošnje dreves',
    ),
    focus: [0.55, 0.55],
  },

  // Rock cleaning, slope anchoring, rockfall netting
  'rockfall-mesh': {
    alt: L(
      'Rope access technician fixing steel ring netting to a rock face',
      'Vrvni tehnik pritrjuje jekleno obročasto mrežo na skalno steno',
    ),
    focus: [0.72, 0.45],
  },
  'rock-face-road': {
    alt: L(
      'Technician in high-visibility clothing working on a rock face above a road',
      'Tehnik v odsevnih oblačilih pri delu na skalni steni nad cesto',
    ),
    focus: [0.45, 0.45],
  },
  'rock-face-team': {
    alt: L(
      'Rope access technicians clearing loose rock from a steep rock face',
      'Vrvni tehniki čistijo nestabilno kamenje s strme skalne stene',
    ),
    focus: [0.5, 0.45],
  },
  'rockfall-barrier': {
    alt: L(
      'Rockfall barrier of steel posts and netting on a steep slope above a road',
      'Podajno-lovilna ograja iz jeklenih stebrov in mreže na strmi brežini nad cesto',
    ),
    focus: [0.6, 0.45],
  },
  'rockfall-barrier-road': {
    alt: L(
      'Rockfall barrier of steel posts and netting running along a slope above a road',
      'Podajno-lovilna ograja iz jeklenih stebrov in mreže vzdolž brežine nad cesto',
    ),
    focus: [0.6, 0.55],
  },
  'rockfall-slope': {
    alt: L('Protective netting covering a slope above a main road', 'Zaščitna mreža prekriva brežino nad glavno cesto'),
  },
  'rock-drilling': {
    alt: L(
      'Technician drilling an anchor hole into rock on a steep wooded slope',
      'Tehnik vrta luknjo za sidro v skalo na strmi gozdnati brežini',
    ),
    focus: [0.45, 0.45],
  },
  'rock-anchor': {
    alt: L('Technician tensioning a rock anchor on a slope', 'Tehnik napenja skalno sidro na brežini'),
    focus: [0.7, 0.4],
  },
  'rock-anchor-level': {
    alt: L(
      'Technician checking the angle of an anchor drill with a spirit level on a rock face',
      'Tehnik z vodno tehtnico preverja kot vrtanja za sidro na skalni steni',
    ),
    focus: [0.5, 0.45],
  },
  'rock-drill-rig': {
    alt: L(
      'Technician operating a rope-suspended drill on a limestone face',
      'Tehnik upravlja vrtalno napravo, obešeno na vrveh, na apnenčasti steni',
    ),
    focus: [0.5, 0.4],
  },
  'rope-descender-rock': {
    alt: L(
      'Descender and ropes against a limestone face, seen from above',
      'Vrvna zavora in vrvi ob apnenčasti steni, pogled od zgoraj',
    ),
  },

  // Hydro-blasting
  'hydro-blasting': {
    alt: L(
      'Technician hydro-blasting a rusted steel headframe from a lift platform',
      'Tehnik z dvižne ploščadi z visokotlačnim vodnim curkom čisti zarjavel jeklen izvozni stolp',
    ),
    focus: [0.8, 0.45],
  },
  'hydro-blasting-mist': {
    alt: L(
      'Technician in helmet and harness hydro-blasting a steel structure in a cloud of spray',
      'Tehnik s čelado in v pasu z visokotlačnim vodnim curkom čisti jekleno konstrukcijo v oblaku pršca',
    ),
    focus: [0.75, 0.5],
  },
  'hydro-nozzle': {
    alt: L(
      'High-pressure water jet hitting a rusted steel member',
      'Visokotlačni vodni curek zadeva zarjavel jeklen nosilec',
    ),
    focus: [0.6, 0.55],
  },
  headframe: {
    alt: L(
      'Rusted steel headframe tower seen from a lift platform',
      'Zarjavel jeklen izvozni stolp, viden z dvižne ploščadi',
    ),
    focus: [0.5, 0.4],
  },

  // How we work
  'work-plan-drawing': {
    alt: L(
      'Rigging drawing held in gloved hands in front of stacked steel trusses',
      'Načrt obešanja v rokah z rokavicami pred zloženimi jeklenimi truss konstrukcijami',
    ),
    focus: [0.7, 0.5],
  },
  'rope-descender-roof': {
    alt: L(
      'Rope descender in the foreground, a technician on a roof edge beyond',
      'Vrvna zavora v ospredju, za njo tehnik na robu strehe',
    ),
    focus: [0.6, 0.6],
  },
  'rope-anchors': {
    alt: L(
      'Rope anchors rigged around a tree at the top of a slope',
      'Vrvna sidrišča, speljana okoli drevesa na vrhu brežine',
    ),
  },

  // Professional Height Cleaning (the old site's set; 01, 04, 09 and 11 are left out, see scripts/import-photos.mjs)
  'height-cleaning-banner': {
    alt: L('Rope access technician cleaning a glass facade above the city', 'Vrvni tehnik čisti stekleno fasado nad mestom'),
    focus: [0.75, 0.5],
  },
  'height-cleaning-00': {
    alt: L(
      'Rope device rigged on a roof edge beside a glass facade',
      'Vrvna naprava, vpeta na robu strehe ob stekleni fasadi',
    ),
  },
  'height-cleaning-02': {
    alt: L(
      'Two rope access technicians cleaning a glass facade with orange frames, seen from above',
      'Dva vrvna tehnika čistita stekleno fasado z oranžnimi okvirji, pogled od zgoraj',
    ),
    focus: [0.45, 0.55],
  },
  'height-cleaning-03': {
    alt: L(
      'Three rope access technicians cleaning the windows of a white office tower',
      'Trije vrvni tehniki čistijo okna belega poslovnega stolpa',
    ),
    focus: [0.52, 0.4],
  },
  'height-cleaning-05': {
    alt: L(
      'Rope access technicians cleaning the glazing of a curved office building',
      'Vrvni tehniki čistijo zasteklitev zaobljene poslovne stavbe',
    ),
    focus: [0.5, 0.55],
  },
  'height-cleaning-06': {
    alt: L(
      'Two rope access technicians on the dark glass facade of an office building',
      'Dva vrvna tehnika na temni stekleni fasadi poslovne stavbe',
    ),
    focus: [0.5, 0.42],
  },
  'height-cleaning-07': {
    alt: L(
      'Technician with a bucket cleaning between a red facade and a steel mesh screen',
      'Tehnik z vedrom čisti med rdečo fasado in jekleno mrežasto oblogo',
    ),
    focus: [0.45, 0.5],
  },
  'height-cleaning-08': {
    alt: L(
      'Technician preparing ropes and equipment on a roof beside a glass facade',
      'Tehnik pripravlja vrvi in opremo na strehi ob stekleni fasadi',
    ),
    // The upper part: the rope device in the foreground carries its maker's name.
    focus: [0.6, 0.35],
  },
  'height-cleaning-10': {
    alt: L(
      'Rope access technician cleaning a glass facade, the sun and the city behind',
      'Vrvni tehnik čisti stekleno fasado, v ozadju sonce in mesto',
    ),
    focus: [0.8, 0.45],
  },
  'height-cleaning-12': {
    alt: L(
      'Rope access technician working on the panels of a facade, the city below',
      'Vrvni tehnik pri delu na fasadnih ploščah, spodaj mesto',
    ),
    focus: [0.6, 0.4],
  },
  'height-cleaning-13': {
    alt: L(
      'Rope access technician cleaning the glazing of an office building, a courtyard below',
      'Vrvni tehnik čisti zasteklitev poslovne stavbe, spodaj dvorišče',
    ),
    focus: [0.55, 0.4],
  },
  'height-cleaning-14': {
    alt: L(
      'Rope access technician cleaning a glass facade with orange frames, a lawn far below',
      'Vrvni tehnik čisti stekleno fasado z oranžnimi okvirji, daleč spodaj trata',
    ),
    focus: [0.5, 0.75],
  },

  // Space Net (the old site's set)
  'spacenet-big-triangle': {
    alt: L(
      'Large triangular Space Net stretched low between timber frames on a festival meadow',
      'Velik trikoten Space Net, napet nizko med lesenimi ogrodji na festivalskem travniku',
    ),
  },
  'spacenet-chillout-festival': {
    alt: L('People chilling on a Space Net at a festival', 'Ljudje se sproščajo na Space Netu na festivalu'),
    focus: [0.35, 0.6],
  },
  'spacenet-chillout-from-above': {
    alt: L(
      'Triangular Space Net strung between trees in a forest, seen from above',
      'Trikoten Space Net, napet med drevesi v gozdu, pogled od zgoraj',
    ),
  },
  'spacenet-chillout-from-below': {
    alt: L('Two people sitting on a Space Net among the trees', 'Dva človeka sedita na Space Netu med drevesi'),
    focus: [0.5, 0.45],
  },
  'spacenet-making-of': {
    alt: L(
      'Close-up of the hand-woven ropes of a Space Net, a lake behind',
      'Ročno tkane vrvi Space Neta od blizu, v ozadju jezero',
    ),
  },
  'spacenet-making-of-01': {
    alt: L('Two people weaving a Space Net by a lake', 'Dva človeka tketa Space Net ob jezeru'),
    focus: [0.6, 0.45],
  },
  'spacenet-making-of-02': {
    alt: L(
      'A Space Net stretched out for weaving on a lake shore',
      'Space Net, napet za tkanje na obali jezera',
    ),
    focus: [0.5, 0.55],
  },
  'spacenet-making-of-03': {
    alt: L(
      'Three people weaving a Space Net, its coloured ropes in the foreground',
      'Trije ljudje tkejo Space Net, v ospredju njegove barvne vrvi',
    ),
    focus: [0.45, 0.45],
  },
  'spacenet-making-of-04': {
    alt: L(
      'A group weaving a large Space Net under the trees by a lake',
      'Skupina tke velik Space Net pod drevesi ob jezeru',
    ),
    focus: [0.5, 0.55],
  },
  'spacenet-neon-glow': {
    alt: L('A Space Net glowing in UV light at night', 'Space Net ponoči žari v UV-svetlobi'),
  },
  'spacenet-neon-glow-closeup': {
    alt: L(
      'Close-up of Space Net ropes glowing green, red and violet in UV light',
      'Vrvi Space Neta od blizu, v UV-svetlobi žarijo zeleno, rdeče in vijolično',
    ),
  },
  'spacenet-neon-glow-next': {
    alt: L(
      'A Space Net seen from below, its ropes glowing green, red and violet in UV light',
      'Space Net od spodaj, njegove vrvi v UV-svetlobi žarijo zeleno, rdeče in vijolično',
    ),
  },
  'spacenet-two-at-night': {
    alt: L(
      'Two round Space Nets glowing in UV light at night, seen from above',
      'Dva okrogla Space Neta ponoči žarita v UV-svetlobi, pogled od zgoraj',
    ),
    focus: [0.5, 0.5],
  },
}

/** The alt text and focus point of a photo, by key. Fails the build on a key that has no entry here. */
export function photo(key) {
  const entry = photos[key]
  if (!entry) throw new Error(`photos: "${key}" has no entry in src/content/photos.mjs`)
  return { key, ...entry }
}
