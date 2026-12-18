import { parseTaxonId, type Taxon } from '@/entities/taxon';

import { filterTaxa } from './filter-taxa';

function genus(name: string): Taxon {
  const id = parseTaxonId('1');

  if (id === null) throw new Error('Invalid test id');

  return { id, name, family: null, firstAppearanceMa: 70, lastAppearanceMa: 66, occurrences: 1 };
}

const taxa = [
  genus('Allosaurus'),
  genus('Triceratops'),
  genus('Utahraptor'),
  genus('Velociraptor'),
];

function names(query: string): string[] {
  return filterTaxa(taxa, query).map((taxon) => taxon.name);
}

describe('filterTaxa', () => {
  it('keeps every genus for an empty or blank query', () => {
    expect(filterTaxa(taxa, '')).toBe(taxa);
    expect(filterTaxa(taxa, '  ')).toBe(taxa);
  });

  it('finds a part of the name, in the original order', () => {
    expect(names('raptor')).toEqual(['Utahraptor', 'Velociraptor']);
  });

  it('ignores case, accents and surrounding spaces', () => {
    expect(names(' TRICÉRATOPS ')).toEqual(['Triceratops']);
  });

  it('finds nothing when no name matches', () => {
    expect(names('dragon')).toEqual([]);
  });
});
