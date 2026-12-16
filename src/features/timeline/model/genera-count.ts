import { epochAt, type Epoch, MESOZOIC_EPOCHS } from '@/entities/epoch';
import { type Taxon } from '@/entities/taxon';

/** How many genera first appear in each Mesozoic epoch, oldest first. */
export function generaCountByEpoch(taxa: readonly Taxon[]): { epoch: Epoch; count: number }[] {
  const counts = new Map<Epoch, number>();

  for (const taxon of taxa) {
    const epoch = epochAt(taxon.firstAppearanceMa);

    if (epoch) counts.set(epoch, (counts.get(epoch) ?? 0) + 1);
  }

  return MESOZOIC_EPOCHS.map((epoch) => ({ epoch, count: counts.get(epoch) ?? 0 }));
}
