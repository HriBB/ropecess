// The privacy notice: what the site does with personal data, for the people
// who send an Inquiry or just visit. It describes this site as it is built:
// change it when a form field, the hosting, the analytics or the mail delivery
// changes. The controller's own details come from content/site.mjs.
//
// The paragraph on how long Inquiries are kept states a criterion, not a
// period: the owner has not fixed one.
import { L } from '../lib/html.mjs'

export const privacy = {
  meta: {
    title: L('Privacy Notice | Ropecess', 'Obvestilo o zasebnosti | Ropecess'),
    description: L(
      'How Ropecess handles personal data: what the Inquiry forms collect, what the website measures, and your rights under the GDPR.',
      'Kako Ropecess ravna z osebnimi podatki: kaj zbirata obrazca za povpraševanje, kaj meri spletna stran in katere pravice imate po GDPR.',
    ),
  },
  eyebrow: L('Legal', 'Pravno'),
  title: L('Privacy notice', 'Obvestilo o zasebnosti'),
  /** The day the notice last changed. */
  updated: { date: '2026-12-29', label: L('Last updated', 'Zadnja sprememba') },
  intro: L(
    'This notice explains which personal data this website processes, why, and what rights you have. It is short because the site collects little.',
    'To obvestilo pojasnjuje, katere osebne podatke obdeluje ta spletna stran, zakaj in katere pravice imate. Kratko je, ker stran zbira malo podatkov.',
  ),
  /** The first section names the company from content/site.mjs after this sentence. */
  controller: {
    title: L('Who is responsible', 'Upravljavec'),
    text: L('The controller of your personal data is:', 'Upravljavec vaših osebnih podatkov je:'),
  },
  sections: [
    {
      title: L('Inquiries', 'Povpraševanja'),
      paragraphs: [
        L(
          'When you send an Inquiry through a form on this site, we receive what you enter: your name, your email address and your message and, if you give them, your company and phone number.',
          'Ko prek obrazca na tej strani pošljete povpraševanje, prejmemo podatke, ki jih vpišete: ime in priimek, e-poštni naslov in sporočilo ter, če ju navedete, podjetje in telefonsko številko.',
        ),
        L(
          'We use these details to answer your Inquiry and to prepare a quote. The legal basis is Article 6(1)(b) GDPR: steps taken at your request before a contract is concluded. The same applies when you call or write to us directly.',
          'Podatke uporabimo za odgovor na povpraševanje in pripravo ponudbe. Pravna podlaga je člen 6(1)(b) GDPR: ukrepi na vašo zahtevo pred sklenitvijo pogodbe. Enako velja, če nas pokličete ali nam pišete neposredno.',
        ),
        L(
          'An Inquiry reaches us as an email. The website itself keeps no copy of it.',
          'Povpraševanje prejmemo kot e-poštno sporočilo. Spletna stran sama ne hrani njegove kopije.',
        ),
        L(
          'We keep Inquiries for as long as we need them to answer you and to carry out any work that follows, and after that only where the law requires records to be kept.',
          'Povpraševanja hranimo toliko časa, kolikor je potrebno za odgovor in izvedbo morebitnega dela, ki sledi, nato pa le, kadar hrambo evidenc zahteva zakon.',
        ),
      ],
    },
    {
      title: L('Visiting the website', 'Obisk spletne strani'),
      paragraphs: [
        L(
          'This site sets no cookies and loads nothing from third parties: its fonts and pictures come from our own address.',
          'Ta stran ne nastavlja piškotkov in ne nalaga vsebin tretjih oseb: pisave in slike prihajajo z našega naslova.',
        ),
        L(
          'To deliver the pages, our hosting provider processes the technical data every browser sends, such as the IP address, and keeps server logs for a limited time. The legal basis is Article 6(1)(f) GDPR: our legitimate interest in running a secure and reliable website.',
          'Za prikaz strani naš ponudnik gostovanja obdeluje tehnične podatke, ki jih pošlje vsak brskalnik, na primer naslov IP, in omejen čas hrani strežniške dnevnike. Pravna podlaga je člen 6(1)(f) GDPR: naš zakoniti interes za varno in zanesljivo delovanje spletne strani.',
        ),
      ],
    },
    {
      title: L('Visitor statistics', 'Statistika obiska'),
      paragraphs: [
        L(
          'We count visits with a self-hosted installation of Plausible Analytics. It sets no cookies and stores no IP addresses or other personal data, and it builds no profiles: we see totals only, such as how often a page was opened.',
          'Obiske štejemo z lastno namestitvijo orodja Plausible Analytics. To ne nastavlja piškotkov, ne hrani naslovov IP ali drugih osebnih podatkov in ne ustvarja profilov: vidimo le seštevke, na primer kolikokrat je bila stran odprta.',
        ),
      ],
    },
    {
      title: L('Who receives the data', 'Kdo prejme podatke'),
      paragraphs: [
        L(
          'We do not sell personal data and do not pass it on for advertising. It is processed on our behalf only by the providers we need to run this website and our mailbox: the website host (Netlify, Inc., USA) and our email provider. Where this involves a transfer outside the EU, it takes place under the safeguards the GDPR provides for such transfers.',
          'Osebnih podatkov ne prodajamo in jih ne posredujemo za oglaševanje. V našem imenu jih obdelujejo le ponudniki, ki jih potrebujemo za delovanje spletne strani in e-pošte: ponudnik gostovanja (Netlify, Inc., ZDA) in naš ponudnik e-pošte. Kadar to pomeni prenos podatkov zunaj EU, poteka z zaščitnimi ukrepi, ki jih za takšne prenose določa GDPR.',
        ),
      ],
    },
    {
      title: L('Your rights', 'Vaše pravice'),
      paragraphs: [
        L(
          'You may ask us for access to your personal data, for its correction or erasure, for the restriction of its processing and for a copy in a portable format, and you may object to processing that rests on a legitimate interest. Write to us at the address above.',
          'Od nas lahko zahtevate dostop do svojih osebnih podatkov, njihov popravek ali izbris, omejitev obdelave in kopijo v prenosljivi obliki ter ugovarjate obdelavi, ki temelji na zakonitem interesu. Pišite nam na zgornji naslov.',
        ),
        L(
          'You also have the right to lodge a complaint with a supervisory authority. In Slovenia this is the Information Commissioner (Informacijski pooblaščenec, ip-rs.si).',
          'Pravico imate tudi vložiti pritožbo pri nadzornem organu. V Sloveniji je to Informacijski pooblaščenec (ip-rs.si).',
        ),
      ],
    },
  ],
}
