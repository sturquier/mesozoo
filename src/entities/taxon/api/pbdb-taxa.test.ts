import { fetchTaxa } from './pbdb-taxa';
import { type Taxon } from '../model/taxon';

const stegosaurus = {
  orig_no: '38613',
  taxon_name: 'Stegosaurus',
  family: 'Stegosauridae',
  firstapp_max_ma: '161.5',
  lastapp_min_ma: 93.9,
  n_occs: '12',
};

function load(records: object[]): Promise<Taxon[]> {
  jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ records })));

  return fetchTaxa(new AbortController().signal);
}

describe('fetchTaxa', () => {
  it('maps PBDB records, numbers sent as strings included', async () => {
    await expect(load([stegosaurus])).resolves.toEqual([
      {
        id: 38613,
        name: 'Stegosaurus',
        family: 'Stegosauridae',
        firstAppearanceMa: 161.5,
        lastAppearanceMa: 93.9,
        occurrences: 12,
      },
    ]);
  });

  it('has no family when PBDB has none', async () => {
    const taxa = await load([
      { ...stegosaurus, family: 'NO_FAMILY_SPECIFIED' },
      { ...stegosaurus, family: '' },
    ]);

    expect(taxa.map((taxon) => taxon.family)).toEqual([null, null]);
  });

  it('skips trace fossils and broken records', async () => {
    const taxa = await load([
      stegosaurus,
      { ...stegosaurus, taxon_name: 'Grallator', flags: 'I' },
      { ...stegosaurus, orig_no: undefined },
      { ...stegosaurus, taxon_name: '' },
      { ...stegosaurus, firstapp_max_ma: '' },
      { ...stegosaurus, n_occs: 'many' },
    ]);

    expect(taxa.map((taxon) => taxon.name)).toEqual(['Stegosaurus']);
  });

  it('sorts genera by name', async () => {
    const taxa = await load([
      stegosaurus,
      { ...stegosaurus, orig_no: 1, taxon_name: 'Triceratops' },
      { ...stegosaurus, orig_no: 2, taxon_name: 'Allosaurus' },
    ]);

    expect(taxa.map((taxon) => taxon.name)).toEqual(['Allosaurus', 'Stegosaurus', 'Triceratops']);
  });
});
