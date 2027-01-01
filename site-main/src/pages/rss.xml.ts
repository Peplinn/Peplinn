import type { APIRoute } from 'astro'
import rss from '@astrojs/rss'
import config from '@/site-config'

import { renderFeedMarkdown } from '../lib/markdown'
import { getSanityPosts } from '../lib/sanity'
import { postHref } from '../lib/sanity-helpers'
import { CACHE, cacheable } from '../lib/ssr'

// On demand, like the pages themselves, so a new post reaches subscribers without
// a redeploy.
export const prerender = false

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site ?? new URL(import.meta.env.SITE)
  const posts = await getSanityPosts()

  const response = await rss({
    trailingSlash: false,
    title: config.title,
    description: config.description ?? '',
    site: siteUrl,
    customData: `<language>${config.locale.lang}</language>`,
    items: await Promise.all(
      posts.map(async (post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.publishDate,
        link: postHref(post),
        categories: post.data.tags,
        content: await renderFeedMarkdown(post.body, siteUrl)
      }))
    )
  })

  cacheable(response.headers, CACHE.data)
  return response
}
