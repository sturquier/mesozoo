import { queryOptions, useQuery, type UseQueryResult } from '@tanstack/react-query';

import { fetchTaxa } from './pbdb-taxa';
import { type Taxon, type TaxonId } from '../model/taxon';

const taxaQuery = queryOptions({
  queryKey: ['taxa'],
  queryFn: ({ signal }) => fetchTaxa(signal),
  // PBDB changes rarely: a list loaded today is still fresh tomorrow.
  staleTime: 24 * 60 * 60 * 1000,
});

export function useTaxa(): UseQueryResult<Taxon[]> {
  return useQuery(taxaQuery);
}

/** A genus read from the taxa list (no request of its own); `null` once loaded if unknown. */
export function useTaxon(id: TaxonId | null): UseQueryResult<Taxon | null> {
  return useQuery({
    ...taxaQuery,
    enabled: id !== null,
    select: (taxa) => taxa.find((taxon) => taxon.id === id) ?? null,
  });
}
