// Contact page: the old site's text in both languages. The page and its
// Inquiry form are built in the next phase.
import { L } from '../lib/html.mjs'

export const contact = {
  meta: {
    title: L('Contact Us', 'Kontakt'),
    description: L(
      'Get in touch with Ropecess to discuss your project requirements. Our team is here to help you with your construction and access needs.',
      'Stopite v stik z Ropecess in se pogovorite o zahtevah vašega projekta. Naša ekipa vam je na voljo za vaše gradbene in dostopne potrebe.',
    ),
  },
  hero: { title: L('Contact Us', 'Kontakt') },
  form: {
    name: L('Name', 'Ime'),
    email: L('Email', 'E-pošta'),
    message: L('Message', 'Sporočilo'),
    button: L('Send Message', 'Pošlji sporočilo'),
    error: L('Form contains errors', 'Obrazec vsebuje napake'),
    success: L(
      'Thank you for your inquiry. We will get back to you as soon as possible.',
      'Hvala za vaše povpraševanje. Odgovorili vam bomo v najkrajšem možnem času.',
    ),
  },
}
