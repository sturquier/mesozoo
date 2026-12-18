import { type Taxon } from '@/entities/taxon';

// NFD splits a letter from its accent (é becomes e + U+0301), so the accents can be dropped.
function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** The genera whose name holds `query`, case and accents ignored, in their original order. */
export function filterTaxa(taxa: readonly Taxon[], query: string): readonly Taxon[] {
  const folded = fold(query.trim());

  if (folded === '') return taxa;

  return taxa.filter((taxon) => fold(taxon.name).includes(folded));
}
