import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { ScrollView, StyleSheet } from 'react-native';

import { MESOZOIC_PERIODS, type Period, usePeriodLabel } from '@/entities/epoch';
import { spacing } from '@/shared/theme';
import { FilterChip, Swatch } from '@/shared/ui';

type PeriodFilterProps = {
  /** The selected period, or null for all. */
  value: Period | null;
  onChange: (period: Period | null) => void;
};

/** "Tous", then one chip per Mesozoic period with its color; scrolls when the screen is narrow. */
export function PeriodFilter({ value, onChange }: PeriodFilterProps): ReactElement {
  const intl = useIntl();
  const periodLabel = usePeriodLabel();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.row}>
      <FilterChip
        label={intl.formatMessage({ id: 'dinodex.allPeriods' })}
        selected={value === null}
        onPress={() => onChange(null)}
      />
      {MESOZOIC_PERIODS.map(({ period, color }) => (
        <FilterChip
          key={period}
          label={periodLabel(period)}
          selected={value === period}
          onPress={() => onChange(period)}
          leading={<Swatch color={color} />}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Reaches the screen's edges, past the list's padding, so scrolled chips aren't cut short of them.
  scroll: { marginHorizontal: -spacing.md },
  row: { gap: spacing.sm, paddingHorizontal: spacing.md },
});
