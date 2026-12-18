import { type Period } from '@/entities/epoch';
import { parseTaxonId, type Taxon } from '@/entities/taxon';

import { filterTaxa } from './filter-taxa';

function genus(name: string, firstAppearanceMa: number): Taxon {
  const id = parseTaxonId('1');

  if (id === null) throw new Error('Invalid test id');

  return { id, name, family: null, firstAppearanceMa, lastAppearanceMa: 66, occurrences: 1 };
}

const taxa = [
  genus('Allosaurus', 155),
  genus('Coelophysis', 216),
  genus('Triceratops', 68),
  genus('Utahraptor', 130),
  genus('Velociraptor', 75),
];

function names(query: string, period: Period | null = null): string[] {
  return filterTaxa(taxa, { query, period }).map((taxon) => taxon.name);
}

describe('filterTaxa', () => {
  it('keeps every genus for an empty or blank query and no period', () => {
    expect(filterTaxa(taxa, { query: '', period: null })).toBe(taxa);
    expect(filterTaxa(taxa, { query: '  ', period: null })).toBe(taxa);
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

  it('keeps the genera first appearing in a period', () => {
    expect(names('', 'jurassic')).toEqual(['Allosaurus']);
    expect(names('', 'cretaceous')).toEqual(['Triceratops', 'Utahraptor', 'Velociraptor']);
  });

  it('combines the name and the period', () => {
    expect(names('raptor', 'cretaceous')).toEqual(['Utahraptor', 'Velociraptor']);
    expect(names('raptor', 'triassic')).toEqual([]);
  });
});
