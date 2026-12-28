// Space Net page: the old site's text in both languages, carried over with
// its typos fixed. Space Net is a product line with a page of its own; it is
// not a Service and never appears on the homepage. The page is built in the
// next phase.
import { L } from '../lib/html.mjs'

export const spacenet = {
  meta: {
    title: L('Space Net', 'Space Net'),
    description: L(
      'The Space Net, a hand-woven creation made from thin ropes, is designed for levitation, meditation, and various whimsical activities in the sky.',
      'Space Net, ročno tkana stvaritev iz tankih vrvi, je namenjena lebdenju, meditaciji in raznim domišljijskim dejavnostim v zraku.',
    ),
  },
  hero: {
    title: L('Space Net', 'Space Net'),
    button: L('Buy or Rent', 'Kupite ali najemite'),
    photo: 'spacenet-making-of',
  },
  sections: {
    whatIs: {
      title: L('What is a Space Net?', 'Kaj je Space Net?'),
      text: [
        L(
          'The Space Net, a hand-woven creation made from thin ropes, is designed for levitation, meditation, and various whimsical activities in the sky.',
          'Space Net, ročno tkana stvaritev iz tankih vrvi, je namenjena lebdenju, meditaciji in raznim domišljijskim dejavnostim v zraku.',
        ),
      ],
    },
    howWeUse: {
      title: L('How we use a Space Net?', 'Kako uporabljamo Space Net?'),
      text: [
        L(
          'Our team crafts these nets and sets them up for different occasions. Sometimes they soar high in the air, other times they rest low to the ground, and often they are layered one above the other.',
          'Naša ekipa te mreže izdela in jih postavi za različne priložnosti. Včasih se dvignejo visoko v zrak, včasih počivajo nizko nad tlemi, pogosto pa so zložene ena nad drugo.',
        ),
      ],
    },
    howYouMightUse: {
      title: L('How you might use a Space Net?', 'Kako bi vi lahko uporabili Space Net?'),
      text: [
        L(
          'It is perfect to set up a chill area on festival, event, or any other special occasion. Or even just for fun! We can enhance the setup with UV and LED lighting to make it stand out beautifully at night.',
          'Idealna je za postavitev sprostitvenega kotička na festivalu, dogodku ali kateri koli drugi posebni priložnosti. Ali pa kar za zabavo! Postavitev lahko nadgradimo z UV- in LED-osvetlitvijo, da ponoči čudovito izstopa.',
        ),
      ],
    },
    floating: {
      title: L('Floating above the ground', 'Lebdenje nad tlemi'),
      text: [
        L(
          'Experience the thrill of floating like never before with a Space Net! This innovative setup transforms your outdoor adventures, offering a unique blend of levitation and fun.',
          'Doživite vznemirjenje lebdenja kot še nikoli prej s Space Netom! Ta inovativna postavitev preoblikuje vaše pustolovščine na prostem in ponuja edinstveno mešanico lebdenja in zabave.',
        ),
        L(
          'Designed for both beginners and seasoned chill-seeking adventurers, a Space Net provides a safe and exhilarating way to relax in a gravity-defying way above the ground.',
          'Zasnovan tako za začetnike kot za izkušene iskalce sproščanja, Space Net ponuja varen in navdušujoč način za sprostitev nad tlemi, ki kljubuje gravitaciji.',
        ),
      ],
    },
    events: {
      title: L('Perfect for events and festivals', 'Popolna za dogodke in festivale'),
      text: [
        L(
          'Imagine setting up a stunning display at your next event or festival, where participants can float above the ground, challenge themselves, and enjoy a captivating atmosphere.',
          'Predstavljajte si osupljivo postavitev na vašem naslednjem dogodku ali festivalu, kjer lahko udeleženci lebdijo nad tlemi, se izzovejo in uživajo v očarljivi atmosferi.',
        ),
        L(
          'With customizable options for LED and UV lighting, the Space Net creates an enchanting visual experience, especially at night. Whether for a special occasion, team-building event, or just for fun, renting or purchasing a Space Net will elevate your gatherings and leave lasting memories.',
          'Z možnostjo prilagoditve LED- in UV-osvetlitve Space Net ustvari čarobno vizualno izkušnjo, še posebej ponoči. Bodisi za posebno priložnost, team-building dogodek ali preprosto za zabavo, najem ali nakup Space Neta bo dvignil vaše druženje in pustil trajne spomine.',
        ),
        L('Don’t miss out on this extraordinary adventure!', 'Ne zamudite te izjemne pustolovščine!'),
      ],
    },
    rentOrBuy: {
      title: L('Rent or buy a Space Net?', 'Najemite ali kupite Space Net?'),
      text: [
        L(
          'If you are interested in having one of these nets, feel free to reach out! We can install them at your festival, event, or any special occasion, or even just for fun.',
          'Če vas zanima ena od teh mrež, nas kontaktirajte! Lahko jih namestimo na vašem festivalu, dogodku ali kateri koli posebni priložnosti, ali pa kar za zabavo.',
        ),
        L(
          'We can enhance the setup with UV and LED lighting to make it stand out beautifully at night.',
          'Postavitev lahko nadgradimo z UV- in LED-osvetlitvijo, da ponoči čudovito izstopa.',
        ),
        L('Please, fill out the form below.', 'Prosimo, izpolnite spodnji obrazec.'),
      ],
    },
  },
  /** Alt texts of the pictures the old page showed, by photo key. */
  photos: {
    'spacenet-chillout-people': L('People chilling on a Space Net', 'Ljudje se sproščajo na Space Netu'),
    'spacenet-making-of-04': L('Crafting a Space Net', 'Izdelava Space Neta'),
    'spacenet-two-at-night': L('Space Net with neon glow', 'Space Net z neonskim sijajem'),
    'spacenet-chillout-from-below': L('Space Net chillout', 'Sproščanje na Space Netu'),
    'spacenet-chillout-festival': L(
      'People chilling on a Space Net on a festival',
      'Ljudje se sproščajo na Space Netu na festivalu',
    ),
    'spacenet-making-of-02': L('Crafting a Space Net next to a lake', 'Izdelava Space Neta ob jezeru'),
    'spacenet-making-of': L('Making of Space Net', 'Izdelava Space Neta'),
  },
  form: {
    name: L('Name', 'Ime'),
    email: L('Email', 'E-pošta'),
    message: L('Message', 'Sporočilo'),
    button: L('Submit', 'Pošlji'),
    error: L('Form contains errors', 'Obrazec vsebuje napake'),
    success: L(
      'Thank you for your inquiry. We will get back to you as soon as possible.',
      'Hvala za vaše povpraševanje. Odgovorili vam bomo v najkrajšem možnem času.',
    ),
  },
}
