import { epochKey, MESOZOIC_EPOCHS } from '@/entities/epoch';
import { parseTaxonId, type Taxon } from '@/entities/taxon';

import { generaCountByEpoch } from './genera-count';

function genus(firstAppearanceMa: number): Taxon {
  const id = parseTaxonId('1');

  if (id === null) throw new Error('Invalid test id');

  return {
    id,
    name: 'Genus',
    family: null,
    firstAppearanceMa,
    lastAppearanceMa: 66,
    occurrences: 1,
  };
}

describe('generaCountByEpoch', () => {
  const rows = generaCountByEpoch([genus(150), genus(155), genus(70), genus(300)]);

  it('lists every Mesozoic epoch, oldest first', () => {
    expect(rows.map((row) => row.epoch)).toEqual(MESOZOIC_EPOCHS);
  });

  it('counts genera by the epoch of their first appearance, outside ones ignored', () => {
    const counts = Object.fromEntries(rows.map((row) => [epochKey(row.epoch), row.count]));

    expect(counts).toEqual({
      'early-triassic': 0,
      'middle-triassic': 0,
      'late-triassic': 0,
      'early-jurassic': 0,
      'middle-jurassic': 0,
      'late-jurassic': 2,
      'early-cretaceous': 0,
      'late-cretaceous': 1,
    });
  });
});
