import { readFile, writeFile } from 'node:fs/promises'
import type { AstroIntegration } from 'astro'

type Route = { src?: string; handle?: string; headers?: Record<string, string> }

/**
 * Lets browsers keep `/_astro/` files for a year, which is safe because their names
 * change whenever their content does.
 *
 * The Vercel adapter writes that rule after the step that serves files, where it is
 * never reached, so every visit re-checked every font, style and script. This moves
 * it in front. If a later adapter puts it there itself, this does nothing.
 */
export function longCacheAssets(): AstroIntegration {
  return {
    name: 'long-cache-assets',
    hooks: {
      'astro:build:done': async ({ logger }) => {
        const file = new URL('../../.vercel/output/config.json', import.meta.url)
        const output = JSON.parse(await readFile(file, 'utf8')) as { routes: Route[] }

        const files = output.routes.findIndex((route) => route.handle === 'filesystem')
        const rule = output.routes.findIndex(
          (route) => route.src?.startsWith('^/_astro/') && route.headers?.['cache-control']
        )
        if (files === -1 || rule === -1) {
          logger.warn(
            'Could not find the /_astro/ cache rule; files will be re-checked each visit.'
          )
          return
        }
        if (rule < files) return

        output.routes.splice(files, 0, ...output.routes.splice(rule, 1))
        await writeFile(file, JSON.stringify(output, null, '\t'))
      }
    }
  }
}
