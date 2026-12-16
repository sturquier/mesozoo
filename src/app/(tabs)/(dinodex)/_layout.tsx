import { Stack } from 'expo-router';
import { type ReactElement } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DinodexLayout(): ReactElement {
  const insets = useSafeAreaInsets();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false, contentStyle: { paddingTop: insets.top } }}
      />
      <Stack.Screen name="taxon/[id]" options={{ title: '' }} />
    </Stack>
  );
}
