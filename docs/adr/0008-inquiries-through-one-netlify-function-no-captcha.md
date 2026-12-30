# Inquiries through one Netlify Function, kept clean without a CAPTCHA

Both Inquiry forms post to one function, `netlify/functions/inquiry.mjs` at `/api/inquiry`, which checks the Inquiry and sends it to the company as an email over SMTP (nodemailer, with the same `EMAIL_*` variables the old site used). It is the only code of the site that runs on a server. We chose a function of our own over a hosted form service to keep control of the email (subject, reply-to, recipient per kind of Inquiry), of the answers in both languages, and of what is stored: nothing, the Inquiry exists only as the email.

Programs are kept out in layers, none of which a visitor sees:

1. a field kept off the screen, which only a program fills in;
2. a token the function issued at least three seconds earlier, so a program that posts the form the moment it finds it is turned away;
3. the fields are checked again in the function;
4. a rate limit per address (`rateLimit` in the function's config);
5. a form posted from another site is refused.

The form is plain HTML and works without scripts: the function then answers with a page that shows the Inquiry once more to confirm, which is what gives a script-less browser its token. With `src/js/inquiry.js` the same exchange happens in place.

## Considered Options

- **Netlify Forms.** Less code, but submissions are stored with Netlify, the free tier is capped, and subject, reply-to and the bilingual answers are theirs to shape, not ours.
- **reCAPTCHA v3**, as the old site had. A third-party script on every page with a form: it costs Lighthouse points, sets cookies, and in Germany needs consent.
- **Cloudflare Turnstile.** Lighter, and the fallback if spam gets through the layers above: loaded on first touch of the form, verified in the same function. Not needed until then.
- **A transactional email API** (Resend, Postmark). Another account and key for a few emails a month; SMTP with the mailbox the company already has does the same.

## Consequences

- The function needs the `EMAIL_*` variables in the Netlify UI. Without them it answers "could not be sent" and the page tells the visitor to phone or write: an Inquiry is never dropped silently.
- A Deploy Preview sends real emails too, with `[Preview]` in front of the subject.
- The token's signing key is derived from `EMAIL_PASSWORD` unless `INQUIRY_SECRET` is set, so changing the mailbox password invalidates the tokens of forms open at that moment; their script simply asks for a new one.
- `scripts/serve.mjs` runs the function locally the way Netlify does, and the tests collect Inquiries in a file (`INQUIRY_OUTBOX`) instead of sending them.
