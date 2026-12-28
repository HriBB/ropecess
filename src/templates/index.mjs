// The Templates: complete candidate designs for the site, built from the same
// content so the owner can compare them and pick one (see CONTEXT.md).
//
// A Template is a folder here with an index.mjs whose default export is:
//
//   id           folder name, also used in file names
//   name         what the Preview Launcher calls it
//   summary      one sentence on its character, for the Preview Launcher
//   stylesheet   path of its Tailwind entry file, from the repo root
//   themeColor   colour of the browser's interface around the page
//   fonts        URLs of the font files the first screen needs; preloaded
//   pages        { home, services, … }: (context) => { body, preload?, bodyClass? }
//   stub         (context) => { body } for a page of PAGES the Template does not design yet
//
// `context` is what build.mjs hands every page: see renderPage() there.
export const templates = []
