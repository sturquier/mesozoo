import { NativeTabs } from 'expo-router/native-tabs';
import { type ReactElement } from 'react';
import { useIntl } from 'react-intl';

import { fontFace, useAppTheme } from '@/shared/theme';

export default function TabsLayout(): ReactElement {
  const intl = useIntl();
  const { colors } = useAppTheme();

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.accentSoft}
      iconColor={{ default: colors.textMuted, selected: colors.accent }}
      labelStyle={{
        default: { ...fontFace('caption'), color: colors.textMuted },
        selected: { ...fontFace('label'), color: colors.text },
      }}>
      <NativeTabs.Trigger name="(dinodex)">
        <NativeTabs.Trigger.Label>
          {intl.formatMessage({ id: 'tabs.dinodex' })}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="grid_view" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(timeline)">
        <NativeTabs.Trigger.Label>
          {intl.formatMessage({ id: 'tabs.timeline' })}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="timeline" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
