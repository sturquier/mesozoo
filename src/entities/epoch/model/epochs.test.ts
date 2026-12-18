import { epochAt, epochKey, MESOZOIC_EPOCHS, MESOZOIC_PERIODS } from './epochs';

function keyAt(ma: number): string | null {
  const epoch = epochAt(ma);

  return epoch && epochKey(epoch);
}

describe('MESOZOIC_EPOCHS', () => {
  it('covers the Mesozoic without gaps, oldest first', () => {
    expect(MESOZOIC_EPOCHS[0]?.startMa).toBe(251.902);
    expect(MESOZOIC_EPOCHS.at(-1)?.endMa).toBe(66);
    MESOZOIC_EPOCHS.slice(1).forEach((epoch, i) => {
      expect(epoch.startMa).toBe(MESOZOIC_EPOCHS[i]?.endMa);
    });
  });
});

describe('MESOZOIC_PERIODS', () => {
  it('lists the periods of the epochs, oldest first', () => {
    const fromEpochs = [...new Set(MESOZOIC_EPOCHS.map((epoch) => epoch.period))];

    expect(MESOZOIC_PERIODS.map(({ period }) => period)).toEqual(fromEpochs);
  });
});

describe('epochAt', () => {
  it('finds the epoch containing a date', () => {
    expect(keyAt(150)).toBe('late-jurassic');
  });

  it('gives a boundary to the epoch it starts', () => {
    expect(keyAt(251.902)).toBe('early-triassic');
    expect(keyAt(201.4)).toBe('early-jurassic');
  });

  it('returns null outside the Mesozoic', () => {
    expect(keyAt(252)).toBeNull();
    expect(keyAt(66)).toBeNull();
  });
});
