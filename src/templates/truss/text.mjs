// Text that only this Template sets: labels for its own devices and the
// places where a headline breaks into lines. Everything else comes from
// src/content/.
import { L } from '../../lib/html.mjs'

export const text = {
  /**
   * Where the two page headlines break. A headline in condensed capitals is a
   * poster: its lines are set, not left to the browser. Each list must join
   * back into the headline of the content file, or the headline is set as one
   * run of text (see lines() in parts.mjs).
   */
  homeTitleLines: { en: ['Rope access and', 'work at height for', 'industry, energy', 'and events.'] },
  servicesTitleLines: { en: ['Five services.', 'One crew at height.'] },
  /** On the sharing picture the Services headline shares the width with a photo. */
  servicesCardLines: { en: ['Five services.', 'One crew', 'at height.'] },

  facts: L('Ropecess at a glance', 'Ropecess na kratko'),
  serviceIndex: L('Services on this page', 'Storitve na tej strani'),
  photos: L('Photos', 'Fotografije'),
  widerEu: L('Wider EU', 'Širša EU'),
  close: L('Close', 'Zapri'),
}
