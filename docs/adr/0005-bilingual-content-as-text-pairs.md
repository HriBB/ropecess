# Bilingual content as text pairs in content files, no CMS or i18n library

Every piece of text is an `L(en, sl)` pair in a file under `src/content/`, and each page is rendered once per language (English at the root path, Slovenian under `/sl`). We chose this over an i18n library, translation files keyed by id, or a CMS: the site is six pages, content rarely changes, the developer is the content editor, and keeping both languages side by side makes a missing or drifting translation visible where it is written.

A pair may be written with English only. Rendering a page in a language its text does not have fails the build (`pick()` in `src/lib/html.mjs`), so an untranslated page can never go out half in English.

## Considered Options

- **One `data = { en, sl }` object per route file**, as the React app had. Dropped with the app; it also kept the two languages of a sentence a screen apart.
- **A headless CMS.** No non-developer edits the site, so it would add an account, an API and a build dependency for nobody.

## Consequences

Adding a language touches every content file. Acceptable at this size.
