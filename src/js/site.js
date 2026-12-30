// The site's only script. The pages work without it: the mobile menu is a
// native popover, opened and closed by the browser, and a photo that loads
// simply takes the place of its placeholder.

// Close an open menu when one of its links is followed. A link to a section of
// the same page would otherwise leave the menu covering that section.
for (const menu of document.querySelectorAll('[popover][data-menu]')) {
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.hidePopover()
  })
}

// A photo that is still to load keeps out of sight until its whole file is
// there, so that it does not draw itself strip by strip over its placeholder.
// Then it comes into focus. One that is already there stays as it is.
for (const image of document.querySelectorAll("img[class*='lq-']")) {
  if (image.complete) continue
  image.classList.add('lq-wait')
  image.addEventListener(
    'load',
    () => {
      image.classList.remove('lq-wait')
      // A file that took no time, as one from the browser's cache, just appears.
      const fetched = performance.getEntriesByName(image.currentSrc).at(-1)
      if (!fetched || fetched.duration > 150) image.classList.add('blur-up')
    },
    { once: true },
  )
  image.addEventListener('error', () => image.classList.remove('lq-wait'), { once: true })
}
