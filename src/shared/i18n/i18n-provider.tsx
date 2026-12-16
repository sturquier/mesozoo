// Hermes polyfills: see ARCHITECTURE.md, i18n. Forced rather than detected, as FormatJS advises on
// Android where detection is slow. Order matters: PluralRules needs Locale.
import '@formatjs/intl-locale/polyfill-force.js';
import '@formatjs/intl-pluralrules/polyfill-force.js';
import '@formatjs/intl-pluralrules/locale-data/fr.js';

import { type ReactElement, type ReactNode } from 'react';
import { IntlProvider } from 'react-intl';

import fr from './locales/fr.json';

type Messages = { [key: string]: string | Messages };

// react-intl takes flat messages: { a: { b } } becomes { 'a.b' }.
function flatten(nested: Messages, prefix = ''): Record<string, string> {
  const flat: Record<string, string> = {};

  for (const [key, value] of Object.entries(nested)) {
    if (typeof value === 'string') flat[prefix + key] = value;
    else Object.assign(flat, flatten(value, `${prefix}${key}.`));
  }

  return flat;
}

// The cast holds because messages.ts derives the ids from the same file, the same way.
const messages = flatten(fr) as Record<FormatjsIntl.Message['ids'], string>;

type I18nProviderProps = {
  children: ReactNode;
};

export function I18nProvider({ children }: I18nProviderProps): ReactElement {
  return (
    <IntlProvider locale="fr" defaultLocale="fr" messages={messages}>
      {children}
    </IntlProvider>
  );
}
