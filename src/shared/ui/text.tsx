import { type ReactElement } from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { type TextColor, typography, type TypographyVariant, useAppTheme } from '@/shared/theme';

type TextProps = RNTextProps & {
  variant?: TypographyVariant;
  color?: TextColor;
};

/** Themed text. Use it instead of React Native's `Text`, which ignores the theme. */
export function Text({
  style,
  variant = 'body',
  color = 'text',
  ...rest
}: TextProps): ReactElement {
  const { colors } = useAppTheme();

  return <RNText style={[typography[variant], { color: colors[color] }, style]} {...rest} />;
}
