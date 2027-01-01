import {defineType} from 'sanity'
import {baseContentFields} from './fields/baseContent'

/**
 * One part of a series (`name` keeps its original wording; see guide.ts).
 * Deliberately minimal - title, slug, description, content - and deliberately has
 * no reference back to its parent: the series holds an ordered array of references
 * down to its parts, so a part's position is read off that array rather than stored
 * on the part itself. See guide.ts for why parent-points-down was the choice.
 *
 * A part is never listed on its own - only reachable through the series that
 * references it, at /series/<series>/<part>.
 */
export const guidePost = defineType({
  name: 'guidePost',
  title: 'Series part',
  type: 'document',
  fields: [...baseContentFields],
  preview: {
    select: {title: 'title', subtitle: 'description'}
  }
})
