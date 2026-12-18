import { type ReactElement, type ReactNode } from 'react';
import { useIntl } from 'react-intl';
import { StyleSheet } from 'react-native';

import { radius, spacing, useAppTheme } from '@/shared/theme';
import { PressableSurface, Text } from '@/shared/ui';

import { type Taxon } from '../model/taxon';

type TaxonCardProps = {
  taxon: Taxon;
  /** Slot for the epoch it first appears in (another entity: the caller provides it). */
  epoch: ReactNode;
  onPress: () => void;
};

export function TaxonCard({ taxon, epoch, onPress }: TaxonCardProps): ReactElement {
  const intl = useIntl();
  const { colors } = useAppTheme();

  return (
    <PressableSurface
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.surface }]}
      contentStyle={styles.content}>
      <Text variant="scientificName" numberOfLines={1}>
        {taxon.name}
      </Text>
      <Text variant="caption" color="textMuted" numberOfLines={1}>
        {taxon.family ?? intl.formatMessage({ id: 'taxon.unknownFamily' })}
      </Text>
      <Text variant="caption" color="textMuted">
        {intl.formatMessage(
          { id: 'common.rangeMa' },
          { from: taxon.firstAppearanceMa, to: taxon.lastAppearanceMa },
        )}
      </Text>
      {epoch}
    </PressableSurface>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: radius.lg },
  // Fills the card when the other card of its row is taller, so all of it stays pressable.
  content: { flexGrow: 1, padding: spacing.md, gap: spacing.xs },
});
