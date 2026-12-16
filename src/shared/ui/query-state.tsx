import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { spacing, useAppTheme } from '@/shared/theme';

import { Button } from './button';
import { Text } from './text';

type QueryStateProps = {
  /** The query's error, if it failed; otherwise it is still loading. */
  error: Error | null;
  onRetry: () => void;
};

/**
 * A first load without data yet: a spinner, or the error and a retry button, centered in the space
 * left (in a list or ScrollView, only if its content container has `flexGrow: 1`).
 */
export function QueryState({ error, onRetry }: QueryStateProps): ReactElement {
  const intl = useIntl();
  const { colors } = useAppTheme();

  if (!error) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={styles.center}>
      <Text color="textMuted" style={styles.message}>
        {intl.formatMessage({ id: 'common.loadError' })}
      </Text>
      <Button label={intl.formatMessage({ id: 'common.retry' })} onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  message: { textAlign: 'center' },
});
