// Space Net page. Space Net is a product line with a page of its own: nets
// the team weaves by hand and sets up at festivals and events, to rent or to
// buy. It is not a Service and never appears on the homepage.
//
// Every statement comes from the old site's Space Net copy, tightened and
// said once: no sizes, no load ratings, no prices, no event or client names.
// The form's own texts are in content/inquiry.mjs (the kind 'spacenet').
import { L } from '../lib/html.mjs'

export const spacenet = {
  meta: {
    title: L(
      'Space Net — Hand-Woven Nets for Festivals and Events | Ropecess',
      'Space Net — ročno tkane mreže za festivale in dogodke | Ropecess',
    ),
    description: L(
      'A Space Net is a net woven by hand from thin ropes, for floating and relaxing above the ground. Rent or buy one for your festival or event, with UV and LED lighting.',
      'Space Net je mreža, ročno tkana iz tankih vrvi, za lebdenje in sproščanje nad tlemi. Najemite ga ali kupite za svoj festival ali dogodek, tudi z UV- in LED-osvetlitvijo.',
    ),
  },

  hero: {
    eyebrow: L('Hand-woven nets for festivals and events', 'Ročno tkane mreže za festivale in dogodke'),
    title: L('Space Net', 'Space Net'),
    button: L('Buy or rent', 'Kupite ali najemite'),
    // A net under UV light: the opening photo shows no one's face.
    photo: 'spacenet-neon-glow',
  },

  what: {
    eyebrow: L('What is a Space Net?', 'Kaj je Space Net?'),
    title: L('Woven by hand. Made for floating.', 'Ročno tkan. Narejen za lebdenje.'),
    text: [
      L(
        'A Space Net is a net woven by hand from thin ropes and stretched above the ground. It is made for floating, for meditation, and for whatever else comes to mind once you are up in the air.',
        'Space Net je mreža, ročno tkana iz tankih vrvi in napeta nad tlemi. Namenjena je lebdenju, meditaciji in vsemu, kar vam pade na misel, ko ste enkrat v zraku.',
      ),
      L(
        'It suits first-timers and seasoned chill-seekers alike: a safe, exhilarating way to relax above the ground.',
        'Primeren je za začetnike in za izkušene iskalce sprostitve: varen in vznemirljiv način sproščanja nad tlemi.',
      ),
    ],
    photos: ['spacenet-making-of', 'spacenet-making-of-04'],
  },

  /** How the team sets the nets up. `when` is the old copy's own "sometimes … other times … often". */
  ways: {
    eyebrow: L('How we use it', 'Kako ga uporabljamo'),
    title: L('Set up to suit the occasion.', 'Postavljen po meri dogodka.'),
    text: L(
      'Our team weaves the nets and sets them up for all kinds of occasions.',
      'Naša ekipa mreže stke in jih postavi za najrazličnejše priložnosti.',
    ),
    items: [
      { when: L('Sometimes', 'Včasih'), what: L('High in the air', 'Visoko v zraku') },
      { when: L('Sometimes', 'Včasih'), what: L('Low to the ground', 'Nizko nad tlemi') },
      { when: L('Often', 'Pogosto'), what: L('One above the other', 'Ena nad drugo') },
    ],
    photos: ['spacenet-chillout-from-below', 'spacenet-big-triangle'],
  },

  night: {
    eyebrow: L('After dark', 'Po temi'),
    title: L('Lit to glow at night.', 'Ponoči zažari.'),
    text: L(
      'With UV and LED lighting, chosen to suit your event, a Space Net stands out beautifully after dark.',
      'Z UV- in LED-osvetlitvijo, prilagojeno vašemu dogodku, Space Net ponoči čudovito izstopa.',
    ),
    photo: 'spacenet-neon-glow-closeup',
    photos: ['spacenet-neon-glow-next', 'spacenet-two-at-night'],
  },

  events: {
    eyebrow: L('How you might use it', 'Kako ga lahko uporabite vi'),
    title: L('Made for festivals and events.', 'Narejen za festivale in dogodke.'),
    text: L(
      'A Space Net makes a chill-out area your guests remember: a place to float above the ground, to challenge themselves and to take in the atmosphere.',
      'Space Net je sprostitveni kotiček, ki si ga gostje zapomnijo: prostor, kjer lebdijo nad tlemi, se preizkusijo in uživajo v vzdušju.',
    ),
    items: [
      L('Festivals', 'Festivali'),
      L('Events and special occasions', 'Dogodki in posebne priložnosti'),
      L('Team-building days', 'Team-building dogodki'),
      L('Or simply for fun', 'Ali kar za zabavo'),
    ],
    photo: 'spacenet-chillout-festival',
  },

  /** The section the hero's button jumps to: it holds the Space Net Inquiry form. */
  rent: {
    id: 'rent-or-buy',
    eyebrow: L('Rent or buy', 'Najem ali nakup'),
    title: L('A Space Net for your event?', 'Space Net za vaš dogodek?'),
    text: [
      L(
        'Tell us about your festival, event or occasion. We set the net up on site and, if you like, light it with UV and LED.',
        'Povejte nam kaj o svojem festivalu, dogodku ali priložnosti. Mrežo postavimo na kraju samem in jo po želji osvetlimo z UV- in LED-lučmi.',
      ),
      L('Rent one for the occasion, or buy one of your own.', 'Najemite ga za priložnost ali kupite svojega.'),
    ],
    direct: L('Or reach us directly', 'Ali nas pokličite oziroma nam pišite'),
    formTitle: L('Your Space Net Inquiry', 'Vaše povpraševanje za Space Net'),
  },
}
