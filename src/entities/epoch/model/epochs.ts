export type Period = 'triassic' | 'jurassic' | 'cretaceous';
// Not a geological stage (the Maastrichtian…): stages subdivide epochs.
type EpochPart = 'early' | 'middle' | 'late';

/** A Mesozoic epoch, e.g. Late Cretaceous: from `startMa` down to `endMa`. */
export type Epoch = {
  period: Period;
  part: EpochPart;
  startMa: number;
  endMa: number;
  /** Official color of the geological time scale. */
  color: string;
};

/**
 * The Mesozoic epochs, oldest first, copied from PBDB (see PRODUCT.md, Data): the genera's ages
 * come from PBDB too, so both use the same boundaries.
 */
export const MESOZOIC_EPOCHS: readonly Epoch[] = [
  { period: 'triassic', part: 'early', startMa: 251.902, endMa: 247, color: '#983999' },
  { period: 'triassic', part: 'middle', startMa: 247, endMa: 237, color: '#B168B1' },
  { period: 'triassic', part: 'late', startMa: 237, endMa: 201.4, color: '#BD8CC3' },
  { period: 'jurassic', part: 'early', startMa: 201.4, endMa: 174.7, color: '#42AED0' },
  { period: 'jurassic', part: 'middle', startMa: 174.7, endMa: 161.5, color: '#80CFD8' },
  { period: 'jurassic', part: 'late', startMa: 161.5, endMa: 143.1, color: '#B3E3EE' },
  { period: 'cretaceous', part: 'early', startMa: 143.1, endMa: 100.5, color: '#8CCD57' },
  { period: 'cretaceous', part: 'late', startMa: 100.5, endMa: 66, color: '#A6D84A' },
];

/** The Mesozoic periods, oldest first, with their official colors, copied from PBDB as the epochs. */
export const MESOZOIC_PERIODS: readonly { period: Period; color: string }[] = [
  { period: 'triassic', color: '#812B92' },
  { period: 'jurassic', color: '#34B2C9' },
  { period: 'cretaceous', color: '#7FC64E' },
];

/** The Mesozoic epoch containing a date (Ma), or null outside the Mesozoic. */
export function epochAt(ma: number): Epoch | null {
  return MESOZOIC_EPOCHS.find((epoch) => ma <= epoch.startMa && ma > epoch.endMa) ?? null;
}

/** Stable key of an epoch, e.g. "late-cretaceous". */
export function epochKey(epoch: Epoch): string {
  return `${epoch.part}-${epoch.period}`;
}
