# Product

What Mesozoo does and how it looks: screens, design decisions, data findings. Moves faster than
[ARCHITECTURE.md](ARCHITECTURE.md). Each section says whether it is **implemented**, **validated**
(decided, not built yet) or **planned** (research notes, not decided).

Mockups (V0 as built, V1 screens, states and touch feedback, V2, V3 ideas; archived: palettes, icons
and rejected lighter color variants): the
[design canvas](https://claude.ai/artifact/38mB4NqjG56DxHb1q28Q8V), private to its owner. This file
wins when they disagree.

## In one paragraph

Personal Android app to browse dinosaur genera of the Mesozoic (252–66 Ma), birds included. Data
comes from the [Paleobiology Database](https://paleobiodb.org/data1.2/) (public API, no key, CC BY
4.0). V1: **Dinodex** (grid of genera), **taxon screen** (genus detail), **timeline** (the Mesozoic,
with context before and after). Later: see Roadmap.

UI labels vs names in code: see ARCHITECTURE.md, Naming.

## Palette "Muséum" — implemented

Neutral UI + a single accent; vivid colors are reserved for data (the official geological period
colors). Warm bone/stone neutrals + one terracotta accent (`terracotta600` light, `terracotta400`
dark, in `palette.ts`). The accent is chosen outside the Mesozoic period hues (Triassic purple,
Jurassic cyan, Cretaceous green, Mesozoic teal): a teal accent, the first choice, could not be told
apart from a period.

Lighter variants (Dec. 2026, archived in the design canvas) were drawn and rejected: the time colors
stay on cards and filters, as a reminder of the timeline from one screen to the next.

## Fonts — implemented

Fraunces (titles, scientific names) + Inter (UI, body, numbers). Genus names are italic by
nomenclature convention, so the display font needs a real italic; numbers are everywhere, so the
text font needs clean tabular figures. Technical setup: ARCHITECTURE.md, Theme.

**Embedded faces**, each for a use that exists; any other face is added with its first use (one
entry in `app.json`, a native change):

| Face                | Used for                                              |
| ------------------- | ----------------------------------------------------- |
| Fraunces 600        | screen titles, empty-state headings                   |
| Fraunces 600 italic | genus names: on cards and as the taxon screen's title |
| Inter 400           | body text, captions, ranges, inactive tab labels      |
| Inter 600           | labels, buttons, counts, the active tab label         |

**Not embedded yet**, and when to add them: Inter 400 italic for a genus name inside running text (a
description, a quiz question), the most likely next need; Fraunces 400 only for long serif text,
which no screen plans. A face is embedded before the first text that uses it: Android would
otherwise fake it (slanted or approximated).

## Icon and splash — implemented

- **Mark**: a three-toed theropod footprint carved out of a terracotta disc, like a fossil in stone.
  Chosen over a bare footprint, a trackway, an egg, a raptor claw, an ammonite and a skull: the
  solid disc reads at 48 px, in every launcher mask and as a monochrome themed icon (Android 13+);
  claws on the toes only added noise at icon size.
- **Adaptive icon**: foreground (the mark, small enough to stay inside the always-visible center of
  every launcher mask), monochrome variant for themed icons, background = the app background.
  `icon.png` is the non-adaptive fallback.
- **Splash** (`expo-splash-screen`): the app background (light and dark) with the mark (disc in the
  accent). Same background as the first screen, so launching shows no color flash; no brand-colored
  full screen.
- **Sizes**, from Android's adaptive icon spec (logo 48 to 66 dp in a 108 dp layer, inner 72 dp
  visible): the disc is 48 dp, the minimum, for the most margin (2/3 of the visible area). The
  splash uses the same proportion of its 288 dp canvas: a 128 dp disc (2/3 of the 192 dp circle
  Android keeps visible), so the splash PNG is the disc alone and `imageWidth` is 128.

## Screens (V1), live data — implemented

On the live PBDB data (see Data):

- **Dinodex**: genera count, search field, period chips ("Tous", Trias, Jurassique, Crétacé, each
  with its official color; they scroll sideways on a narrow screen), then a 2-column grid of cards
  in alphabetical order (name, family, range, epoch). The search looks for a part of the scientific
  name, case and accents ignored ("tricératops" finds _Triceratops_), with a button to clear it;
  with a search or a period the count reads "53 genres sur 1 572", and no match reads "Aucun genre
  pour ces critères", plus what the search covers when a text is typed.
- **Period filter** (Dinodex): a genus belongs to the period it first appears in, as the timeline
  counts and the card's epoch shows (the Jurassic: 302 genera). Rejected: by overlap (alive at some
  point in it, 312), which answers the question better but multiplies PBDB's too wide ranges:
  _Allosaurus_ (161.5–137 Ma) or _Archaeopteryx_ would also be Cretaceous. First appearance errs
  less often, and by one period at most (_Iguanodon_, from 154.8 Ma, is Jurassic). Reopened if the
  ranges ever come from another source.
- **Taxon screen**: name, family, range, epoch, occurrences, PBDB credit.
- **Timeline**: one row per epoch, oldest first, with its official color, range and genera count.

## Screens (V1), complete — validated

- **Dinodex**: search field and period filter chips on top (about 1,570 genera, see Data: too many
  to browse by scrolling alone), then a 2-column grid. Each card: a thumbnail (the PBDB silhouette
  when one exists, the mark otherwise), the genus name in italics (scientific name convention),
  family, range.
- **Taxon screen**: thumbnail, name, family, a mini Mesozoic bar with the taxon's range highlighted,
  key figures (range and stages, number of occurrences), text, and the PBDB credit (CC BY 4.0) as
  footer.
- **Timeline**: vertical (time scrolls with the thumb), oldest at the top. One row per epoch with
  its official color, the number of genera by first appearance and a bar proportional to it; grey
  context rows before (Permian) and after (Paleogene, K-Pg extinction). Tapping an epoch lists its
  genera.
- PBDB ranges (first to last appearance) are often wider than textbook ones, e.g. _Stegosaurus_
  161.5–93.9 Ma: they are shown as the API returns them unless decided otherwise.

## Touch feedback — implemented

Android's ripple, drawn in the design canvas ("V1 · Réactions au toucher"):

- it stays inside the touched element's shape (a card's rounded corners, a whole list row, a pill);
- on the background or a surface it is the accent at low opacity (`accentSoft`); on a filled element
  (the accent button, a selected period chip in the text color) it is the background color at 16%
  (`onAccentSoft`), since the accent would not show on it;
- an icon alone (the search field's clear button) gets a 40 dp circle around the icon, inside a 48
  dp touch target;
- the tab bar and the header are native: Android draws their feedback, only the active tab's
  indicator is ours.

Built for the card, the button, the search field and the period chips; list rows follow it when they
are built.

## Motion — validated

Discreet, with React Native's own `Animated` (no dependency, no build):

- the list fades in (~200 ms) when the data arrives, after the loader;
- the timeline's count bars fill once, the first time it opens (~400 ms);
- Android's "Remove animations" setting is respected: then nothing moves.

Rejected: a card morphing into the taxon screen (shared element transition: experimental, a native
library), a card shrinking under the finger (an iOS habit: the ripple is Android's feedback),
skeleton cards instead of the loader (loads take ~0.9 s), an animated grid when filtering (1,572
cards). Haptics wait for the dig game (V2): `expo-haptics` is a native module, so a build.

## Data — implemented

- **Genera**: one `taxa/list` request: accepted dinosaur genera, birds included, whose range
  overlaps the Mesozoic (`interval=Mesozoic`, filtered by PBDB). The app drops ichnotaxa (trace
  fossils, flag `I`; `pres=regular` doesn't exclude them all). Measured in Dec. 2026: ~840 KB (74 KB
  gzipped), ~0.9 s, 1,572 genera.
- **Epochs**: constants in the code, copied in Dec. 2026 from
  `intervals/list.json?scale=1&type=epoch&min_ma=66&max_ma=252`: the 8 Mesozoic epochs and their
  official colors, with the same boundaries as the genera's ages; the 3 periods and their colors
  likewise, with `type=period`. Re-run the requests to check them.
- **Taxon screen**: read from the genera list, no request of its own (`taxa/single` only if more
  fields are needed).
- **Failures**: a request without an answer gives up after 10 s and shows the retry button at once;
  other failures (no network, server error) are retried 3 times, after 1, 2 and 4 s.
- **Cache**: TanStack Query, in memory, fresh for 24 h. Not persisted: a cold start reloads the
  list. Persisting it needs a native storage module (a build); not done for now.
- Data quirks: 650 genera have no family, some numeric fields may come as strings, no etymology
  field.
- License CC BY 4.0: the app credits the Paleobiology Database (taxon screen footer).

## Data findings for later screens — planned

Measured in Dec. 2026 while drawing the mockups; each one weighs on a screen not built yet.

- **Silhouettes** (`show=img`, `taxa/thumb.png`): every genus has one, but there are only 401
  drawings for 1,572 genera, often a parent clade's (_Brachiosaurus_ and _Abydosaurus_ share one),
  and they are 64 × 64 px PNGs: blurry when shown larger. Weighs on the Dinodex thumbnails and the
  quiz (a fair question needs a genus with its own silhouette).
- **Description** (taxon screen): PBDB has none. Two versions of the screen are drawn, with and
  without; a source (Wikipedia or other) is not chosen: one more request per taxon and one more
  license to credit.
- **Classification** (tree of life): PBDB's hierarchy is inconsistent: _Saurischia_ has 389 genera,
  _Theropoda_, inside it, 718.
- **Size** (compare): PBDB has no size field.
- **Sites** (map, dig game): `occs/geosum` groups occurrences into clusters (159 in North America at
  level 2); `occs/list` with `strat=` gives a formation's genera (Hell Creek: 39 genera, 378
  occurrences).

## Roadmap — planned

Directions, not decisions: each one gets designed and validated before it is built.

**V2**

- **Dig game**: uncover fossils in a full-screen game, above the tabs.
- **Map of fossil sites**: where the genera were found (PBDB occurrences).

**V3 (ideas)**

- **My collection**: mark genera as seen or found, Dinodex progress. First personal data, stored on
  the device.
- **Tree of life**: browse the clades down to a genus (theropods → tyrannosaurids →
  _Tyrannosaurus_).
- **Quiz**: guess a genus from its silhouette or its epoch.
- **Compare** two genera side by side (size, epoch, family).
- **Dinosaur of the day**, with a notification.
- **Offline**: keep the PBDB data on the device, so a cold start doesn't reload it. Open: which
  storage (a native module, so a build). Error messages by cause (offline, PBDB down) come with it:
  without knowing the network state, a failure can't tell the phone's connection from PBDB's.
- **English**: `en.json` and the device language.
- **Filters modal**: date range, family… once the period chips are not enough.
