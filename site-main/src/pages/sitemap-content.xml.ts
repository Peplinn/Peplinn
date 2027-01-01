import type { APIRoute } from 'astro'

import { getSeriesBySlug, getNewsletterIssues, getPostList } from '../lib/sanity'
import { getSanityTags, postHref } from '../lib/sanity-helpers'
import { CACHE, cacheable } from '../lib/ssr'

/**
 * Everything whose URL comes from the CMS. The sitemap plugin runs at build time
 * and only knows fixed pages, so `packages/pure/index.ts` links this route from
 * `/sitemap-index.xml` next to the plugin's own list.
 */
export const prerender = false

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site ?? new URL(import.meta.env.SITE)
  const [posts, issues] = await Promise.all([getPostList(), getNewsletterIssues()])
  const allSeries = await Promise.all(
    posts.filter((post) => post.data.kind === 'series').map((post) => getSeriesBySlug(post.slug))
  )

  const paths = [
    ...posts.map(postHref),
    ...allSeries.flatMap((series) =>
      series ? series.parts.map((part) => `/series/${series.slug}/${part.slug}`) : []
    ),
    ...issues.map((issue) => `/newsletter/${issue.slug}`),
    ...getSanityTags(posts).map((tag) => `/tags/${encodeURIComponent(tag)}`)
  ]

  const urls = paths
    .map((path) => `<url><loc>${escapeXml(new URL(path, siteUrl).href)}</loc></url>`)
    .join('')

  const headers = new Headers({ 'Content-Type': 'application/xml; charset=utf-8' })
  cacheable(headers, CACHE.data)

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers }
  )
}
