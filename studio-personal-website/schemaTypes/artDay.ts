import {defineType, defineField, defineArrayMember} from 'sanity'

/**
 * One day of drawing, shown as one tile on /creations/art. The site merges two
 * entries with the same date, so adding a second one from a phone later in the
 * day is fine.
 */
export const artDay = defineType({
  name: 'artDay',
  title: 'Art',
  type: 'document',
  fields: [
    defineField({
      name: 'date',
      title: 'Day',
      type: 'date',
      // The local day. An ISO string would already say tomorrow in the evening.
      initialValue: () => new Date().toLocaleDateString('en-CA'),
      validation: r => r.required()
    }),

    defineField({
      name: 'drawings',
      title: 'Drawings',
      type: 'array',
      description:
        'The first one is shown in the grid; drag to change it. You can drop several pictures here at once.',
      options: {layout: 'grid'},
      validation: r => r.required().min(1),
      of: [
        defineArrayMember({
          name: 'drawing',
          title: 'Drawing',
          type: 'image',
          // Only the small preview. `exif` and `location` stay out on purpose: the dataset is public.
          options: {hotspot: true, accept: 'image/*', metadata: ['lqip']},
          fields: [
            defineField({
              name: 'alt',
              title: 'What it shows',
              type: 'string',
              description: 'A few words for people who cannot see it. Optional.'
            }),
            defineField({
              name: 'timelapse',
              title: 'Timelapse',
              type: 'file',
              description:
                'Optional MP4 of it being drawn. Short clips load best: the 30-second export, not the full length.',
              options: {accept: 'video/mp4,video/webm'}
            })
          ]
        })
      ]
    }),

    defineField({
      name: 'medium',
      title: 'Medium or tools',
      type: 'array',
      description: 'For example pencil, ink or tablet. Press Enter after each. Optional.',
      of: [{type: 'string'}],
      options: {layout: 'tags'}
    }),

    defineField({
      name: 'note',
      title: 'Note',
      type: 'text',
      rows: 2,
      description: 'A line or two about the day. Optional.'
    })
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {
    select: {date: 'date', note: 'note', media: 'drawings.0'},
    prepare: ({date, note, media}) => ({title: date || 'No day set', subtitle: note, media})
  }
})
