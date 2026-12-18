import { palette } from './palette';

/**
 * Role colors per scheme: every text role (`TextColor`) passes WCAG AA (4.5:1) on `background` and
 * `surface`.
 */
export const schemes = {
  light: {
    background: palette.bone50,
    surface: palette.bone100,
    text: palette.ink,
    textMuted: palette.stone600,
    border: palette.bone200,
    accent: palette.terracotta600,
    /**
     * Accent at low opacity: selected-tab indicator, press ripple. 14% here, 16% in dark:
     * on a near-black background a lighter tint barely shows (tuned by eye on the mockups).
     */
    accentSoft: `${palette.terracotta600}24`,
    /**
     * Text on `accent`, not a `TextColor`: it only reads on the accent (5.6:1 here, 7.3:1 in dark).
     * The background's hue, so no extra white.
     */
    onAccent: palette.bone50,
    /** Press ripple on a filled element: `accent`, or `text` for a selected chip. */
    onAccentSoft: `${palette.bone50}29`,
  },
  dark: {
    background: palette.stone950,
    surface: palette.stone900,
    text: palette.paper,
    textMuted: palette.stone400,
    border: palette.stone800,
    accent: palette.terracotta400,
    accentSoft: `${palette.terracotta400}29`,
    onAccent: palette.stone950,
    onAccentSoft: `${palette.stone950}29`,
  },
} as const;

export type ColorScheme = keyof typeof schemes;
type ThemeColor = keyof (typeof schemes)['light'];
/** Roles made for text (see the contrast guarantee above). */
export type TextColor = Extract<ThemeColor, 'text' | 'textMuted' | 'accent'>;
