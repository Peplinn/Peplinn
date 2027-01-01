import {defineType, defineField} from 'sanity'
import {baseContentFields} from './fields/baseContent'

/**
 * Called "Series" everywhere people see it. `name` stays `guide` because Sanity
 * stores it on every document: change it and the saved ones drop out of the studio.
 *
 * A series is an index document: a brief description of a topic followed by an
 * ordered list of parts. It is a separate document type rather than a third
 * `blogPost.type` value because it is structurally different - it has children
 * and lives under its own URL (/series/<slug>) - not just presented differently.
 * Folding it into `blogPost` would need a field hidden unless `type === 'guide'`,
 * and Sanity keeps data in hidden fields, so reclassifying a series later would
 * silently orphan its parts.
 */
export const guide = defineType({
  name: 'guide',
  title: 'Series',
  type: 'document',
  fields: [
    ...baseContentFields,

    // Same shape as blogPost's, so a series gets a cover on the writing grid like
    // anything else rather than always falling back to its mark panel.
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        {name: 'alt', type: 'string', title: 'Alt text'},
        {name: 'color', type: 'string', title: 'Primary color'}
      ]
    }),

    defineField({
      name: 'publishedAt',
      type: 'datetime',
      validation: r => r.required()
    }),

    defineField({
      name: 'tags',
      type: 'array',
      description: 'Pick from existing tags, or create a new one from the same field.',
      of: [{type: 'reference', to: [{type: 'tag'}]}]
    }),

    defineField({
      name: 'sections',
      title: 'Parts',
      type: 'array',
      description: 'The parts of the series, in the order readers should follow them.',
      of: [{type: 'reference', to: [{type: 'guidePost'}]}],
      validation: r =>
        r.custom(async (sections, context) => {
          const refs = (sections ?? [])
            .map((s: {_ref?: string}) => s._ref)
            .filter((ref: unknown): ref is string => typeof ref === 'string')
          if (!refs.length) return true

          const client = context.getClient({apiVersion: '2024-01-01'})
          const currentId = (context.document?._id as string | undefined)?.replace(
            /^drafts\./,
            ''
          )

          // A part used by two series breaks which series "owns" its URL. This is
          // only a warning, not a hard error, since nothing on the site actually
          // enforces single ownership yet.
          const clashing: string[] = await client.fetch(
            `*[_type == "guide" && _id != $currentId && !(_id in path("drafts.**")) && count((sections[]._ref)[@ in $refs]) > 0].title`,
            {refs, currentId}
          )

          return clashing.length > 0
            ? `Already used in: ${clashing.join(', ')} - a part should belong to one series.`
            : true
        }).warning()
    })
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}]
    }
  ],
  preview: {
    select: {title: 'title', parts: 'sections'},
    prepare: ({title, parts}) => ({
      title,
      subtitle: `${parts?.length ?? 0} part${parts?.length === 1 ? '' : 's'}`
    })
  }
})
