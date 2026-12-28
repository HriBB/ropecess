// Professional Height Cleaning page: the old site's text in both languages,
// carried over as it was. The page itself is built in the next phase, where
// the English is tightened like the homepage and Services page were.
import { L } from '../lib/html.mjs'

export const heightCleaning = {
  meta: {
    title: L('Professional Care at Any Height', 'Profesionalna skrb na vsaki višini'),
    description: L(
      'At Ropecess, we go where others can’t. Whether your facility requires surgical precision on delicate glass or heavy-duty maintenance on steel structures, our team delivers high-quality solutions using the most efficient access methods available.',
      'V Ropecess gremo tja, kamor drugi ne morejo. Najsi vaš objekt zahteva kirurško natančnost na nežnem steklu ali intenzivno vzdrževanje jeklenih konstrukcij, naša ekipa zagotavlja visokokakovostne rešitve z najučinkovitejšimi metodami dostopa.',
    ),
  },
  hero: {
    title: [L('Professional Care', 'Profesionalna skrb'), L('at Any Height', 'na vsaki višini')],
    photo: 'height-cleaning-banner',
  },
  intro: L(
    'At Ropecess, we go where others can’t. Whether your facility requires surgical precision on delicate glass or heavy-duty maintenance on steel structures, our team delivers high-quality solutions using the most efficient access methods available.',
    'V Ropecess gremo tja, kamor drugi ne morejo. Najsi vaš objekt zahteva kirurško natančnost na nežnem steklu ali intenzivno vzdrževanje jeklenih konstrukcij, naša ekipa zagotavlja visokokakovostne rešitve z najučinkovitejšimi metodami dostopa.',
  ),
  services: {
    title: L('Our Services', 'Naše storitve'),
    items: [
      {
        title: L('Professional Window Cleaning', 'Profesionalno čiščenje oken'),
        text: L(
          'Maintaining the clarity and professional appearance of your building is essential. We provide crystal-clear window cleaning for:',
          'Ohranjanje jasnosti in profesionalnega videza vaše stavbe je ključno. Zagotavljamo kristalno čisto čiščenje oken za:',
        ),
        items: [
          L('High-rise office buildings and residential complexes.', 'Visoke poslovne stavbe in stanovanjske komplekse.'),
          L('Glass facades with complex architectural shapes.', 'Steklene fasade s kompleksnimi arhitekturnimi oblikami.'),
          L('Hard-to-reach skylights and glass roofs.', 'Težko dostopna strešna okna in steklene strehe.'),
        ],
        photos: ['height-cleaning-00', 'height-cleaning-01', 'height-cleaning-02'],
      },
      {
        title: L('Silicone Repairs & Waterproofing', 'Silikonska popravila in hidroizolacija'),
        text: L(
          'Weatherproofing is critical for the longevity of your structure. We specialize in the removal and professional re-application of silicone and joint sealants on:',
          'Vremenska zaščita je ključna za dolgo življenjsko dobo vaše konstrukcije. Specializirani smo za odstranjevanje in profesionalno ponovno nanašanje silikonskih in dilatacijskih tesnilnih mas na:',
        ),
        items: [
          {
            label: L('Window Perimeters:', 'Obodi oken:'),
            text: L(
              'Ensuring a perfect seal between glass and frame.',
              'Zagotavljanje popolnega tesnjenja med steklom in okvirjem.',
            ),
          },
          {
            label: L('Steel Panels & Cladding:', 'Jeklene plošče in obloge:'),
            text: L(
              'Preventing water ingress and protecting against corrosion in industrial environments.',
              'Preprečevanje vdora vode in zaščita pred korozijo v industrijskih okoljih.',
            ),
          },
        ],
        photos: ['height-cleaning-03', 'height-cleaning-04', 'height-cleaning-05'],
      },
      {
        title: L('Facade & Steel Surface Cleaning', 'Čiščenje fasad in jeklenih površin'),
        text: L(
          'Environmental pollutants, algae, and grime can damage your building’s exterior over time. Our cleaning services include:',
          'Okoljski onesnaževalci, alge in umazanija lahko sčasoma poškodujejo zunanjo podobo vaše stavbe. Naše storitve čiščenja vključujejo:',
        ),
        items: [
          L(
            'High-pressure and chemical cleaning for various facade materials.',
            'Visokotlačno in kemično čiščenje za različne fasadne materiale.',
          ),
          L(
            'Degreasing and dust removal from industrial steel panels and structures.',
            'Razmaščevanje in odstranjevanje prahu z industrijskih jeklenih plošč in konstrukcij.',
          ),
          L(
            'Pre-inspection cleaning to identify structural wear.',
            'Čiščenje pred pregledom za odkrivanje strukturne obrabe.',
          ),
        ],
        photos: ['height-cleaning-06', 'height-cleaning-07', 'height-cleaning-08'],
      },
    ],
  },
  howWeWork: {
    title: L('How We Work: The Right Tool for the Job', 'Kako delamo: pravo orodje za pravo delo'),
    text: L(
      'Every project is unique, which is why we don’t rely on just one method. We analyze your site to provide the safest and most cost-effective access solution:',
      'Vsak projekt je edinstven, zato se ne zanašamo le na eno metodo. Analiziramo vaše okolje, da zagotovimo najvarnejšo in stroškovno najučinkovitejšo rešitev dostopa:',
    ),
    items: [
      {
        label: L('Rope Access (Industrial Climbing):', 'Vrvni dostop (industrijsko plezanje):'),
        text: L(
          'Our certified rope technicians can access tight spaces and extreme heights where scaffolding or lifts are impossible. This method minimizes disruption to your daily operations and requires zero ground space.',
          'Naši certificirani vrvni tehniki lahko dostopajo do utesnjenih prostorov in ekstremnih višin, kjer so odri ali dvigala nemogoči. Ta metoda minimizira motnje vašega vsakodnevnega delovanja in ne zahteva prostora na tleh.',
        ),
      },
      {
        label: L('Lift Platforms (MEWPs):', 'Dvižne platforme (MEWP):'),
        text: L(
          'For projects where stability and heavy equipment are required, we utilize high-reach lift platforms (cherry pickers, scissor lifts) to ensure maximum efficiency and safety.',
          'Za projekte, kjer sta potrebni stabilnost in težka oprema, uporabljamo visokodosežne dvižne platforme (košare, škarjaste dvigalke), da zagotovimo maksimalno učinkovitost in varnost.',
        ),
      },
    ],
    photos: ['height-cleaning-09', 'height-cleaning-10', 'height-cleaning-11'],
  },
  whyChoose: {
    title: L('Why Choose Ropecess?', 'Zakaj izbrati Ropecess?'),
    items: [
      {
        label: L('Safety First:', 'Varnost na prvem mestu:'),
        text: L(
          'All work is performed according to strict safety standards, with fully certified technicians and modern, inspected equipment.',
          'Vsa dela se izvajajo v skladu s strogimi varnostnimi standardi, s popolnoma certificiranimi tehniki in sodobno, pregledano opremo.',
        ),
      },
      {
        label: L('Efficiency:', 'Učinkovitost:'),
        text: L(
          'By combining rope techniques and mechanical lifts, we reduce setup times and project costs.',
          'S kombinacijo vrvnih tehnik in mehanskih dvigal zmanjšamo čas postavitve in stroške projekta.',
        ),
      },
      {
        label: L('Versatility:', 'Vsestranskost:'),
        text: L(
          'From delicate glass to industrial steel, we have the expertise to handle various surfaces and environments.',
          'Od nežnega stekla do industrijskega jekla imamo strokovno znanje za obdelavo različnih površin in okolij.',
        ),
      },
    ],
    photos: ['height-cleaning-12', 'height-cleaning-13', 'height-cleaning-14'],
  },
}
