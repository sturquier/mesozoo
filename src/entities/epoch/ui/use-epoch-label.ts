import { useIntl } from 'react-intl';

import { type Epoch } from '../model/epochs';

/** Localized epoch name, e.g. "Crétacé supérieur". */
export function useEpochLabel(): (epoch: Epoch) => string {
  const intl = useIntl();

  return (epoch) =>
    intl.formatMessage(
      { id: 'epoch.label' },
      {
        period: intl.formatMessage({ id: `epoch.periods.${epoch.period}` }),
        part: intl.formatMessage({ id: `epoch.parts.${epoch.part}` }),
      },
    );
}
