import { useIntl } from 'react-intl';

import { type Epoch, type Period } from '../model/epochs';

/** Localized period name, e.g. "Crétacé". */
export function usePeriodLabel(): (period: Period) => string {
  const intl = useIntl();

  return (period) => intl.formatMessage({ id: `epoch.periods.${period}` });
}

/** Localized epoch name, e.g. "Crétacé supérieur". */
export function useEpochLabel(): (epoch: Epoch) => string {
  const intl = useIntl();
  const periodLabel = usePeriodLabel();

  return (epoch) =>
    intl.formatMessage(
      { id: 'epoch.label' },
      {
        period: periodLabel(epoch.period),
        part: intl.formatMessage({ id: `epoch.parts.${epoch.part}` }),
      },
    );
}
