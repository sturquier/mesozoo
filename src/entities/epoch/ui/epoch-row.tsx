import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';

import { radius, spacing } from '@/shared/theme';
import { Text } from '@/shared/ui';

import { useEpochLabel } from './use-epoch-label';
import { type Epoch } from '../model/epochs';

const BAND_WIDTH = 8;
const ROW_MIN_HEIGHT = 56;

type EpochRowProps = {
  epoch: Epoch;
  /** Number of genera first appearing in this epoch, computed by the caller. */
  count: number;
};

export function EpochRow({ epoch, count }: EpochRowProps): ReactElement {
  const intl = useIntl();
  const label = useEpochLabel();

  return (
    <View style={styles.row}>
      <View style={[styles.band, { backgroundColor: epoch.color }]} />
      <View style={styles.text}>
        <Text variant="label">{label(epoch)}</Text>
        <Text variant="caption" color="textMuted">
          {intl.formatMessage({ id: 'common.rangeMa' }, { from: epoch.startMa, to: epoch.endMa })}
        </Text>
      </View>
      <Text variant="figure">{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: ROW_MIN_HEIGHT },
  band: { width: BAND_WIDTH, alignSelf: 'stretch', borderRadius: radius.xs },
  text: { flex: 1, gap: spacing.xs },
});
