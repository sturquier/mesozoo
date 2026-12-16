import { Stack } from 'expo-router';
import { type ReactElement } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TimelineLayout(): ReactElement {
  const insets = useSafeAreaInsets();

  return (
    <Stack>
      <Stack.Screen
        name="timeline"
        options={{ headerShown: false, contentStyle: { paddingTop: insets.top } }}
      />
    </Stack>
  );
}
