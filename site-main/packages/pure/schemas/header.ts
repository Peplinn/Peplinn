import { z } from 'astro/zod'

export const HeaderMenuSchema = () =>
  z
    .array(
      z.object({
        title: z.string(),
        link: z.string()
      })
    )
    .default([
      { title: 'Creations', link: '/creations' },
      { title: 'Writing', link: '/writing' },
      // { title: 'Visualizations', link: '/visualizations' },
      { title: 'About', link: '/about' }
    ])
    .describe('The header menu items for your site.')
