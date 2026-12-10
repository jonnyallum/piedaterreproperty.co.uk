/**
 * Typed mirror of the design tokens defined in app/globals.css.
 *
 * This is the one sanctioned home for raw palette values in TypeScript, for the
 * rare case where JavaScript needs a colour string (canvas, chart, meta theme
 * colour, structured data). Prefer the CSS custom properties and Tailwind
 * utilities everywhere in components. Keep this file in step with globals.css.
 */

export const palette = {
  bone: '#f6f1e6',
  oat: '#ede5d3',
  clayMist: '#e2d8c1',
  shell: '#efe3c6',
  ink: '#1a2b22',
  indigo: '#c2a771',
  slate: '#4e5a51',
  terracotta: '#234235',
  sienna: '#1f3a2d',
  ochre: '#1f3a2d',
  yellow: '#d6c08f',
  champagne: '#ebe1c9',
  black: '#1f3a2d',
  marigold: '#234235',
  madder: '#16291f',
  verdigris: '#234235',
  verdigrisDeep: '#1a3226',
  sage: '#bdb9a3',
  brass: '#725a2a',
} as const

export const paletteDark = {
  ground: '#13231b',
  panel: '#1a2e24',
  ink: '#f3ede0',
  inkSoft: '#c4c8bb',
  terracotta: '#d6c08f',
  verdigris: '#e3d3ad',
  ochre: '#d6c08f',
} as const

/** Theme colour for the browser chrome, light and dark. */
export const themeColor = {
  light: palette.bone,
  dark: paletteDark.ground,
} as const

export const duration = {
  micro: 160,
  ui: 320,
  reveal: 720,
  scene: 1200,
} as const

export const easing = {
  quill: 'cubic-bezier(0.16, 1, 0.30, 1)',
  tide: 'cubic-bezier(0.65, 0, 0.35, 1)',
  drift: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
} as const

/**
 * Contrast ratios measured against the light ground, for the style guide and
 * for documentation. Computed with the WCAG 2.1 relative luminance formula.
 */
export const contrast = {
  inkOnBone: 13.2,
  slateOnBone: 6.42,
  siennaOnBone: 10.96,
  boneOnVerdigrisDeep: 12.2,
  inkOnYellow: 8.35,
  yellowOnBlack: 6.93,
  boneOnMadder: 13.6,
  boneOnInk: 13.2,
} as const

export type PaletteKey = keyof typeof palette
