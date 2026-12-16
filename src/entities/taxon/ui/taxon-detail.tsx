import { type ReactElement, type ReactNode } from 'react';
import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme';
import { Text } from '@/shared/ui';

import { type Taxon } from '../model/taxon';

type TaxonDetailProps = {
  taxon: Taxon;
  /** Slot for the epoch it first appears in (another entity: the caller provides it). */
  epoch: ReactNode;
};

/** Content of the taxon screen, without the scroll and padding the route gives it. */
export function TaxonDetail({ taxon, epoch }: TaxonDetailProps): ReactElement {
  const intl = useIntl();

  return (
    <View style={styles.content}>
      <View style={styles.heading}>
        <Text variant="scientificTitle">{taxon.name}</Text>
        <Text color="textMuted">
          {taxon.family ?? intl.formatMessage({ id: 'taxon.unknownFamily' })}
        </Text>
      </View>
      <View style={styles.facts}>
        <Text variant="label">
          {intl.formatMessage(
            { id: 'common.rangeMa' },
            { from: taxon.firstAppearanceMa, to: taxon.lastAppearanceMa },
          )}
        </Text>
        {epoch}
        <Text color="textMuted">
          {intl.formatMessage({ id: 'taxon.occurrences' }, { value: taxon.occurrences })}
        </Text>
      </View>
      <Text variant="caption" color="textMuted">
        {intl.formatMessage({ id: 'taxon.credit' })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg },
  heading: { gap: spacing.xs },
  facts: { gap: spacing.sm },
});
