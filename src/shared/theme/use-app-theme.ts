import { useColorScheme } from 'react-native';

import { type ColorScheme, schemes } from './colors';

/**
 * Scheme-dependent theme values (colors). Spacing and typography are static: import them
 * directly.
 */
export function useAppTheme(): {
  scheme: ColorScheme;
  colors: (typeof schemes)[ColorScheme];
} {
  const scheme: ColorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';

  return { scheme, colors: schemes[scheme] };
}
