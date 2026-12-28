# Font masters in the repo, subset to WOFF2 at build time

`assets/fonts/` holds the full, open-licence TTF of every typeface a Template uses, with its licence. A Template declares the faces it sets text in, and the build (`src/lib/fonts.mjs`) cuts each one down to the characters the site uses, pins or narrows its variation axes, writes one WOFF2 under a hashed name, and adds a fallback face: a system font resized to the same proportions. We chose this so that a face is one file holding exactly English, Slovenian and the German, Dutch and French letters of names, and so that text does not move when the web font arrives.

## Considered Options

- **Google Fonts or another font CDN.** A request to a third party on every visit: slower, and in Germany a privacy problem in its own right.
- **Fontsource packages.** Self-hosted, but each face comes split by script: č, š and ž sit in a second file that every page would fetch for the footer's address alone.
- **Subset WOFF2 files committed to the repo**, made by hand. They drift from the settings that made them, and a new character in the copy means redoing them outside the build.

## Consequences

- A character outside the list in `fonts.mjs` is drawn in the fallback font. Add it to `GLYPHS` when copy needs it; arrows and icons are inline SVG, not font characters.
- Every built file is given internal names of its own. Two faces cut from one master (a condensed headline face and a text face, say) otherwise share a PostScript name, and Chrome on macOS then sometimes draws one in place of the other.
- The fallback is measured on ordinary lower-case text. A face used in capitals or at one large size may need its `adjust` tuned until the headline breaks into the same lines with and without the web font.
- When the owner has picked a Template, the typefaces of the other two leave `assets/fonts/`.
