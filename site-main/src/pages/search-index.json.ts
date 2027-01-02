import type { APIRoute } from 'astro'

import { ART_DESCRIPTION, ART_HREF, ART_TITLE } from '../lib/art'
import { isVisualization, VISUALIZATIONS_HREF } from '../lib/projects'
import {
  getArtDays,
  getNewsletterIssues,
  getSanityPosts,
  getSanityProjects,
  getTils
} from '../lib/sanity'
import { KINDS, postHref } from '../lib/sanity-helpers'
import { CACHE, cacheable } from '../lib/ssr'

export const prerender = false

/** One searchable record, kept small enough to ship the whole index in one fetch. */
export type SearchEntry = {
  id: string
  title: string
  url: string
  /** Group label shown next to the result. */
  kind: string
  description: string
  tags: string[]
  /** ISO date, used only to break ties and to label the result. */
  date?: string
  /** Plain-text body the snippet is cut from. */
  body: string
}

/**
 * Markdown reads badly as a snippet - link syntax, fences and heading markers all
 * end up in the excerpt. This strips the markup rather than rendering it, since the
 * result is only ever matched against and shown as a short excerpt.
 */
function toPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    // Obsidian comments are private notes
    .replace(/%%[\s\S]+?%%/g, ' ')
    // Footnote markers and callout types
    .replace(/\[\^[^\]]+\]:?/g, '')
    .replace(/\[![\w-]+\][+-]?/g, '')
    // Maths: keep the letters, drop the markup. A `$` before a digit is a price.
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$(?![\s\d])([^$\n]+?)\$/g, (_, tex: string) => tex.replace(/[\\{}]/g, ''))
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}[#>]+\s*/gm, '')
    // Table rules and cell walls
    .replace(/^\s*\|?[\s:|-]*-{3,}[\s:|-]*$/gm, ' ')
    .replace(/\|/g, ' ')
    .replace(/^\s{0,3}([-*_])\s*\1\s*\1[\s*\-_]*$/gm, ' ')
    .replace(/[*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export const GET: APIRoute = async () => {
  const [posts, projects, tils, issues, artDays] = await Promise.all([
    getSanityPosts(),
    getSanityProjects(),
    getTils(),
    getNewsletterIssues(),
    getArtDays()
  ])

  const entries: SearchEntry[] = [
    ...posts.map((post) => ({
      id: `writing:${post.slug}`,
      title: post.data.title,
      url: postHref(post),
      kind: KINDS[post.data.kind].label,
      description: post.data.description,
      tags: post.data.tags,
      date: post.data.publishDate.toISOString(),
      body: toPlainText(post.body)
    })),
    ...projects.map((project) => ({
      id: `project:${project.slug}`,
      title: project.data.title,
      url: isVisualization(project) ? VISUALIZATIONS_HREF : '/creations',
      kind: isVisualization(project) ? 'Visualization' : 'Creation',
      description: project.data.description,
      tags: [],
      body: toPlainText(
        [project.data.description, project.data.longDescription, project.data.approach]
          .filter(Boolean)
          .join('\n\n')
      )
    })),
    ...(artDays.length
      ? [
          {
            id: 'art',
            title: ART_TITLE,
            url: ART_HREF,
            kind: 'Creation',
            description: ART_DESCRIPTION,
            tags: [],
            body: artDays.map((day) => [...day.medium, day.note].join(' ')).join(' ')
          }
        ]
      : []),
    ...tils.map((til) => ({
      id: `til:${til.slug}`,
      title: til.title,
      // `?all`, because the page otherwise stops at the newest ten
      url: `/til?all#${til.slug}`,
      kind: 'TIL',
      description: '',
      tags: til.tags,
      date: til.publishDate.toISOString(),
      body: toPlainText(til.content)
    })),
    ...issues.map((issue) => ({
      id: `newsletter:${issue.slug}`,
      title: issue.title,
      url: `/newsletter/${issue.slug}`,
      kind: 'Newsletter',
      description: issue.description,
      tags: [],
      date: issue.publishDate.toISOString(),
      body: toPlainText(issue.content)
    }))
  ]

  const headers = new Headers({ 'Content-Type': 'application/json; charset=utf-8' })
  // Same freshness contract as the pages themselves, and the same edge caching.
  // This is the largest single payload the site serves, so it benefits most.
  cacheable(headers, CACHE.data)

  return new Response(JSON.stringify({ entries }), { headers })
}
