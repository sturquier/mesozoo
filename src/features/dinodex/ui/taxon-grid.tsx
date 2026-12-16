import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { FlatList, StyleSheet, View } from 'react-native';

import { EpochChip } from '@/entities/epoch';
import { type Taxon, TaxonCard, type TaxonId, useTaxa } from '@/entities/taxon';
import { spacing } from '@/shared/theme';
import { QueryState, Text } from '@/shared/ui';

type TaxonGridProps = {
  onSelect: (id: TaxonId) => void;
};

/** The Dinodex: all genera, two per row, each with the epoch it first appears in. */
export function TaxonGrid({ onSelect }: TaxonGridProps): ReactElement {
  const intl = useIntl();
  const { data: taxa, error, refetch } = useTaxa();
  const list = taxa ?? [];
  // An odd count gets an empty cell, so the last card keeps half the row.
  const cells: (Taxon | null)[] = list.length % 2 === 0 ? list : [...list, null];

  return (
    <FlatList
      data={cells}
      keyExtractor={(taxon) => (taxon ? String(taxon.id) : 'empty')}
      numColumns={2}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text variant="title">{intl.formatMessage({ id: 'dinodex.title' })}</Text>
          {taxa && (
            <Text color="textMuted">
              {intl.formatMessage({ id: 'dinodex.count' }, { count: taxa.length })}
            </Text>
          )}
        </View>
      }
      ListEmptyComponent={
        taxa ? (
          <Text color="textMuted">{intl.formatMessage({ id: 'dinodex.empty' })}</Text>
        ) : (
          <QueryState error={error} onRetry={() => refetch()} />
        )
      }
      contentContainerStyle={styles.content}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) =>
        item ? (
          <TaxonCard
            taxon={item}
            epoch={<EpochChip ma={item.firstAppearanceMa} />}
            onPress={() => onSelect(item.id)}
          />
        ) : (
          <View style={styles.empty} />
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, padding: spacing.md, gap: spacing.sm },
  row: { gap: spacing.sm },
  empty: { flex: 1 },
  header: { gap: spacing.xs, marginBottom: spacing.sm },
});
