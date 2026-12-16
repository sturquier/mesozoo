import { useColorScheme } from 'react-native';

import { type ColorScheme, schemes } from './colors';

/** The theme values that depend on the color scheme (colors). */
export function useAppTheme(): {
  scheme: ColorScheme;
  colors: (typeof schemes)[ColorScheme];
} {
  const scheme: ColorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';

  return { scheme, colors: schemes[scheme] };
}
