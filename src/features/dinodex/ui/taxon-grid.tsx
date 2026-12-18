import { type ReactElement, useState } from 'react';
import { useIntl } from 'react-intl';
import { FlatList, StyleSheet, View } from 'react-native';

import { EpochChip } from '@/entities/epoch';
import { type Taxon, TaxonCard, type TaxonId, useTaxa } from '@/entities/taxon';
import { spacing } from '@/shared/theme';
import { QueryState, SearchField, Text } from '@/shared/ui';

import { filterTaxa } from '../model/filter-taxa';

type TaxonGridProps = {
  onSelect: (id: TaxonId) => void;
};

/** The Dinodex: all genera, two per row, each with the epoch it first appears in. */
export function TaxonGrid({ onSelect }: TaxonGridProps): ReactElement {
  const intl = useIntl();
  const { data: taxa, error, refetch } = useTaxa();
  const [query, setQuery] = useState('');
  const list = taxa ? filterTaxa(taxa, query) : [];
  // An odd count gets an empty cell, so the last card keeps half the row.
  const cells: readonly (Taxon | null)[] = list.length % 2 === 0 ? list : [...list, null];
  const searching = query.trim() !== '';

  return (
    <FlatList
      data={cells}
      keyExtractor={(taxon) => (taxon ? String(taxon.id) : 'empty')}
      numColumns={2}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.title}>
            <Text variant="title">{intl.formatMessage({ id: 'dinodex.title' })}</Text>
            {taxa && (
              <Text color="textMuted">
                {searching
                  ? intl.formatMessage(
                      { id: 'dinodex.filteredCount' },
                      { count: list.length, total: taxa.length },
                    )
                  : intl.formatMessage({ id: 'dinodex.count' }, { count: taxa.length })}
              </Text>
            )}
          </View>
          <SearchField
            value={query}
            onChangeText={setQuery}
            placeholder={intl.formatMessage({ id: 'dinodex.search' })}
          />
        </View>
      }
      ListEmptyComponent={
        !taxa ? (
          <QueryState error={error} onRetry={() => refetch()} />
        ) : searching ? (
          <View style={styles.center}>
            <Text variant="heading" style={styles.centered}>
              {intl.formatMessage({ id: 'dinodex.noMatch' }, { query: query.trim() })}
            </Text>
            <Text color="textMuted" style={styles.centered}>
              {intl.formatMessage({ id: 'dinodex.noMatchHint' })}
            </Text>
          </View>
        ) : undefined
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
  header: { gap: spacing.md, marginBottom: spacing.sm },
  title: { gap: spacing.xs },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  centered: { textAlign: 'center' },
});
