import { type ReactElement } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { radius, spacing, useAppTheme } from '@/shared/theme';

import { Text } from './text';

// Material's minimum touch target, in dp.
const MIN_TOUCH_TARGET = 48;

type ButtonProps = {
  label: string;
  onPress: () => void;
};

/** Filled button in the accent color, for a screen's main action. */
export function Button({ label, onPress }: ButtonProps): ReactElement {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      android_ripple={{ color: colors.onAccentSoft }}
      style={[styles.button, { backgroundColor: colors.accent }]}>
      <Text variant="button" style={{ color: colors.onAccent }}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
  },
});
