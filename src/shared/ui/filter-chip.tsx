import { type ReactElement, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { minTouchTarget, radius, spacing, useAppTheme } from '@/shared/theme';

import { PressableSurface } from './pressable-surface';
import { Text } from './text';

const BORDER_WIDTH = 1;

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  /** Shown before the label, such as a color swatch. */
  leading?: ReactNode;
};

/** One choice of a filter: outlined, or filled with the text color once selected. */
export function FilterChip({ label, selected, onPress, leading }: FilterChipProps): ReactElement {
  const { colors } = useAppTheme();
  // The background on the text color: body text's pair, inverted, so the same contrast.
  const textStyle = selected ? { color: colors.background } : undefined;

  return (
    <PressableSurface
      onPress={onPress}
      filled={selected}
      selected={selected}
      // A selected chip keeps a border, in its fill color, and the same text, so selecting doesn't
      // change its size.
      style={[
        styles.chip,
        selected
          ? { backgroundColor: colors.text, borderColor: colors.text }
          : { borderColor: colors.border },
      ]}
      contentStyle={styles.content}>
      {leading}
      <Text variant="caption" style={textStyle}>
        {label}
      </Text>
    </PressableSurface>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: radius.full, borderWidth: BORDER_WIDTH },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    // The border adds to the height.
    minHeight: minTouchTarget - 2 * BORDER_WIDTH,
    paddingHorizontal: spacing.md,
  },
});
