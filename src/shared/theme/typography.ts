// Embedded by the expo-font plugin: only the faces listed in PRODUCT.md, Fonts, exist.
const fonts = {
  display: 'Fraunces',
  text: 'Inter',
} as const;

export const typography = {
  title: { fontFamily: fonts.display, fontSize: 28, lineHeight: 34, fontWeight: '600' },
  heading: { fontFamily: fonts.display, fontSize: 22, lineHeight: 28, fontWeight: '600' },
  body: { fontFamily: fonts.text, fontSize: 16, lineHeight: 24, fontWeight: '400' },
  caption: { fontFamily: fonts.text, fontSize: 13, lineHeight: 18, fontWeight: '400' },
  /** Short emphasized text: row titles, key facts. */
  label: { fontFamily: fonts.text, fontSize: 13, lineHeight: 18, fontWeight: '600' },
  button: { fontFamily: fonts.text, fontSize: 15, lineHeight: 20, fontWeight: '600' },
  /** A number shown on its own; tabular figures keep a column of them aligned. */
  figure: {
    fontFamily: fonts.text,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  /** Genus and species names: italic by nomenclature convention. */
  scientificName: {
    fontFamily: fonts.display,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  scientificTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '600',
    fontStyle: 'italic',
  },
} as const;

export type TypographyVariant = keyof typeof typography;

type FontFace = Pick<(typeof typography)[TypographyVariant], 'fontFamily' | 'fontWeight'>;

/** Font family and weight of a variant, for native surfaces styled outside `Text` (tabs…). */
export function fontFace(variant: TypographyVariant): FontFace {
  const { fontFamily, fontWeight } = typography[variant];

  return { fontFamily, fontWeight };
}
