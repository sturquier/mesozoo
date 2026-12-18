import { SymbolView } from 'expo-symbols';
import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { minTouchTarget, radius, spacing, typography, useAppTheme } from '@/shared/theme';

const ICON_SIZE = 18;
// The 40 dp circle of an icon alone (PRODUCT.md, Touch feedback). A borderless ripple is drawn on
// the field, so without a radius it would spread behind the text input.
const ICON_BUTTON_RADIUS = 20;

type SearchFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  /** Also the field's accessibility label. */
  placeholder: string;
};

/** Text field with a search icon, and a button that clears it once it holds text. */
export function SearchField({ value, onChangeText, placeholder }: SearchFieldProps): ReactElement {
  const intl = useIntl();
  const { colors } = useAppTheme();

  return (
    <View style={[styles.field, { backgroundColor: colors.surface }]}>
      <SymbolView name={{ android: 'search' }} size={ICON_SIZE} tintColor={colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        accessibilityLabel={placeholder}
        placeholderTextColor={colors.textMuted}
        cursorColor={colors.accent}
        selectionColor={colors.accentSoft}
        selectionHandleColor={colors.accent}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.input, { color: colors.text }]}
      />
      {value !== '' && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={intl.formatMessage({ id: 'common.clear' })}
          onPress={() => onChangeText('')}
          android_ripple={{
            color: colors.accentSoft,
            borderless: true,
            radius: ICON_BUTTON_RADIUS,
          }}
          style={styles.clear}>
          <SymbolView name={{ android: 'close' }} size={ICON_SIZE} tintColor={colors.textMuted} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: minTouchTarget,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
  },
  // Android pads a text input by default, which would push the text away from the icon.
  input: { flex: 1, padding: 0, ...typography.body },
  // The button reaches the field's edge, so its touch target stays full size.
  clear: {
    width: minTouchTarget,
    height: minTouchTarget,
    marginRight: -spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
