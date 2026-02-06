import { useMemo } from 'react';
import { Pressable, StyleSheet, View as RNView } from 'react-native';

import { Text, useThemeColor } from '@/components/Themed';
import type { DealsSortDirection, DealsSortKey } from '../logic/dealsListLogic';

type Props = {
  sortKey: DealsSortKey;
  direction: DealsSortDirection;
  minScore: number | null;
  onChangeSortKey: (key: DealsSortKey) => void;
  onToggleDirection: () => void;
  onToggleMinScore: () => void;
};

export function SortFilterBar(props: Props) {
  const { sortKey, direction, minScore, onChangeSortKey, onToggleDirection, onToggleMinScore } = props;

  const borderColor = useThemeColor({}, 'text');
  const muted = useMemo(() => ({ opacity: 0.7 }), []);

  return (
    <RNView style={styles.container}>
      <RNView style={styles.row}>
        <Text style={[styles.label, muted]}>Sort</Text>
        <Chip
          label="Price"
          isActive={sortKey === 'price'}
          borderColor={borderColor}
          onPress={() => onChangeSortKey('price')}
        />
        <Chip
          label="Score"
          isActive={sortKey === 'refurbedScore'}
          borderColor={borderColor}
          onPress={() => onChangeSortKey('refurbedScore')}
        />
        <Chip
          label={direction === 'asc' ? 'Asc' : 'Desc'}
          isActive
          borderColor={borderColor}
          onPress={onToggleDirection}
        />
      </RNView>

      <RNView style={styles.row}>
        <Text style={[styles.label, muted]}>Filter</Text>
        <Chip
          label={minScore == null ? 'All scores' : `Score ≥ ${minScore}`}
          isActive={minScore != null}
          borderColor={borderColor}
          onPress={onToggleMinScore}
        />
      </RNView>
    </RNView>
  );
}

function Chip(props: {
  label: string;
  isActive: boolean;
  borderColor: string;
  onPress: () => void;
}) {
  const backgroundColor = useThemeColor({}, 'background');
  const tint = useThemeColor({}, 'tint');

  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.chip,
        { borderColor: props.borderColor, backgroundColor },
        props.isActive && { borderColor: tint },
        pressed && { opacity: 0.6 },
      ]}>
      <Text style={styles.chipLabel}>{props.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 2,
  },
  chip: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
});


