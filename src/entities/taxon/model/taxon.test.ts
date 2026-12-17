import { parseTaxonId } from './taxon';

describe('parseTaxonId', () => {
  it('accepts a canonical positive integer', () => {
    expect(parseTaxonId('38613')).toBe(38613);
  });

  it.each(['', '0', '012', '-3', '1.5', '1e3', ' 12', '9007199254740993'])('rejects %j', (raw) => {
    expect(parseTaxonId(raw)).toBeNull();
  });

  it('rejects anything but a string', () => {
    expect(parseTaxonId(12)).toBeNull();
    expect(parseTaxonId(['12'])).toBeNull();
    expect(parseTaxonId(undefined)).toBeNull();
  });
});
