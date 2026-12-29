// Contact page: where every "Request a quote" button leads. The form's own
// texts are in content/inquiry.mjs, the company's details in content/site.mjs.
import { L } from '../lib/html.mjs'

export const contact = {
  meta: {
    title: L(
      'Contact — Request a Quote for Work at Height | Ropecess',
      'Kontakt — povpraševanje za delo na višini | Ropecess',
    ),
    description: L(
      'Request a quote for rope access and work at height. Send Ropecess the scope, location and timing of your project, or call +386 40 231 311.',
      'Pošljite povpraševanje za vrvni dostop in delo na višini. Sporočite nam obseg, lokacijo in časovni okvir projekta ali pokličite +386 40 231 311.',
    ),
  },
  hero: {
    eyebrow: L('Contact', 'Kontakt'),
    title: L('Request a quote.', 'Pošljite povpraševanje.'),
    titleLines: { en: ['Request', 'a quote.'], sl: ['Pošljite', 'povpraševanje.'] },
    lead: L(
      'Send us the scope, location and timing of your project. We reply with a clear plan and a quote.',
      'Pošljite nam obseg, lokacijo in časovni okvir projekta. Odgovorimo z jasnim načrtom in ponudbo.',
    ),
  },
  direct: L('Or reach us directly', 'Ali nas pokličite oziroma nam pišite'),
  company: L('Company details', 'Podatki o podjetju'),
  formTitle: L('Your Inquiry', 'Vaše povpraševanje'),
  photo: 'steel-frame-technician',
}
