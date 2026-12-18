import { epochAt, type Period } from '@/entities/epoch';
import { type Taxon } from '@/entities/taxon';

type TaxonFilter = {
  /** Part of a genus name, case and accents ignored. */
  query: string;
  /** The period a genus first appears in (PRODUCT.md, Period filter), or null for all. */
  period: Period | null;
};

// NFD splits a letter from its accent (é becomes e + U+0301), so the accents can be dropped.
function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** The genera matching a filter, in their original order. */
export function filterTaxa(taxa: readonly Taxon[], filter: TaxonFilter): readonly Taxon[] {
  const query = fold(filter.query.trim());
  const { period } = filter;

  if (query === '' && period === null) return taxa;

  return taxa.filter(
    (taxon) =>
      fold(taxon.name).includes(query) &&
      (period === null || epochAt(taxon.firstAppearanceMa)?.period === period),
  );
}
