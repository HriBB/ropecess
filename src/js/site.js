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

// A photo that is still to load comes into focus when it arrives. One that is
// already there stays as it is.
for (const image of document.images) {
  if (!image.complete) image.addEventListener('load', () => image.classList.add('blur-up'), { once: true })
}
