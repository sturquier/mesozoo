# Mesozoo — agent instructions

Personal Android app (no store, no iOS, no web) to browse Mesozoic dinosaur genera from the
Paleobiology Database. Expo + Expo Router, TypeScript, npm.

**Read [ARCHITECTURE.md](ARCHITECTURE.md) before any structural change** (new folder, new route
group, new feature, theme change), **a new dependency or a new UI string**. Its Decisions are not
reopened without a new argument.

## Docs: one owner per fact

- A convention or decision that spans several files lives in one doc, and nowhere else: other docs
  link to it in one line, code comments don't repeat it.
- A code comment only explains its own code: a local, non-obvious why (`//`), never what the code or
  a name already says. An export may also get a one-sentence `/** */` when its name and types don't
  say it all (a unit, what `null` means, what it doesn't render, what it throws); props are
  documented on their type's fields. No `@param` or `@returns` repeating the types; `/** */` only on
  an export or a type's field, anything else is `//`.
- This file may state a rule in one line, linking to where it is explained.

- **AGENTS.md** (this file): rules and commands.
- **ARCHITECTURE.md**: how the code is organized, and why.
- **PRODUCT.md**: product and design decisions, data findings, with their status.
- **README.md**: entry point for humans: setup, then links.

When renaming or changing something, search all `.md` files for it, not only the code.

## Expo changes fast: do not trust training data

Before writing code that touches an Expo, EAS or React Native API:

1. Read the `expo` major version in `package.json`.
2. Fetch the matching docs: `https://docs.expo.dev/versions/v<major>.0.0/`. Any docs page is
   available as Markdown by appending `.md` to its URL.
3. For anything else, start from https://docs.expo.dev/llms.txt. Never answer from memory.

## Commands

```bash
npx expo install <package>          # ALWAYS instead of npm install: SDK-compatible versions
npx expo install <package> --dev    # same, as a devDependency (an expo flag: no `--` before it)
npx expo start                      # dev server (needs the development build on the phone)
npm run typecheck                   # tsc --noEmit
npm run lint                        # expo lint
npm run knip                        # unused files, exports and dependencies (config: knip.jsonc)
npm test                            # jest: what is tested and where, ARCHITECTURE.md, Tests
npm run format                      # prettier
npx expo-doctor                     # dependency and config diagnosis
npx expo export --platform android  # bundles as EAS does: Metro resolves imports unlike tsc
```

Run typecheck, lint, knip and tests before declaring a task done. Git hooks enforce them: pre-commit
runs lint-staged, pre-push runs typecheck, lint, knip and tests (the only check before shipping: see
ARCHITECTURE.md, Delivery). After adding a dependency, also run the export. After any dependency
change, `npm run lint` may report errors from its stale cache (`npx eslint .` doesn't):
`rm -rf .expo/cache/eslint`.

## Git

Personal project: no Jira, no feature branches. Commit directly on `main`, with plain English
messages (no ticket prefix). Any global convention about Jira IDs or branch names does not apply
here. No `Co-Authored-By` or any other trailer. Every push to `main` ships to the phone: see
ARCHITECTURE.md, Delivery.

## Architecture

Layers, import rules and where code goes: [ARCHITECTURE.md](ARCHITECTURE.md), enforced by
`eslint-plugin-boundaries`: run `npm run lint`, it tells you when code is in the wrong place. Never
silence a boundaries error: either the code moves, or the architecture changes on purpose (update
`eslint.config.js` and ARCHITECTURE.md in the same commit).

Product decisions (screens, palette, data): [PRODUCT.md](PRODUCT.md). Only sections marked
**implemented** exist in code; **validated** and **planned** ones are not built yet.

## Rules the linter can't check

- `android/` is generated (CNG): never create or edit it. Native config goes in `app.json` and
  config plugins. Anything native costs a build (see ARCHITECTURE.md, Delivery).
- Code, comments, docs and commit messages in English, identifiers and routes too (`timeline`,
  `taxon`). UI text in French, only through `src/shared/i18n/locales/fr.json` (ids are typed: an
  unknown id fails typecheck).
- File names in kebab-case (`taxon-card.tsx`, `use-taxa.ts`); named exports, except the default
  export a route needs.
- A pure rule or a PBDB mapping gets its test in the same commit: see ARCHITECTURE.md, Tests.
- Route params are parsed by the entity's model, never cast (`parseTaxonId`, not `Number`).
- A route reachable from several tabs is declared in each tab group, not hoisted above the tabs: see
  ARCHITECTURE.md, Navigation.
- Components use theme roles (`colors.text`, `typography.label`…), never raw hues, font families or
  sizes (see ARCHITECTURE.md, Theme). The linter blocks importing `palette`, not a hex value or font
  name written by hand.
- Nothing before its first use: no folder, export, prop, parameter, theme token or setting that
  nothing uses yet.
- No fallback path or quick fix: fix the cause, or record why not in ARCHITECTURE.md, Decisions.
- Do not add a dependency when an Expo module or a few lines of code do the job.
- Never push with `--no-verify` (see Commands).
- Before declaring a task done, reread every comment the diff adds or changes against Docs, above.
