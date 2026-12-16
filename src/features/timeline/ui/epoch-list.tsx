import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { FlatList, StyleSheet, View } from 'react-native';

import { epochKey, EpochRow } from '@/entities/epoch';
import { useTaxa } from '@/entities/taxon';
import { spacing } from '@/shared/theme';
import { QueryState, Text } from '@/shared/ui';

import { generaCountByEpoch } from '../model/genera-count';

/** The timeline: Mesozoic epochs, oldest first, with how many genera first appear in each. */
export function EpochList(): ReactElement {
  const intl = useIntl();
  const { data: taxa, error, refetch } = useTaxa();
  const rows = taxa ? generaCountByEpoch(taxa) : [];

  return (
    <FlatList
      data={rows}
      keyExtractor={({ epoch }) => epochKey(epoch)}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text variant="title">{intl.formatMessage({ id: 'timeline.title' })}</Text>
          <Text color="textMuted">{intl.formatMessage({ id: 'timeline.subtitle' })}</Text>
        </View>
      }
      ListEmptyComponent={<QueryState error={error} onRetry={() => refetch()} />}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => <EpochRow epoch={item.epoch} count={item.count} />}
    />
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, padding: spacing.md, gap: spacing.sm },
  header: { gap: spacing.xs, marginBottom: spacing.sm },
});
