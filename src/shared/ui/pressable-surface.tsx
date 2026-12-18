import { type ReactElement, type ReactNode } from 'react';
import { Pressable, type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { useAppTheme } from '@/shared/theme';

type PressableSurfaceProps = {
  onPress: () => void;
  /** The shape and its background: its border radius also bounds the ripple. */
  style: StyleProp<ViewStyle>;
  /** Layout of the content, inside the shape. */
  contentStyle: StyleProp<ViewStyle>;
  /** Filled with the accent, on which the ripple takes the background's color. */
  filled?: boolean;
  children: ReactNode;
};

/** A button-like surface whose ripple stays inside its rounded shape (PRODUCT.md, Touch feedback). */
export function PressableSurface({
  onPress,
  style,
  contentStyle,
  filled = false,
  children,
}: PressableSurfaceProps): ReactElement {
  const { colors } = useAppTheme();

  // Android draws the ripple on the Pressable's own background, as a rectangle that its overflow
  // doesn't clip: only a parent's overflow clips it, to the parent's border radius.
  return (
    <View style={[styles.shape, style]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        android_ripple={{ color: filled ? colors.onAccentSoft : colors.accentSoft }}
        style={contentStyle}>
        {children}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shape: { overflow: 'hidden' },
});
