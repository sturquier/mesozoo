import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme';
import { Swatch, Text } from '@/shared/ui';

import { useEpochLabel } from './use-epoch-label';
import { epochAt } from '../model/epochs';

type EpochChipProps = {
  /** A date in millions of years ago. */
  ma: number;
};

/** The epoch a date falls in, as its color and name; renders nothing outside the Mesozoic. */
export function EpochChip({ ma }: EpochChipProps): ReactElement | null {
  const epoch = epochAt(ma);
  const label = useEpochLabel();

  if (!epoch) return null;

  return (
    <View style={styles.row}>
      <Swatch color={epoch.color} />
      <Text variant="caption" color="textMuted">
        {label(epoch)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
