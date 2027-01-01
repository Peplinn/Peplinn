import { defineConfig, presetMini, presetTypography, type Rule } from 'unocss'

import { integ } from './src/site.config.ts'

const typographyCustom = integ.typography || {}

const fg = 'hsl(var(--foreground) / var(--un-text-opacity, 1))'
const fgMuted = 'hsl(var(--muted-foreground) / var(--un-text-opacity, 1))'
const bgMuted = 'hsl(var(--muted) / var(--un-bg-opacity, 1))'

const typographyConfig = {
  cssExtend: {
    // Title
    'h2,h3,h4,h5,h6': {
      'scroll-margin-top': '3rem',
      'font-family': 'var(--font-display)',
      'font-weight': '600',
      'letter-spacing': '-0.01em',
      color: fg
    },
    // Section permalinks. Scoped to `.anchor` so a heading whose own text is a
    // link isn't hidden along with them.
    'h1>a.anchor,h2>a.anchor,h3>a.anchor,h4>a.anchor,h5>a.anchor,h6>a.anchor': {
      'margin-inline-start': '0.5rem',
      color: fgMuted,
      'text-decoration': 'none',
      'font-weight': '400',
      transition: 'opacity 0.2s ease',
      opacity: '0'
    },
    'h1>a.anchor:focus,h2>a.anchor:focus,h3>a.anchor:focus,h4>a.anchor:focus,h5>a.anchor:focus,h6>a.anchor:focus':
      {
        opacity: 1
      },
    'h1:hover>a.anchor,h2:hover>a.anchor,h3:hover>a.anchor,h4:hover>a.anchor,h5:hover>a.anchor,h6:hover>a.anchor':
      {
        opacity: 1
      },
    'h1:target>a.anchor,h2:target>a.anchor,h3:target>a.anchor,h4:target>a.anchor,h5:target>a.anchor,h6:target>a.anchor':
      {
        opacity: 1
      },
    // Blockquote
    blockquote: {
      position: 'relative',
      overflow: 'hidden',
      'border-width': '1px',
      'border-left': 'inherit',
      'border-radius': 'var(--radius)',
      'padding-inline': '1.6rem',
      'box-shadow': '0 5px 0 ' + bgMuted,
      ...(typographyCustom.blockquoteStyle === 'normal' && { 'font-style': 'normal' })
    },
    'blockquote::after': {
      color: fgMuted,
      position: 'absolute',
      content: '"”"',
      top: '2.6rem',
      right: '-1.4rem',
      'font-size': '10rem',
      'font-family':
        '"Trebuchet MS", "Lucida Sans Unicode", "Lucida Grande", "Lucida Sans", Arial, sans-serif',
      transform: 'rotate(-15deg)',
      opacity: '0.1'
    },
    // Table.
    // Centred in the column the way a display equation is, rather than pinned to
    // the left margin: `fit-content` shrinks the block to the table itself so
    // `margin-inline: auto` has something to centre. `display: block` (kept from
    // before) is what allows the overflow scroll, so a table wider than the column
    // scrolls on its own instead of being clipped by `#content`'s overflow-hidden.
    table: {
      display: 'block',
      width: 'fit-content',
      'max-width': '100%',
      'margin-inline': 'auto',
      'overflow-x': 'auto',
      'font-size': '.875em',
      // Shadows at an edge with more table beyond it. The first two layers move with
      // the table and cover them once you reach that end.
      background: [
        'linear-gradient(to right, hsl(var(--background)) 30%, transparent) 0 0 / 2.5rem 100% local',
        'linear-gradient(to left, hsl(var(--background)) 30%, transparent) 100% 0 / 2.5rem 100% local',
        'linear-gradient(to right, hsl(var(--foreground) / 0.18), transparent) 0 0 / 0.75rem 100% scroll',
        'linear-gradient(to left, hsl(var(--foreground) / 0.18), transparent) 100% 0 / 0.75rem 100% scroll'
      ].join(','),
      'background-repeat': 'no-repeat'
    },
    'table tr': {
      'border-bottom-width': '1px'
    },
    'tbody tr:last-child': {
      'border-bottom-width': '0'
    },
    'thead th': {
      'font-weight': '500',
      color: fg
    },
    'td, th': {
      border: 'inherit',
      'text-align': 'start',
      padding: '0.57em'
    },
    'thead th:first-child,thead th:first-child,tbody td:first-child,tfoot td:first-child': {
      'padding-inline-start': '0'
    },
    // List
    'ol, ul': {
      'padding-left': '1.625em'
    },
    'ol>li, ul>li': {
      'padding-inline-start': '.375em'
    },
    'ul>li::marker': {
      color: fgMuted,
      '--un-text-opacity': '0.35'
    },
    li: {
      'margin-top': '.5em',
      'margin-bottom': '.5em'
    },
    // Inline code
    ...(typographyCustom.inlineCodeBlockStyle === 'modern' && {
      ':not(pre) > code': {
        padding: '0.3em 0.5em',
        border: '1px solid hsl(var(--border) / 1)',
        'border-radius': 'var(--radius)',
        'background-color': 'hsl(var(--muted) / var(--un-bg-opacity, 1))'
      },
      // Must stay as two separate keys: presetTypography drops the pseudo-element
      // from all but the first selector when they share one comma-separated key.
      ':not(pre)>code::before': {
        content: 'none'
      },
      ':not(pre)>code::after': {
        content: 'none'
      }
    }),
    // Others
    img: {
      'border-radius': 'var(--radius)',
      margin: '0 auto'
    },
    hr: {
      '--un-prose-hr': 'hsl(var(--border) / 1)'
    },
    kbd: {
      color: fg,
      'border-color': 'hsl(var(--border) / 1)',
      'box-shadow':
        '0 0 0 1px hsl(var(--primary-foreground) / 1), 0 3px hsl(var(--primary-foreground) / 1)'
    },
    strong: {
      'font-weight': '600',
      color: fg
    },
    a: {
      'word-wrap': 'break-word',
      'word-break': 'break-word',
      'overflow-wrap': 'anywhere',
      'font-weight': '500',
      color: fg
    },
    'code:not(pre code)': {
      'white-space': 'pre-wrap!important',
      'word-break': 'normal!important',
      'overflow-wrap': 'break-word!important',
      // Keep the padding and border intact on each fragment when it does wrap.
      'box-decoration-break': 'clone',
      '-webkit-box-decoration-break': 'clone'
    }
  }
}

const themeColors = {
  border: 'hsl(var(--border) / <alpha-value>)',
  input: 'hsl(var(--input) / <alpha-value>)',
  ring: 'hsl(var(--ring) / <alpha-value>)',
  background: 'hsl(var(--background) / <alpha-value>)',
  foreground: 'hsl(var(--foreground) / <alpha-value>)',
  primary: {
    DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
    foreground: 'hsl(var(--primary-foreground) / <alpha-value>)'
  },
  secondary: {
    DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
    foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)'
  },
  destructive: {
    DEFAULT: 'hsl(var(--destructive) / <alpha-value>)',
    foreground: 'hsl(var(--destructive-foreground) / <alpha-value>)'
  },
  muted: {
    DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
    foreground: 'hsl(var(--muted-foreground) / <alpha-value>)'
  },
  accent: {
    DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
    foreground: 'hsl(var(--accent-foreground) / <alpha-value>)'
  },
  popover: {
    DEFAULT: 'hsl(var(--popover) / <alpha-value>)',
    foreground: 'hsl(var(--popover-foreground) / <alpha-value>)'
  },
  card: {
    DEFAULT: 'hsl(var(--card) / <alpha-value>)',
    foreground: 'hsl(var(--card-foreground) / <alpha-value>)'
  }
}

const rules: Rule<object>[] = [
  // Fix unocss presetMini
  [
    'sr-only',
    {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: '0',
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      'white-space': 'nowrap',
      'border-width': '0'
    }
  ],
  [
    'object-cover',
    {
      'object-fit': 'cover'
    }
  ],
  [
    'bg-cover',
    {
      'background-size': 'cover'
    }
  ],
  // presetMini has no line-clamp; the project cards and the bookshelf both rely on it.
  [
    /^line-clamp-(\d+)$/,
    ([, lines]) => ({
      display: '-webkit-box',
      '-webkit-box-orient': 'vertical',
      '-webkit-line-clamp': lines,
      'line-clamp': lines,
      overflow: 'hidden'
    })
  ],
  [
    'line-clamp-none',
    {
      display: 'block',
      '-webkit-line-clamp': 'unset',
      'line-clamp': 'unset',
      overflow: 'visible'
    }
  ]
]

export default defineConfig({
  presets: [
    presetMini(), // required
    presetTypography(typographyConfig)
  ],
  rules,
  theme: {
    colors: themeColors
  },
  // https://unocss.dev/guide/extracting#limitations
  safelist: [
    // TOC
    'rounded-t-2xl',
    'rounded-b-2xl',
    // Typography
    'text-base',
    'prose'
  ]
})
