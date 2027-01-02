import { rehypeHeadingIds } from '@astrojs/markdown-remark'
import vercel from '@astrojs/vercel'
import AstroPureIntegration from 'astro-pure'
import { defineConfig } from 'astro/config'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

// Others
// import { visualizer } from 'rollup-plugin-visualizer'

// Local integrations
// Local rehype & remark plugins
import rehypeAutolinkHeadings from './src/plugins/rehype-auto-link-headings.ts'
// Shiki
import {
  addCopyButton,
  addLanguage,
  addTitle,
  transformerNotationDiff,
  transformerNotationHighlight,
  updateStyle
} from './src/plugins/shiki-transformers.ts'
import { longCacheAssets } from './src/plugins/long-cache-assets.ts'
import config from './src/site.config.ts'

import sanity from '@sanity/astro';

// https://astro.build/config
export default defineConfig({

  site: 'https://ebubeoluoma.com',

  trailingSlash: 'never',

  // No `webAnalytics` here: BaseLayout already loads @vercel/analytics, and the
  // adapter's copy would load on every page, including ones that opt out.
  adapter: vercel(),

  redirects: {
    '/projects': '/creations',
    '/projects/visualizations': '/creations/visualizations',
    '/terms/list': '/privacy',
    '/terms/privacy-policy': '/privacy'
  },

  output: 'static',

  image: {
    responsiveStyles: true,
    service: {
      entrypoint: 'astro/assets/services/sharp'
    },
    domains: ['cdn.sanity.io']
  },

  integrations: [// astro-pure will automatically add sitemap, mdx & unocss
    sanity({
        projectId: "yry247aj",
        dataset: "production",
        useCdn: false, // for static builds
      }),
    AstroPureIntegration(config),
    longCacheAssets()],

  prefetch: true,

  server: {
    host: true
  },

  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      [rehypeKatex, {}],
      rehypeHeadingIds,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'append',
          properties: { className: ['anchor'] },
          content: { type: 'text', value: '#' }
        }
      ]
    ],
    // https://docs.astro.build/en/guides/syntax-highlighting/
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark'
      },
      transformers: [
        transformerNotationDiff(),
        transformerNotationHighlight(),
        updateStyle(),
        addTitle(),
        addLanguage(),
        addCopyButton(2000)
      ]
    }
  },
  experimental: {
    contentIntellisense: true
  },
  vite: {
    plugins: [
      //   visualizer({
      //     emitFile: true,
      //     filename: 'stats.html'
      //   })
    ]
  }
})