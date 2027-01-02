import type { ArtDay } from './sanity'

export const ART_HREF = '/creations/art'
export const ART_TITLE = 'Art'
export const ART_DESCRIPTION = 'Daily drawings.'

/** Wider than this and a drawing gets a two-column tile. A square one stays upright. */
const WIDE_FROM = 1.13

/** How many days ahead to look for an upright drawing that fills a gap. */
const LOOK_AHEAD = 2

export type ArtTile = { day: ArtDay; wide: boolean }

/**
 * Orders the tiles so that no row has a hole in it.
 *
 * A wide tile can't start in the last column. When one would, the next upright
 * drawing goes first; if there is none within `LOOK_AHEAD` days, the wide one is
 * cropped upright instead. Done here and not with `grid-auto-flow: dense`, which
 * would leave the keyboard following a different order from the one on screen.
 *
 * It fills groups of three columns. Two such groups make the six-column row, so
 * one order works on phones and computers.
 */
export function layOutTiles(days: ArtDay[]): ArtTile[] {
  const queue = days.map((day) => ({ day, wide: day.drawings[0].ratio > WIDE_FROM }))
  const tiles: ArtTile[] = []
  let column = 0

  while (queue.length) {
    if (queue[0].wide && column === 2) {
      const next = queue.findIndex((tile, i) => i > 0 && i <= LOOK_AHEAD && !tile.wide)
      tiles.push(next > 0 ? queue.splice(next, 1)[0] : { day: queue.shift()!.day, wide: false })
      column = 0
      continue
    }
    const tile = queue.shift()!
    tiles.push(tile)
    column = (column + (tile.wide ? 2 : 1)) % 3
  }

  return tiles
}

/** `date` is a plain calendar day, so it is read and written in one fixed zone. */
export function formatDay(date: string, month: 'short' | 'long'): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    month,
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  })
}
