import { type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import { minTouchTarget, radius, spacing, useAppTheme } from '@/shared/theme';

import { PressableSurface } from './pressable-surface';
import { Text } from './text';

type ButtonProps = {
  label: string;
  onPress: () => void;
};

/** Filled button in the accent color, for a screen's main action. */
export function Button({ label, onPress }: ButtonProps): ReactElement {
  const { colors } = useAppTheme();

  return (
    <PressableSurface
      onPress={onPress}
      filled
      style={[styles.button, { backgroundColor: colors.accent }]}
      contentStyle={styles.content}>
      <Text variant="button" style={{ color: colors.onAccent }}>
        {label}
      </Text>
    </PressableSurface>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: radius.full },
  content: { minHeight: minTouchTarget, justifyContent: 'center', paddingHorizontal: spacing.lg },
});
