/**
 * PBDB taxon identifier (`orig_no`): stable across name changes, unlike a genus name.
 * Branded: only parseTaxonId produces one, so a raw `Number(param)` does not typecheck as an id.
 */
export type TaxonId = number & { readonly __brand: 'TaxonId' };

/**
 * Parses a raw value (e.g. a route param) into a TaxonId, or null unless it is a canonical
 * positive safe integer (no leading zero).
 */
export function parseTaxonId(raw: unknown): TaxonId | null {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) return null;
  const id = Number(raw);

  return Number.isSafeInteger(id) ? (id as TaxonId) : null;
}

/** A genus, as the app uses it (mapped from PBDB in ../api). */
export type Taxon = {
  id: TaxonId;
  name: string;
  /** PBDB often has no family for a genus. */
  family: string | null;
  /** First and last appearance, in millions of years ago (first > last). */
  firstAppearanceMa: number;
  lastAppearanceMa: number;
  occurrences: number;
};
