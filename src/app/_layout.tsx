import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Slot, ThemeProvider } from 'expo-router';
import { type ReactElement } from 'react';

import { isTimeout } from '@/shared/api';
import { I18nProvider } from '@/shared/i18n';
import { useAppTheme } from '@/shared/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // TanStack's default (3 retries), except after a timeout: that request already waited long
      // enough, the retry button takes over.
      retry: (failureCount, error) => failureCount < 3 && !isTimeout(error),
    },
  },
});

export default function RootLayout(): ReactElement {
  const { scheme, colors } = useAppTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      background: colors.background,
      card: colors.background,
      text: colors.text,
    },
  };

  return (
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={navigationTheme}>
          <Slot />
        </ThemeProvider>
      </QueryClientProvider>
    </I18nProvider>
  );
}
