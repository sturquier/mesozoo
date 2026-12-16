import { useLocalSearchParams } from 'expo-router';
import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EpochChip } from '@/entities/epoch';
import { parseTaxonId, TaxonDetail, useTaxon } from '@/entities/taxon';
import { spacing } from '@/shared/theme';
import { QueryState, Text } from '@/shared/ui';

export default function TaxonRoute(): ReactElement {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <TaxonContent />
    </ScrollView>
  );
}

function TaxonContent() {
  const intl = useIntl();
  const id = parseTaxonId(useLocalSearchParams().id);
  const { data: taxon, error, refetch } = useTaxon(id);

  if (id === null || taxon === null) {
    return (
      <View style={styles.center}>
        <Text color="textMuted">{intl.formatMessage({ id: 'taxon.notFound' })}</Text>
      </View>
    );
  }

  if (taxon === undefined) return <QueryState error={error} onRetry={() => refetch()} />;

  return <TaxonDetail taxon={taxon} epoch={<EpochChip ma={taxon.firstAppearanceMa} />} />;
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, padding: spacing.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
