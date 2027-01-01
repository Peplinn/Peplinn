/**
 * Plotted marks - this site's own icons.
 *
 * Every mark is a small statistical graphic built from grid-snapped bars, and
 * meaning is carried by the silhouette of the top edge rather than by pictorial
 * detail. A histogram is both a data object and pixel art, which is what lets one
 * idea serve both halves of the brief.
 *
 * The grammar, which anything added here must follow:
 *
 *   canvas       24x24 (fixed by Icon.astro, which supplies the viewBox)
 *   cell         2x2 units, giving a 12x12 cell grid
 *   live area    x/y 2 -> 22, matching mingcute's ~20x20 optical area so these
 *                sit at the same weight as the borrowed icons beside them
 *   baseline     y = 20 for bar forms; a shared baseline is what makes the set
 *                read as one family
 *   min feature  1 cell (2 units), equal to mingcute's effective stroke weight
 *   corner       rx="0.5" - square at 14px where you want square, visibly
 *                softened at 80px where it echoes the card radius ladder
 *   colour       currentColor only, so marks inherit
 *                text-muted-foreground -> hover:text-primary for free
 *
 * Draw each contiguous block as ONE rect, never as a string of single cells -
 * otherwise every cell rounds its own corners and a bar reads as a stack of beads.
 *
 * Rects are the default, but not a rule for its own sake: `series` strokes a
 * diagonal, because a grid of axis-aligned rects cannot draw one. Reach for a
 * stroke only when the shape genuinely needs it, and keep it on currentColor.
 *
 * Entries are raw SVG *inner* markup, with no wrapper and no viewBox. They must
 * also survive being pasted into a hand-built template string, as
 * ThemeProvider.astro does.
 */
export const CustomIcons = {
  /**
   * Three bars, varied heights: a distribution. Two cells wide, so it stays the
   * heaviest mark at 14px, where five one-cell bars thinned out to hairlines.
   */
  article:
    '<g fill="currentColor"><rect x="4" y="12" width="4" height="8" rx="0.5"/><rect x="10" y="4" width="4" height="16" rx="0.5"/><rect x="16" y="8" width="4" height="12" rx="0.5"/></g>',

  /**
   * Three plotted points rising left to right, joined by their trend line: a
   * progression, to be followed in order.
   *
   * The dots are the note mark made small, which is the one place the set
   * quotes itself - a series reads as several of the thing a note is one of. The
   * connector is the only stroked element in the set, because a diagonal is the
   * one shape the grid of rects genuinely cannot draw. It is painted first so
   * the points sit on top of it.
   */
  series:
    '<g fill="currentColor"><line x1="6" y1="16" x2="18" y2="8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4" y="14" width="4" height="4" rx="0.5"/><rect x="10" y="10" width="4" height="4" rx="0.5"/><rect x="16" y="6" width="4" height="4" rx="0.5"/></g>',

  /** One rise: a single step out of a sequence. */
  'series-part':
    '<g fill="currentColor"><rect x="6" y="14" width="6" height="6" rx="0.5"/><rect x="12" y="8" width="6" height="12" rx="0.5"/></g>',

  /**
   * A single square, floating clear of the baseline - a scatter point rather than
   * a measurement. The off-baseline position is what makes it unmistakable at
   * 14px against the bar forms. Ten units across: at six it was under 4px on
   * screen, and next to a separator dot it read as punctuation.
   */
  note: '<rect x="7" y="7" width="10" height="10" rx="0.5" fill="currentColor"/>',

  /**
   * Horizontal bars, descending: a series of issues. Rotated 90 degrees from the
   * writing marks so a section marker doesn't compete with them.
   */
  newsletter:
    '<g fill="currentColor"><rect x="4" y="6" width="16" height="2" rx="0.5"/><rect x="4" y="10" width="12" height="2" rx="0.5"/><rect x="4" y="14" width="8" height="2" rx="0.5"/></g>'
}
