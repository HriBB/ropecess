// The Inquiry forms: a Contact Inquiry on the Contact page and a Space Net
// Inquiry on the Space Net page (see CONTEXT.md). The form on the page
// (pages/form.mjs) and the function that receives it
// (netlify/functions/inquiry.mjs) both read their texts and their limits from
// here, so the two cannot drift apart.
import { L } from '../lib/html.mjs'

/**
 * The fields, in the order the form shows them.
 *   type, autocomplete   as in HTML
 *   required             the Inquiry is not sent without it
 *   max                  longest value accepted, in characters
 */
export const FIELDS = {
  name: { label: L('Name', 'Ime in priimek'), type: 'text', autocomplete: 'name', required: true, max: 120 },
  company: { label: L('Company', 'Podjetje'), type: 'text', autocomplete: 'organization', max: 160 },
  email: { label: L('Email', 'E-pošta'), type: 'email', autocomplete: 'email', required: true, max: 254 },
  phone: { label: L('Phone', 'Telefon'), type: 'tel', autocomplete: 'tel', max: 40 },
  /** Its label and hint depend on the kind of Inquiry: see KINDS. */
  message: { textarea: true, required: true, max: 5000 },
}

/**
 * The two kinds of Inquiry.
 *   page      key in PAGES of the page the form is on
 *   fields    which of FIELDS it asks for
 *   subject   of the email the company receives, in English as before
 *   to        the environment variable naming who receives it (site.email when it is not set)
 */
export const KINDS = {
  contact: {
    page: 'contact',
    fields: ['name', 'company', 'email', 'phone', 'message'],
    subject: (name) => `New contact inquiry from ${name}`,
    to: 'CONTACT_EMAIL_TO',
    message: {
      label: L('Project details', 'Podatki o projektu'),
      hint: L(
        'Scope, location and timing help us answer with a plan and a quote.',
        'Obseg, lokacija in časovni okvir nam pomagajo pripraviti načrt in ponudbo.',
      ),
    },
  },
  spacenet: {
    page: 'spacenet',
    fields: ['name', 'email', 'phone', 'message'],
    subject: (name) => `New Space Net inquiry from ${name}`,
    to: 'SPACENET_EMAIL_TO',
    message: {
      label: L('Your event or idea', 'Vaš dogodek ali zamisel'),
      hint: L(
        'Date, place, and whether you would like to rent or buy.',
        'Datum, kraj in ali želite Space Net najeti ali kupiti.',
      ),
    },
  },
}

/** The id of the note a page shows after an Inquiry was sent without scripts: <page>#inquiry-sent. */
export const SENT_ID = 'inquiry-sent'

/**
 * The name of a field people never see and so leave empty; a program that
 * fills in every field gives itself away. The name is one no browser fills
 * in by itself.
 */
export const TRAP = 'reference'

export const inquiry = {
  optional: L('optional', 'neobvezno'),
  submit: L('Send Inquiry', 'Pošlji povpraševanje'),
  sending: L('Sending …', 'Pošiljanje …'),
  sent: {
    title: L('Inquiry sent.', 'Povpraševanje je poslano.'),
    text: L(
      'Thank you. We will get back to you as soon as possible.',
      'Hvala. Odgovorili vam bomo v najkrajšem možnem času.',
    ),
  },
  invalid: L(
    'Please check the marked fields and send again.',
    'Preverite označena polja in pošljite znova.',
  ),
  failed: L(
    'Your Inquiry could not be sent. Please try again, or reach us by phone or email.',
    'Povpraševanja ni bilo mogoče poslati. Poskusite znova ali nas pokličite oziroma nam pišite.',
  ),
  /** Under the button; the link's text follows it. */
  privacy: L(
    'We use your details only to answer your Inquiry.',
    'Vaše podatke uporabimo samo za odgovor na povpraševanje.',
  ),
  privacyLink: L('Privacy notice', 'Obvestilo o zasebnosti'),
  /** A field kept out of sight that people leave empty; its label is for the rare screen that shows it. */
  trap: L('Leave this field empty', 'To polje pustite prazno'),

  /**
   * The page the function answers with when a form arrives without the
   * script's token (a browser without scripts): the same fields, to send again.
   */
  confirm: {
    title: L('Check and send your Inquiry', 'Preverite in pošljite povpraševanje'),
    text: L(
      'Your browser sent the form without scripts, so we ask you to confirm it once. Check your details and send.',
      'Vaš brskalnik je obrazec poslal brez skriptov, zato vas prosimo za še eno potrditev. Preverite podatke in pošljite.',
    ),
    wait: L(
      'That was quick. Please send once more.',
      'To je bilo hitro. Prosimo, pošljite še enkrat.',
    ),
    back: L('Back to the page', 'Nazaj na stran'),
  },
}
