// PBDB genera: the request, the raw record and its mapping to `Taxon`. A field PBDB really lacks
// is nullable (family); a record missing one it always has is broken, and skipped.

import { getRecords } from '@/shared/api';

import { parseTaxonId, type Taxon } from '../model/taxon';

/** Raw `taxa/list` record (vocab=pbdb): numbers may come as strings, fields may be missing. */
type RawTaxon = {
  orig_no?: string | number;
  taxon_name?: string;
  family?: string;
  firstapp_max_ma?: string | number;
  lastapp_min_ma?: string | number;
  n_occs?: string | number;
  /** Contains "I" for an ichnotaxon (a trace fossil, e.g. a footprint). */
  flags?: string;
};

/** A finite number from a raw field, or null (missing, empty or not a number). */
function toNumber(value: string | number | undefined): number | null {
  if (value === undefined || value === '') return null;
  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function toTaxon(raw: RawTaxon): Taxon | null {
  // Trace fossils are out of the app's scope.
  if (raw.flags?.includes('I')) return null;
  const id = parseTaxonId(String(raw.orig_no));
  const first = toNumber(raw.firstapp_max_ma);
  const last = toNumber(raw.lastapp_min_ma);
  const occurrences = toNumber(raw.n_occs);

  if (id === null || !raw.taxon_name || first === null || last === null || occurrences === null) {
    return null;
  }

  return {
    id,
    name: raw.taxon_name,
    family: raw.family && raw.family !== 'NO_FAMILY_SPECIFIED' ? raw.family : null,
    firstAppearanceMa: first,
    lastAppearanceMa: last,
    occurrences,
  };
}

/** Accepted dinosaur genera (birds included) whose range overlaps the Mesozoic, by name. */
export async function fetchTaxa(signal: AbortSignal): Promise<Taxon[]> {
  const records = await getRecords<RawTaxon>(
    'taxa/list.json?base_name=Dinosauria&rank=genus&taxon_status=accepted&interval=Mesozoic' +
      '&show=app,class&vocab=pbdb',
    signal,
  );

  return records
    .map(toTaxon)
    .filter((taxon) => taxon !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
}
