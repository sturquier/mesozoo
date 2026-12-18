import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { radius } from '@/shared/theme';

const SWATCH_SIZE = 10;

type SwatchProps = {
  /** A data color, such as an epoch's official one. */
  color: string;
};

/** A small square of color, next to the label it stands for. */
export function Swatch({ color }: SwatchProps): ReactElement {
  return <View style={[styles.swatch, { backgroundColor: color }]} />;
}

const styles = StyleSheet.create({
  swatch: { width: SWATCH_SIZE, height: SWATCH_SIZE, borderRadius: radius.xs },
});
