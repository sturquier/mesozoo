# Architecture

How the code is organized, and why. Update it in the same commit as any structural change. Product
and design decisions live in [PRODUCT.md](PRODUCT.md).

**Naming**: code and docs are in English (`timeline`, `taxon`). French exists only in `fr.json`: the
timeline is « Frise », the taxon screen « Fiche ». "Dinodex" is a product name and stays.

## Layers

[Feature-Sliced Design](https://feature-sliced.design/) (FSD), followed as is, with one adaptation
for Expo Router. Its vocabulary:

- **layers**, from top to bottom: a layer only imports the layers below it;
- **slices**: one folder per business subject inside `features/` and `entities/`; two slices of the
  same layer never import each other;
- **segments**: inside a slice (and in `shared/`), one folder per technical role: `ui` (components,
  presentation hooks), `model` (types and pure rules), `api` (requests and their React Query hooks);
- **public API**: each slice and each shared segment exposes what others may use in its `index.ts`.

| Layer               | Contains                                                                  | May import                       |
| ------------------- | ------------------------------------------------------------------------- | -------------------------------- |
| `app/`              | Expo Router: the root layout (FSD's app layer), the routes (FSD's pages)  | `features`, `entities`, `shared` |
| `features/<slice>/` | user scenarios: `dinodex` (browse genera), `timeline` (genera per epoch)  | `entities`, `shared`             |
| `entities/<slice>/` | business objects, each complete (`model`, `api`, `ui`): `taxon`, `epoch`  | `shared`                         |
| `shared/<segment>/` | what knows no business object: `ui`, `theme`, `i18n`, `api` (PBDB client) | other `shared` segments          |

`eslint.config.js` is the reference: if this table disagrees, the table is fixed. A folder, a
segment, a theme token, an export, a prop, a parameter or a setting is created with its first use.

**The adaptation**: Expo Router owns `src/app/`, the name FSD gives its top layer. FSD's guide for
file-based routers keeps routes apart and re-exports pages from a `pages/` layer; with Expo that
means moving the router's root and one re-export per screen. Routes stay thin, so `app/` plays both
roles: `_layout.tsx` is the app layer (providers, theme, i18n), each route is a page: it reads its
params, loads through entity hooks and composes. Every file in `app/` is a route, so a page's own
components can't live next to it: a screen with more than a few lines of composition gets a feature
named after its scenario (`features/dinodex`); one that only displays entities composes them in its
route (the taxon screen).

**Where code goes**:

- no business object → `shared/`;
- one business object → `entities/`;
- a user action, or a computation over several entities (`features/timeline/model/genera-count.ts`)
  → `features/`;
- what only one screen needs → its route (e.g. the taxon screen's not-found, loading and error
  states): a screen that only displays entities needs no feature.

Data never reaches a route directly: it goes through an entity's hooks or a feature.

**Entity**, here, has FSD's meaning: a business object with everything about it (its type, how it is
loaded, how it is displayed), not only a data type.

**An entity showing another object's data** never imports the other entity: it takes a slot
(`ReactNode`) that the caller fills with the other entity's component, e.g.
`<TaxonCard taxon={taxon} epoch={<EpochChip ma={taxon.firstAppearanceMa} />} />`.

**Enforced by ESLint**, which reports anything misplaced:

- the table is a whitelist; imports are resolved to real files, so relative paths are checked too;
- every file under `src/` must belong to a layer: adding one is a config change;
- slices and shared segments are imported through their `index.ts` only;
- `model/` segments can't import React or Expo; React Native's `Text` is forbidden outside
  `shared/ui`.

**Growing**, as FSD plans it: a `widgets/` layer (between `app` and `features`) the day an assembled
block serves several features; explicit cross-imports between entities (FSD's `@x` notation) the day
an entity must reference another, e.g. fossil sites and genera. Folders stay flat inside a segment
while they are small (~15 files).

## Navigation

```
app/_layout.tsx                    providers (TanStack Query, i18n), navigation theme
app/(tabs)/_layout.tsx             NativeTabs
app/(tabs)/(dinodex)/_layout.tsx   Stack of the Dinodex tab
app/(tabs)/(timeline)/_layout.tsx  Stack of the timeline tab
```

- **One Stack per tab**, as the Expo docs recommend for native tabs: each tab keeps its history and
  the tab bar stays visible.
- **Titles**: tab roots have no header and draw their large title in the content; pushed screens get
  the native header with the back button only (`title: ''`, otherwise it shows the route's name),
  the content holds the title.
- **Safe area**: a screen without a header is padded by the status bar's height in its layout
  (`contentStyle`), next to its `headerShown: false`, so routes hold only their content. The bottom
  needs nothing: native tabs inset it on Android. Spacing belongs to the content: a list pads inside
  what scrolls, so edge content isn't cut.
- **Shared routes**: a screen reachable from several tabs is declared in each tab group, so it opens
  in the current tab's stack (groups are not part of the URL: Expo Router docs, Shared routes). The
  implementation lives in one group, the others re-export it in one line. Today only the Dinodex
  opens the taxon screen (`(dinodex)/taxon/[id].tsx`); the timeline will re-export it when tapping
  an epoch lists genera.
- **No anchor** (`unstable_settings.anchor`): nothing links into the app, and in-app navigation
  doesn't need one. A tab gets one if links ever open its pushed screens directly.
- **Ids, not slugs**: `/taxon/<id>` uses the PBDB `orig_no`, which stays the same when a genus is
  renamed.

## Theme

- **Files** (`shared/theme/`): `palette.ts` holds raw hues, `colors.ts` maps them to roles per color
  scheme, `typography.ts` the fonts and text variants, `layout.ts` spacing, radii and the minimum
  touch target.
- **Static or not**: these values are static, safe in a module-level `StyleSheet.create`;
  `useAppTheme()` returns the scheme-dependent part (colors).
- **Roles only**: components use roles and typography variants, never a raw hue or font family.
- **Sizes**: spacing and radii come from the theme; a size specific to one component is a named
  constant at the top of its file, named object + dimension (`SWATCH_SIZE`, `ROW_MIN_HEIGHT`), and
  moves to the theme when a second component needs it. No raw number in a StyleSheet.
- **Touchables**: a rounded one is a `PressableSurface` (`shared/ui`), which keeps the ripple inside
  its shape; how the ripple looks: [PRODUCT.md](PRODUCT.md), Touch feedback.
- **Fonts** are embedded at build time by the `expo-font` plugin (`app.json`). Which fonts and hues,
  and why: [PRODUCT.md](PRODUCT.md).

## i18n

- **Setup**: react-intl (FormatJS), French only, bundled. `I18nProvider` (`shared/i18n`) wraps the
  app in `_layout.tsx`; components call `useIntl().formatMessage({ id })`. Ids are typed from
  `fr.json` (`messages.ts`): an unknown id fails typecheck, argument names are not checked.
- **Ids**: `fr.json` is nested, one top-level key per name: a slice and the route of the same name
  share theirs (`dinodex`, `timeline`, `taxon`, `epoch`), `tabs` holds the tab bar labels, `common`
  holds the strings of `shared` and those used by several slices (`rangeMa`). An accessibility label
  goes under its owner too, not in a separate `a11y` key. react-intl takes flat messages, so
  `I18nProvider` flattens the file to dotted ids (`dinodex.count`), and `messages.ts` derives the
  same ids as a type.
- **Messages**: ICU MessageFormat. A plural is one message (`{count, plural, one {…} other {…}}`,
  `#` is the formatted number), and a message may hold several.
- **Polyfills**: Hermes has neither `Intl.Locale` nor `Intl.PluralRules` (both checked on the
  device), which plurals need: `I18nProvider` loads FormatJS's.
- **French typography**: a no-break space before `:` `;` `!` `?`, written `\u00a0` in `fr.json`; an
  apostrophe is written `’` (U+2019), since `'` escapes syntax in ICU.
- **Not covered yet**: Hermes also lacks `Intl.RelativeTimeFormat` (FormatJS has a polyfill); decide
  when a relative date ("il y a 3 jours") first appears. English: an `en.json` chosen in
  `I18nProvider`, plus `expo-localization` (native module).

## Tests

- **What**: the logic, not the UI: `model/` rules, the PBDB mapping, the PBDB client. A pure rule or
  a mapping gets its test in the same commit. The UI is checked on the phone.
- **Where**: next to the file it tests, `<name>.test.ts`, in the same segment: the boundaries apply
  to it. `fetch` is mocked, PBDB is never called.
- **Setup**: Jest with Expo's `jest-expo` preset (`package.json`). Its types are listed in
  `tsconfig.json` (`types`): TypeScript 6 includes no `@types` package by default.
  `transformIgnorePatterns` replaces the preset's list: React Native and Expo packages, plus the
  ESM-only ones a test reaches through a slice's `index.ts` (`react-intl`, `@formatjs`…).

## Delivery

Android only. On every push to `main`, the EAS workflow `.eas/workflows/preview.yml` publishes an
OTA update on the `preview` channel if the native fingerprint has an existing build, else builds a
new preview APK. Anything native costs a build: dependencies with native code, `app.json`, fonts,
icons and splash; so does a change to `package.json` scripts, which the fingerprint includes.

- **Checks**: none in the workflow, to save CI minutes (60 a month on the free plan); the pre-push
  hook is the only gate (its checks: AGENTS.md, Commands).
- **Icons and splash**: final PNGs in `assets/images/`, drawn with the palette's hues; their
  backgrounds in `app.json` are the app background (`bone50`, `stone950` in dark). Changing the mark
  or one of these hues means redrawing the PNGs and updating `app.json`.
- **Node**: `.nvmrc` for local, `eas.json` (`base.node`) for EAS; keep the same major.
- `runtimeVersion` follows the fingerprint; build numbers are incremented remotely by EAS.

## Decisions

Choices already debated, so they are not reopened.

- **Adopted: FSD as is** (layers, slices, segments, public API, `shared/`), over a mix of FSD layers
  with a DDD-style `domain/` and our own top-level folders: one vocabulary, documented outside this
  project. Other candidates: type-based folders (no boundaries, scatters a subject), Clean / DDD
  (too heavy for a read-only app), MVVM (needs another split by subject), feature folders (no place
  for an object shared by several features), modules without layers (import order to invent).
- **Adopted: stricter TypeScript** than `strict`: `noUncheckedIndexedAccess` (an indexed read may be
  `undefined`), `verbatimModuleSyntax` (type imports marked `type`: Babel compiles file by file),
  explicit return types on exports, and no floating promises (`eslint.config.js`). No hand-written
  `.d.ts`: `skipLibCheck` (Expo's tsconfig) skips them, so their errors would go unnoticed; a type
  augmentation goes in a `.ts` (`messages.ts`). Rejected: `exactOptionalPropertyTypes` and the rest
  of typescript-eslint's `strict-type-checked`, mostly noise on this code.
- **Adopted: TanStack Query** for server data: query hooks live in the entities' `api` segment
  (`useTaxa`). Every screen handles loading and error (`QueryState`, in `shared/ui`). The cache is
  in memory only: persisting it was deferred (native module, a build). A default that holds for any
  request (`retry`) goes on the `QueryClient`; one that depends on the data (`staleTime`) on its
  query.
- **Adopted: react-intl** over i18next: a plural is one ICU message instead of `_one` / `_other`
  keys, and the polyfills come from the same maintained project (`intl-pluralrules`, which i18next
  needed, is unmaintained since 2023). Cost: two polyfills instead of one, and argument names are no
  longer type-checked. Rejected: Lingui, whose messages are written in the code and extracted (a
  Babel macro, a config file), against `fr.json` as the single place for UI text. Nested `fr.json`
  kept for readability, flattened by a few lines of our own rather than the `flat` package (untyped,
  unmaintained since 2023).
- **Adopted: `expo-symbols` for icons** (`SymbolView`, Material Symbols names), already a
  dependency, over `react-native-svg` (native, a build). On Android it draws a font glyph: the font
  (~1 MB) ships as an asset, downloaded once, and loads when an icon first mounts.
- **Adopted: the Mesozoic epochs as constants** (`entities/epoch/model`), rather than a request: 8
  official values that don't change, copied from PBDB so they match the genera's ages.
- **Adopted: the `(tabs)` group**, although nothing sits above the tabs yet. A screen above them (a
  modal, a full-screen game) only needs the root `<Slot />` turned into a Stack; adding the group
  later would move every route file.
- **Rejected: a `Screen` wrapper** around each route. The layout pads below the status bar
  (`contentStyle`), the content pads itself inside what scrolls: nothing is left for a wrapper.
- **Rejected: route array syntax** `(dinodex,timeline)/`. It duplicates every file of the group, tab
  roots included.
- **Rejected: an entity computing another entity's data.** It would need the other entity's hooks;
  slots keep each computation in its own entity.
- **Rejected: `app.config.ts` reading the palette** for the splash and icon backgrounds. The PNGs
  carry the hues anyway, so a hue change is a manual step either way; the dynamic config cost a
  dependency (`tsx`) and stopped `npx expo install` from adding plugins to `app.json`.
