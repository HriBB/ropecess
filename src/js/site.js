// The site's only script. The pages work without it: the mobile menu is a
// native popover, opened and closed by the browser.

// Close an open menu when one of its links is followed. A link to a section of
// the same page would otherwise leave the menu covering that section.
for (const menu of document.querySelectorAll('[popover][data-menu]')) {
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.hidePopover()
  })
}
