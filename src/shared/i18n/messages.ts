import { type default as messages } from './locales/fr.json';

// The dotted id of every string in a nested object: { dinodex: { count } } gives 'dinodex.count'.
type Ids<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : Ids<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

// Types message ids from fr.json: an unknown id is a TypeScript error.
declare global {
  namespace FormatjsIntl {
    interface Message {
      ids: Ids<typeof messages>;
    }
  }
}
