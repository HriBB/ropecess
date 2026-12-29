# Photo masters in the repo, responsive variants made at build time

`assets/photos/` holds one master JPEG per curated photo (upright, at most 2000 px, metadata stripped). Pages ask for a photo by key at the shape and widths their layout draws it, and the build makes exactly those WebP files with sharp (`src/lib/images.mjs`), each under a name that carries a hash of everything that shaped it. We chose this so that a crop or a width is one line in a template, no generated file is ever stale or unused, and `/img/*` can be cached for a year.

## Considered Options

- **vite-imagetools presets** (`?hero`, `?thumb`), as the React app had. Dropped with Vite; presets also fixed the shapes ahead of the layouts.
- **Generated WebP files and an `images.json` committed to the repo**, made by a script run by hand. Keeps sharp out of the deploy, but the files drift from the script that made them and every size change is a large binary diff.
- **A runtime image CDN** (Netlify Image CDN). The picture set is small and static; this would tie the pictures to the host.

## Consequences

- A build with an empty cache encodes every variant, which takes some seconds. The cache is `node_modules/.cache/ropecess-img`, which Netlify keeps between builds.
- The originals (the owner's folder `files/`, not in git) are needed only to import a new photo or re-crop one: `scripts/import-photos.mjs`. Phone photos carry GPS coordinates; the import strips them, so originals must never be copied into the repo by hand.
- A master is public the moment it is committed, whether a page uses it or not. So the check happens at import, at full size: no other company's name or logo (crane hire, lift rental, a sign on the building or right beside the work, a name on clothing), no festival stage artwork, nobody without a helmet. A name that can be cropped away is cropped in the import script; otherwise the photo is left out.
